@echo off
echo ========================================
echo   COMPTEUR PARTAGE EN TEMPS REEL
echo ========================================
echo.
echo Demarrage du serveur sur http://127.0.0.1:5000
echo.
echo IMPORTANT: NE FERMEZ PAS cette fenetre !
echo Pour arreter le serveur, appuyez sur CTRL+C
echo.
echo Ouvrez votre navigateur sur :
echo http://127.0.0.1:5000
echo.
echo ========================================
echo.

cd /d "%~dp0"
python -m uvicorn main:app --port 5000

pause
