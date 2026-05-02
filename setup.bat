@echo off
echo ===============================================
echo Configuracion de Estudiante App (React + Node.js)
echo ===============================================
echo.

echo [1] Instalando dependencias del Backend...
call npm install
if %errorlevel% neq 0 (
    echo Error en instalacion del backend
    exit /b 1
)

echo.
echo [2] Instalando dependencias del Frontend...
call npm run client-install
if %errorlevel% neq 0 (
    echo Error en instalacion del frontend
    exit /b 1
)

echo.
echo [3] Construyendo aplicacion React...
call npm run build
if %errorlevel% neq 0 (
    echo Error en build
    exit /b 1
)

echo.
echo ===============================================
echo Configuracion completada exitosamente!
echo ===============================================
echo.
echo Para iniciar la aplicacion en desarrollo:
echo   npm run dev
echo.
echo Para iniciar solo el backend:
echo   npm start
echo.
echo Para iniciar frontend en desarrollo:
echo   npm run client
echo.
pause
