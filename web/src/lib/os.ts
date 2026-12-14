export type OS = 'windows' | 'mac' | 'linux' | 'other';

export function detectOS(): OS {
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const p = (nav.userAgentData?.platform || nav.userAgent || '').toLowerCase();
  if (/android|iphone|ipad|ipod/.test(nav.userAgent.toLowerCase())) return 'other';
  if (p.includes('win')) return 'windows';
  if (p.includes('mac')) return 'mac';
  if (p.includes('linux') || p.includes('x11')) return 'linux';
  return 'other';
}

export const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
