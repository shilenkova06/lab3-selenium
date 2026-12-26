# Лабораторная работа №3 — Автоматизация тест-кейсов с Selenium

## Описание

Автоматизация 7 тест-кейсов с использованием JavaScript (Node.js),
Selenium WebDriver и фреймворка Mocha.

## Стек

- Node.js
- selenium-webdriver 4.x
- Mocha 12.x
- Google Chrome (Selenium Manager сам подбирает ChromeDriver)

## Задания

1. **Sample To-Do App** — полный сценарий работы со списком дел
2. **Авторизация** — успешный вход и ошибка при неверных данных
3. **Новая вкладка** — переключение между вкладками
4. **Alert / Confirm / Prompt** — работа с диалоговыми окнами
5. **Динамическая загрузка** — явные ожидания (`WebDriverWait`)
6. **Расписание Мосполитеха** — поиск группы и открытие расписания
7. **Demoblaze** — добавление MacBook air в корзину

## Запуск

    npm install
    npm test

Ожидаемый результат: **10 passing**.

## Структура

- `test/todo.test.js` — задание 1
- `test/login.test.js` — задание 2
- `test/windows.test.js` — задание 3
- `test/alerts.test.js` — задание 4
- `test/dynamic.test.js` — задание 5
- `test/mospolytech.test.js` — задание 6
- `test/demoblaze.test.js` — задание 7
- `sample-to-do-app.html` — локальная страница для задания 1
