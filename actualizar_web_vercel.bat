@echo off
color 0A
echo ========================================================
echo       Actualizador Web - Praetorium Legal (Vercel)
echo ========================================================
echo.
echo Este script guardara tus cambios en GitHub y Vercel los
echo publicara automaticamente en la web.
echo.

git add .
set /p mensaje="Escribe que cambiaste (ej: 'Nuevos textos' o 'Cambio de fotos'): "
if "%mensaje%"=="" set mensaje="Actualizacion rapida automatica"

echo.
echo Guardando...
git commit -m "%mensaje%"

echo.
echo Subiendo los cambios a internet...
git push origin main

echo.
echo ========================================================
echo LISTO! Tu web se actualizara en Vercel en un par de minutos.
echo ========================================================
pause
