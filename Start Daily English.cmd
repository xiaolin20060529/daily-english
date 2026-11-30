@echo off
setlocal
cd /d "%~dp0"
if not exist "runtime\python.exe" goto systempython
"runtime\python.exe" -B server.py
goto done
:systempython
py -3 -B server.py
:done
if errorlevel 1 pause

