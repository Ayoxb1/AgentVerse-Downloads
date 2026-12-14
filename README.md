# AgentVerse para Windows

AgentVerse reúne en un solo lienzo los terminales de tus agentes de código (Claude Code, Codex, Gemini CLI…), sus tareas, notas y localhost. Todo corre en tu equipo.

## Descargar

**[Descargar AgentVerse 1.0.0 para Windows x64 (85 MB)](https://github.com/Ayoxb1/AgentVerse-Downloads/releases/download/v1.0.0-preview.1/AgentVerse-1.0.0-Windows-x64.exe)**

Todas las versiones: [Releases](https://github.com/Ayoxb1/AgentVerse-Downloads/releases)

## Instalar en 3 pasos

1. Ejecuta `AgentVerse-1.0.0-Windows-x64.exe`.
2. Si Windows muestra "Windows protegió su PC", pulsa **Más información → Ejecutar de todos modos**. Aparece porque el instalador aún no está firmado.
3. Abre AgentVerse. Si prefieres empezar sin lienzo, pulsa **Vista Simple** en la barra superior.

## Comprobar la descarga (opcional)

En PowerShell, dentro de la carpeta de descargas:

```powershell
Get-FileHash .\AgentVerse-1.0.0-Windows-x64.exe -Algorithm SHA256
```

Debe coincidir con:

```
cb7503942a6043ed480fe5c368d913740e9eddce5c2ce6cc5445b6a8a50c9936
```

## Requisitos

- Windows 10 u 11, 64 bits.
- Los agentes que quieras usar (Claude Code, Codex, etc.) instalados por tu cuenta; AgentVerse abre sus terminales, no los incluye.

## Preguntas frecuentes

- **¿Tiene coste?** La versión preliminar es gratuita.
- **¿Hay versión para macOS o Linux?** Todavía no se publica.
- **¿Envía mis datos a algún sitio?** No. El servidor local escucha solo en `127.0.0.1`.

## Página de descarga

La página de presentación y descarga está en `web/` (React + Vite + Motion) y se publica sola en GitHub Pages con `.github/workflows/pages.yml`. Lee la última versión publicada en Releases y actualiza enlaces, tamaños y SHA-256 solos. El `index.html` de la raíz es la versión anterior, que se puede borrar cuando Pages use GitHub Actions.
