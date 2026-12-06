#!/usr/bin/env bash
# Reinstala la plantilla gratis «Shorts 3D de Animales» (yss.ale-ferr.com) en Linux (sesiones en la nube de Claude Code).
# Descarga el original de su web (comprueba la huella del zip), instala Node y Python dentro de la carpeta y aplica los
# dos ajustes de esta máquina: el navegador ya instalado de Playwright y el 3D por software.
# Uso: bash plantillas/shorts-3d-animales/instalar-linux.sh [carpeta]   (por defecto /home/user/shorts-3d-animales)
set -e
DEST="${1:-/home/user/shorts-3d-animales}"
mkdir -p "$DEST" && cd "$DEST"
if [ ! -f CLAUDE.md ]; then
  curl -fsSL https://yss.ale-ferr.com/gratis/shorts-3d-animales/descargar.sh -o /tmp/animales-descargar.sh
  bash /tmp/animales-descargar.sh   # el script original verifica el SHA-256 del zip antes de descomprimir
fi
npm ci --no-audit --no-fund --loglevel=error
[ -x .venv/bin/python ] || python3 -m venv .venv
.venv/bin/pip install -q -r instalar/requirements.txt
cat > animales <<'LANZ'
#!/usr/bin/env bash
cd "$(dirname "$0")"
exec .venv/bin/python herramientas/animales.py "$@"
LANZ
chmod +x animales
if ! grep -q 'process.platform === "linux"' remotion.config.ts; then cat >> remotion.config.ts <<'CFG'
// esta máquina (Linux en la nube): navegador ya instalado y 3D por software
if (process.platform === "linux") { Config.setBrowserExecutable("/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"); Config.setChromiumOpenGlRenderer("swangle"); }
CFG
fi
./animales comprobar
