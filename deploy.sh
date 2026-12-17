#!/bin/bash

# Detener el script si ocurre algún error
set -e

# Generar la fecha automáticamente
FECHA=$(date +"%d/%m/%y")
echo "🚀 Iniciando despliegue para: $FECHA"

git checkout main
git pull origin main

git checkout deploy
git merge main -m "Merge $FECHA"

echo "📦 Compilando assets con Vite/Mix..."
npm run build

# Forzar la subida de los assets compilados
git add public/build -f

if ! git diff --cached --quiet; then
  git commit -m "Deploy a staging - Merge $FECHA"
else
  echo "Sin cambios nuevos en public/build, saltando commit..."
fi

echo "☁️ Subiendo a la rama deploy..."
git push origin deploy

# Regresar a main para que puedas seguir trabajando
git checkout main

echo "✅ ¡Listo! El push origin deploy se ejecutó con éxito."
