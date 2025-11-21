@echo off
echo ========================================
echo Сборка Real Madrid Shop
echo ========================================
echo.

echo Проверка установки Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ОШИБКА: Node.js не установлен!
    echo Пожалуйста, установите Node.js с сайта https://nodejs.org
    pause
    exit /b 1
)

echo Node.js установлен!
echo.

echo Установка зависимостей...
call npm install
if errorlevel 1 (
    echo ОШИБКА при установке зависимостей!
    pause
    exit /b 1
)

echo.
echo Сборка проекта...
call npm run build
if errorlevel 1 (
    echo ОШИБКА при сборке проекта!
    pause
    exit /b 1
)

echo.
echo ========================================
echo Сборка завершена успешно!
echo ========================================
echo.
echo Теперь вы можете открыть файл:
echo build\index.html
echo.
echo Дважды кликните на файл build\index.html
echo или перетащите его в браузер!
echo.
pause

