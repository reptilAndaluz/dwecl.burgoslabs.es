@echo off
powershell -ExecutionPolicy Bypass -File "%~dp0verificar-solucion.ps1"
if errorlevel 1 (
  echo.
  echo La verificacion fallo. Revisa el mensaje anterior.
)
pause
