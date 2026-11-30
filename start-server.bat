@echo off
title Full Stack Start (Server + Admin)

echo ============================
echo Starting Backend Server...
echo ============================

start cmd /k "cd /d D:\ReactSQLServer\Server && npm start"

timeout /t 3 >nul

echo ============================
echo Starting Admin Panel...
echo ============================

start cmd /k "cd /d D:\ReactSQLServer\Admin && npm run dev -- --host"

echo ============================
echo All services started!
echo ============================

pause