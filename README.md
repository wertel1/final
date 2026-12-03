# DevSecOps Final Project

## Описание
Проект состоит из двух взаимодействующих сервисов:
1. `app`: Node.js (Express) веб-приложение, считающее посещения.
2. `redis`: База данных в памяти для хранения счетчика.

## Запуск
docker compose up -d --build

## Проверка
- С хоста: curl http://localhost:3000
- Из контейнера: docker compose exec redis redis-cli GET visits

## Управление
- Логи: docker compose logs app
- Остановка: docker compose stop app
- Запуск: docker compose start app
- Очистка: docker compose down
