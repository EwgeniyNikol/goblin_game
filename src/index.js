import './css/style.css';
import goblinImg from './img/goblin.png';

class GoblinGame {
  constructor(boardSize = 4) {
    this.boardSize = boardSize;
    this.container = document.querySelector('.game-container');
    this.cells = [];
    this.goblinElement = null;
    this.currentPosition = -1;
    this.intervalId = null;
    this.init();
  }

  init() {
    this.createBoard();
    this.createGoblin();
    this.startMoving();
  }

  createBoard() {
    this.container.innerHTML = '';
    for (let i = 0; i < this.boardSize ** 2; i += 1) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.index = i;
      this.container.appendChild(cell);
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
    const newPosition = this.getRandomPosition();
    this.currentPosition = newPosition;
    this.cells[newPosition].appendChild(this.goblinElement);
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
    }, 1000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const game = new GoblinGame();
  return game;
});
