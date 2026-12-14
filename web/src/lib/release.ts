import { useEffect, useState } from 'react';

export const REPO = 'Ayoxb1/AgentVerse-Downloads';
export const RELEASES_URL = `https://github.com/${REPO}/releases`;

export type Asset = { name: string; url: string; size: number; sha?: string };

export type Release = {
  version: string;
  tag: string;
  url: string;
  prerelease: boolean;
  windows?: Asset;
  macArm?: Asset;
  macIntel?: Asset;
  appImage?: Asset;
  deb?: Asset;
  rpm?: Asset;
};

// Lo que hay publicado hoy. La página lo sustituye en cuanto lee la API de GitHub,
// así que no hay que tocarla en cada versión nueva.
export const FALLBACK: Release = {
  version: '1.0.0',
  tag: 'v1.0.0-preview.1',
  url: `${RELEASES_URL}/tag/v1.0.0-preview.1`,
  prerelease: true,
  windows: {
    name: 'AgentVerse-1.0.0-Windows-x64.exe',
    url: `${RELEASES_URL}/download/v1.0.0-preview.1/AgentVerse-1.0.0-Windows-x64.exe`,
    size: 88_891_228,
    sha: 'cb7503942a6043ed480fe5c368d913740e9eddce5c2ce6cc5445b6a8a50c9936',
  },
};

type GhAsset = { name: string; browser_download_url: string; size: number; digest?: string | null };
type GhRelease = { tag_name: string; html_url: string; draft: boolean; prerelease: boolean; assets: GhAsset[] };

function toAsset(a?: GhAsset): Asset | undefined {
  if (!a) return undefined;
  const sha = a.digest && /^sha256:/.test(a.digest) ? a.digest.slice(7) : undefined;
  return { name: a.name, url: a.browser_download_url, size: a.size, sha };
}

export function parseRelease(rel: GhRelease): Release | null {
  const files = rel.assets.filter((a) => !/\.(blockmap|yml|yaml|txt)$/i.test(a.name));
  const find = (re: RegExp, not?: RegExp) => files.find((a) => re.test(a.name) && !(not && not.test(a.name)));
  const windows = toAsset(find(/\.exe$/i));
  if (!windows && !files.length) return null;
  const version = rel.tag_name.replace(/^v/, '').split('-')[0];
  return {
    version,
    tag: rel.tag_name,
    url: rel.html_url,
    prerelease: rel.prerelease,
    windows,
    macArm: toAsset(find(/arm64.*\.dmg$|\.dmg$.*arm64/i)),
    macIntel: toAsset(find(/\.dmg$/i, /arm64/i)),
    appImage: toAsset(find(/\.AppImage$/i)),
    deb: toAsset(find(/\.deb$/i)),
    rpm: toAsset(find(/\.rpm$/i)),
  };
}

const CACHE_KEY = 'agentverse:release';

export function useRelease(): Release {
  const [release, setRelease] = useState<Release>(() => {
    try {
      const hit = sessionStorage.getItem(CACHE_KEY);
      if (hit) return JSON.parse(hit) as Release;
    } catch { /* sin almacenamiento: usamos el respaldo */ }
    return FALLBACK;
  });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/repos/${REPO}/releases?per_page=10`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: ctrl.signal,
    })
      .then((r) => (r.ok ? (r.json() as Promise<GhRelease[]>) : []))
      .then((list) => {
        for (const rel of list) {
          if (rel.draft) continue;
          const parsed = parseRelease(rel);
          if (parsed) {
            setRelease(parsed);
            try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(parsed)); } catch { /* da igual */ }
            return;
          }
        }
      })
      .catch(() => { /* sin red o límite de la API: se quedan los enlaces fijos */ });
    return () => ctrl.abort();
  }, []);

  return release;
}

export const mb = (bytes: number) => `${Math.round(bytes / 1048576)} MB`;
