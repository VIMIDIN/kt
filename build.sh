#!/bin/bash

echo "========================================"
echo "Сборка Real Madrid Shop"
echo "========================================"
echo ""

# Проверка установки Node.js
if ! command -v node &> /dev/null; then
    echo "ОШИБКА: Node.js не установлен!"
    echo "Пожалуйста, установите Node.js с сайта https://nodejs.org"
    exit 1
fi

echo "Node.js установлен!"
echo ""

# Установка зависимостей
echo "Установка зависимостей..."
npm install
if [ $? -ne 0 ]; then
    echo "ОШИБКА при установке зависимостей!"
    exit 1
fi

echo ""
echo "Сборка проекта..."
npm run build
if [ $? -ne 0 ]; then
    echo "ОШИБКА при сборке проекта!"
    exit 1
fi

echo ""
echo "========================================"
echo "Сборка завершена успешно!"
echo "========================================"
echo ""
echo "Теперь вы можете открыть файл:"
echo "build/index.html"
echo ""
echo "Откройте файл build/index.html в браузере!"

