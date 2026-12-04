@echo off
title VitaFlow - Iniciar demonstracao
cd /d "%~dp0"
set "PATH=%PATH%;C:\Program Files\nodejs;C:\Program Files\Git\cmd"

where node >nul 2>nul || (echo [ERRO] Node.js nao encontrado neste computador. & pause & exit /b 1)
if not exist "api\package.json" (echo [ERRO] Coloque este arquivo na pasta VitaFlow, ao lado de api e mobile. & pause & exit /b 1)

echo.
echo ============================================
echo   VitaFlow - preparando a demonstracao
echo ============================================
echo.

echo [1/6] Fechando janelas antigas da API e do app...
taskkill /fi "WINDOWTITLE eq VitaFlow API*" /t /f >nul 2>nul
taskkill /fi "WINDOWTITLE eq VitaFlow App*" /t /f >nul 2>nul
timeout /t 2 /nobreak >nul

echo [2/6] Preparando a API (instala na primeira vez)...
pushd api
call npm ls --depth=0 >nul 2>nul || call npm install
if not exist ".env" copy ".env.example" ".env" >nul
call npx prisma db push >nul
if errorlevel 1 (echo [ERRO] Falha ao preparar o banco. & popd & pause & exit /b 1)

echo [3/6] Zerando os dados da demonstracao...
call npm run seed:banca
if errorlevel 1 (echo [ERRO] Falha no seed. & popd & pause & exit /b 1)
popd

echo [4/6] Ligando a API...
start "VitaFlow API" /d "%~dp0api" cmd /k npm run dev
set /a tentativas=0
:esperaapi
curl -s -o nul http://localhost:3333/health && goto apiok
set /a tentativas+=1
if %tentativas% geq 30 (echo [ERRO] A API nao respondeu. Veja a janela "VitaFlow API". & pause & exit /b 1)
timeout /t 2 /nobreak >nul
goto esperaapi
:apiok
echo       API no ar em http://localhost:3333

echo [5/6] Ligando o app (pode levar ate 1 minuto)...
pushd mobile
call npm ls --depth=0 >nul 2>nul || call npm install
popd
start "VitaFlow App" /d "%~dp0mobile" cmd /k npx expo start --web --clear
set /a tentativas=0
:esperaapp
curl -s -o nul http://localhost:8081 && goto appok
set /a tentativas+=1
if %tentativas% geq 60 (echo [ERRO] O app nao respondeu. Veja a janela "VitaFlow App". & pause & exit /b 1)
timeout /t 2 /nobreak >nul
goto esperaapp
:appok

echo [6/6] Abrindo o app em formato de celular...
timeout /t 3 /nobreak >nul
start "" msedge --app=http://localhost:8081 --window-size=430,900

echo.
echo ============================================
echo   Pronto! Use a janela em formato de celular.
echo   Para zerar os dados: resetar-dados.bat
echo   Para desligar tudo:  parar-demo.bat
echo   NAO feche as janelas "VitaFlow API" e "VitaFlow App".
echo ============================================
echo.
pause
