@echo off
title VitaFlow - Desligar
taskkill /fi "WINDOWTITLE eq VitaFlow API*" /t /f >nul 2>nul
taskkill /fi "WINDOWTITLE eq VitaFlow App*" /t /f >nul 2>nul
echo API e app desligados.
timeout /t 3
