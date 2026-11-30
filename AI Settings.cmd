@echo off
setlocal
cd /d "%~dp0"
if not exist "%LOCALAPPDATA%\DailyEnglish" mkdir "%LOCALAPPDATA%\DailyEnglish"
if not exist "%LOCALAPPDATA%\DailyEnglish\ai.json" copy "ai.example.json" "%LOCALAPPDATA%\DailyEnglish\ai.json" >nul
start "" notepad.exe "%LOCALAPPDATA%\DailyEnglish\ai.json"

