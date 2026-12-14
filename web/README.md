# Landing de AgentVerse

Página de presentación y descarga, hecha con React, Vite y Motion.

```bash
cd web
npm install
npm run dev      # http://localhost:5173
npm run build    # deja la web lista en web/dist
```

- Lee sola la última versión publicada en este repo (API de GitHub) y monta los botones de Windows, macOS y Linux según los archivos que tenga. Si la API no responde, usa los datos de `src/lib/release.ts`.
- Respeta «reducir movimiento» del sistema: quita desplazamientos, escritura animada y bucles.
- Se publica sola con `.github/workflows/pages.yml` en cada cambio de `web/` en `main` (Settings → Pages → Source: GitHub Actions).
