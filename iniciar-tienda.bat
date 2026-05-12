@echo off
title ShopEasy - Backend
cd /d "%~dp0backend"
echo.
echo  ShopEasy - servidor en http://localhost:3000
echo  Cierra esta ventana para detener el servidor.
echo.
node server.js
if errorlevel 1 pause
