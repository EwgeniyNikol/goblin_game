# Goblin Game – DOM Moving Element
[![Deploy to GitHub Pages](https://github.com/EwgeniyNikol/goblin_game/actions/workflows/deploy.yml/badge.svg)](https://github.com/EwgeniyNikol/goblin_game/actions)

[Играть](https://EwgeniyNikol.github.io/goblin_game/)

## Описание
Игровое поле 4x4. Гоблин перемещается в случайную клетку каждую секунду без удаления из DOM (`appendChild` к новой ячейке).  
Проект собран с Webpack и публикуется на GitHub Pages через GitHub Actions.

## Установка и запуск
```bash
npm install
npm start      # dev-сервер на порту 9000
npm run build  # production-сборка в dist
npm run lint   # проверка ESLint
npm test       # запуск Jest

