@echo off
color 0B
echo ========================================================
echo        Iniciando Servidor Local - Praetorium Legal
echo ========================================================
echo.
echo La pagina se abrira en tu navegador automaticamente.
echo Para probar el modo celular: 
echo 1. Presiona F12 o Click Derecho -^> Inspeccionar
echo 2. Busca el icono de telefono/tablet arriba a la izquierda.
echo.
cd frontend
npm run dev
pause
