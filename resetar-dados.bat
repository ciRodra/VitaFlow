@echo off
title VitaFlow - Zerar dados
cd /d "%~dp0api"
set "PATH=%PATH%;C:\Program Files\nodejs"
echo Zerando os dados da demonstracao...
call npm run seed:banca
if errorlevel 1 (echo [ERRO] Falha no seed. A API esta ligada? & pause & exit /b 1)
echo.
echo Pronto! Aperte F5 no app e toque em Sair para comecar de novo.
timeout /t 5
