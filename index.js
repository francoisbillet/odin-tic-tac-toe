function Gameboard() {
  const board = [
    [".", ".", "."],
    [".", ".", "."],
    [".", ".", "."],
  ];

  function getBoard() {
    board;
  }

  function draw(symbol, x, y) {
    if (board[x][y] !== ".") return;
    board[x][y] = symbol;
  }

  function printBoard() {
    const formattedBoard = [...board]
      .reverse()
      .map((row) => row.join(" "))
      .join("\n");

    console.log(formattedBoard);
  }

  function isWinner(symbol) {
    const isHorizontalWin = board.some((row) =>
      row.every((cell) => cell === symbol)
    );

    const isVerticalWin = Array.from({ length: board[0].length }).some(
      (_, index) => board.every((row) => row[index] === symbol)
    );

    const isDiagonalWin =
      board.every((row, index) => row[index] === symbol) ||
      board.every((row, index) => row[board.length - 1 - index] === symbol);

    return isHorizontalWin || isVerticalWin || isDiagonalWin;
  }

  function isTie() {
    return !board.some((row) => row.some((cell) => cell === "."));
  }

  return { getBoard, draw, printBoard, isWinner, isTie };
}

function GameController() {
  const board = Gameboard();

  const playerOneName = "John";
  const playerTwoName = "Jack";

  const players = [
    { name: playerOneName, symbol: "X" },
    { name: playerTwoName, symbol: "O" },
  ];
  let activePlayer = players[0];

  function getActivePlayer() {
    return activePlayer;
  }

  function switchPlayerTurn() {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  }

  function printNewRound() {
    board.printBoard();
    console.log(`It's ${activePlayer.name}'s turn`);
  }

  function playRound(x, y) {
    console.log(
      `Drawing ${activePlayer.name}'s ${activePlayer.symbol} symbol into row ${x} and column ${y}...`
    );

    board.draw(activePlayer.symbol, x, y);

    if (board.isWinner(activePlayer.symbol)) {
      console.log(`Congrats, ${activePlayer.name} won !`);
      return;
    }

    if (board.isTie()) {
      console.log("It's a tie !");
      return;
    }

    switchPlayerTurn();
    printNewRound();
  }

  printNewRound();

  return { getActivePlayer, playRound };
}

const game = GameController();

function tie() {
  game.playRound(2, 0);
  game.playRound(1, 1);
  game.playRound(2, 2);
  game.playRound(0, 2);
  game.playRound(0, 0);
  game.playRound(1, 0);
  game.playRound(1, 2);
  game.playRound(2, 1);
  game.playRound(0, 1);
}

function horizontalWin() {
  game.playRound(2, 0);
  game.playRound(1, 1);
  game.playRound(2, 2);
  game.playRound(0, 2);
  game.playRound(2, 1);
}

function verticalWin() {
  game.playRound(2, 0);
  game.playRound(1, 1);
  game.playRound(1, 0);
  game.playRound(0, 2);
  game.playRound(0, 0);
}

function diagonalWin() {
  game.playRound(0, 1);
  game.playRound(2, 0);
  game.playRound(1, 2);
  game.playRound(0, 2);
  game.playRound(2, 1);
  game.playRound(1, 1);
}

tie();
