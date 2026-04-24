import GoblinGame from '../index';

describe('GoblinGame', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    container.classList.add('game-container');
    document.body.appendChild(container);
  });

  afterEach(() => {
    document.body.innerHTML = '';
    jest.clearAllTimers();
  });

  test('должен выбросить ошибку, если .game-container не найден', () => {
    document.body.innerHTML = '';
    expect(() => {
      const game = new GoblinGame();
      game.stopMoving();
    }).toThrow('Элемент .game-container не найден в DOM');
  });

  test('должен создать поле 4x4 (16 ячеек)', () => {
    const game = new GoblinGame();
    expect(game.cells.length).toBe(16);
    expect(container.children.length).toBe(16);
    game.stopMoving();
  });

  test('гоблин должен быть в DOM после создания', () => {
    const game = new GoblinGame();
    const goblin = container.querySelector('.goblin');
    expect(goblin).not.toBeNull();
    game.stopMoving();
  });

  test('гоблин должен перемещаться в другую ячейку', () => {
    jest.useFakeTimers();
    const game = new GoblinGame();
    const initialCell = game.currentPosition;

    jest.advanceTimersByTime(1000);
    expect(game.currentPosition).not.toBe(initialCell);
    game.stopMoving();
  });

  test('stopMoving должен очищать интервал', () => {
    const game = new GoblinGame();
    game.stopMoving();
    expect(game.intervalId).toBeNull();
  });
});
