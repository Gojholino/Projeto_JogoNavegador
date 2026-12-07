@echo off
rem Inicia o servidor do Juramento de Cinzas (dois cliques neste arquivo).
cd /d "%~dp0jogo"
echo Conferindo dependencias...
python -m pip install -q -r requirements.txt
if errorlevel 1 (
  echo.
  echo Nao foi possivel instalar as dependencias. O Python esta instalado e no PATH?
  pause
  exit /b 1
)
echo Abrindo o jogo no navegador em alguns segundos...
start "" cmd /c "timeout /t 3 >nul & start http://localhost:8000"
echo Para desligar o servidor, feche esta janela ou aperte Ctrl+C.
python -m uvicorn servidor.app:app --host 0.0.0.0 --port 8000
pause
