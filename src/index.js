import './css/style.css';
import goblinImg from './img/goblin.png';

const DEFAULT_BOARD_SIZE = 4;
const MOVE_INTERVAL_MS = 1000;

class GoblinGame {
  constructor(boardSize = DEFAULT_BOARD_SIZE) {
    this.boardSize = boardSize;
    this.container = document.querySelector('.game-container');

    if (!this.container) {
      throw new Error('Элемент .game-container не найден в DOM');
    }

    this.cells = [];
    this.goblinElement = null;
    this.currentPosition = -1;
    this.intervalId = null;
    this.init();
  }

  get totalCells() {
    return this.boardSize ** 2;
  }

  init() {
    this.createBoard();
    this.createGoblin();
    this.startMoving();
  }

  createBoard() {
    this.container.innerHTML = '';
    for (let i = 0; i < this.totalCells; i += 1) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.index = i;
      this.container.append(cell);
      this.cells.push(cell);
    }
  }

  createGoblin() {
    this.goblinElement = document.createElement('img');
    this.goblinElement.src = goblinImg;
    this.goblinElement.classList.add('goblin');
    this.goblinElement.alt = 'goblin';
    this.moveToRandomCell();
  }

  moveToRandomCell() {
    if (!this.goblinElement) return;
    const newPosition = this.getRandomPosition();
    this.currentPosition = newPosition;
    this.cells[newPosition].append(this.goblinElement);
  }

  getRandomPosition() {
    let newPos;
    do {
      newPos = Math.floor(Math.random() * this.cells.length);
    } while (newPos === this.currentPosition);
    return newPos;
  }

  startMoving() {
    this.intervalId = setInterval(() => {
      this.moveToRandomCell();
    }, MOVE_INTERVAL_MS);
  }

  stopMoving() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  destroy() {
    this.stopMoving();
    this.container.innerHTML = '';
    this.cells = [];
    this.goblinElement = null;
  }
}

export default GoblinGame;

document.addEventListener('DOMContentLoaded', () => {
  const game = new GoblinGame();
  return game;
});
