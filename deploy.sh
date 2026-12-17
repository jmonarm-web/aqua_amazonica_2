#!/usr/bin/env bash
# ============================================================
#  Despliegue de Aqua Amazónica PWA  ·  local -> producción
# ------------------------------------------------------------
#  Producción: https://prototipo.aqua-ec.online
#  Servidor:   VPS Hostinger (nginx)  root@2.24.112.8
#  Docroot:    /var/www/aqua-prototipo  (owner www-data)
#  Método:     tar over SSH (sube solo el contenido, sin
#              dependencias extra; NO borra archivos que ya
#              no existan en local -> ver --mirror abajo).
#
#  Uso:
#     ./deploy.sh            # sube/actualiza los archivos
#     ./deploy.sh --mirror   # además borra en el server lo
#                            # que ya no exista en local
# ============================================================
set -euo pipefail

VPS_HOST="root@2.24.112.8"
VPS_KEY="$HOME/.ssh/id_ed25519"
REMOTE_DIR="/var/www/aqua-prototipo"

# Archivos que NO deben subir a producción
EXCLUDES=(
  --exclude='./deploy.sh'
  --exclude='*.bak'
  --exclude='.git'
  --exclude='.git/*'
  --exclude='./.claude'
  --exclude='./docs/manual'
  --exclude='.DS_Store'
  --exclude='Thumbs.db'
)

MIRROR=0
[[ "${1:-}" == "--mirror" ]] && MIRROR=1

echo ">> Desplegando a $VPS_HOST:$REMOTE_DIR"

if [[ $MIRROR -eq 1 ]]; then
  echo ">> Modo MIRROR: se borrará en el server lo que no exista en local."
  # Sube todo a un dir temporal, hace swap atómico y limpia.
  tar czf - "${EXCLUDES[@]}" . | ssh -i "$VPS_KEY" "$VPS_HOST" bash -s -- "$REMOTE_DIR" <<'REMOTE'
set -euo pipefail
DEST="$1"
TMP="${DEST}.new.$$"
rm -rf "$TMP"; mkdir -p "$TMP"
tar xzf - -C "$TMP"
rm -rf "${DEST}.old"; mv "$DEST" "${DEST}.old"; mv "$TMP" "$DEST"
chown -R www-data:www-data "$DEST"
rm -rf "${DEST}.old"
echo ">> Mirror OK"
REMOTE
else
  tar czf - "${EXCLUDES[@]}" . | ssh -i "$VPS_KEY" "$VPS_HOST" \
    "tar xzf - -C '$REMOTE_DIR' && chown -R www-data:www-data '$REMOTE_DIR' && echo '>> Subida OK'"
fi

echo ">> Listo. Verifica: https://prototipo.aqua-ec.online"
echo ">> Recordatorio PWA: si cambiaste código, sube el number de 'revision' en service-worker.js para forzar actualización en los clientes."
