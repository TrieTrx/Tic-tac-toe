function Cell() {
    let content = ' ';
    function assignValue(player) {
        content = player
    }
    function getValue() {
        return content;
    }
    return {assignValue, getValue};
}

function Gameboard() {
    const rows = 3, columns = 3;
    const board = [];
    for(let i = 0; i < rows; i++) {
        board[i] = [];
        for(let j = 0; j < columns; j++) board[i].push(Cell());
    }
    function printBoard() {
        const boardValue = board.map((row) =>
            row.map((cell) => cell.getValue())
        );
        console.log(boardValue);
    }
    function toggleCell(x, y, player) {
        if(board[x][y].getValue() === ' ') {
            board[x][y].assignValue(player);
            return true;
        }
        return false;
    }
    function getValue(x, y) {
        return board[x][y].getValue();
    }
    return {printBoard, toggleCell, getValue};
}

function GameController(playerOneName="Player One", playerTwoName = "Player Two") {
    const board = Gameboard();
    const players = [
        {
            "name": playerOneName,
            "token": 'X'
        },
        {
            "name": playerTwoName,
            "token": 'O'
        }
    ];
    let currentPlayer= players[0];
    function switchPlayer() {
        currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
    }
    function getPlayer() {
        return currentPlayer.name;
    }
    function playTurn(x, y) {
        if(board.toggleCell(x, y, currentPlayer.token)) {
            switchPlayer();
        }
        board.printBoard();
    }
    function getValue(x, y) {
        return board.getValue(x, y);
    }
    function getCondition() {
        return true;
    }
    return {playTurn, getValue, getPlayer, getCondition};
}

function screenController() {
    const game = GameController();
    function updateBoard() {
        const finished = game.getCondition();

        const header = document.querySelector('h1');
        header.innerText = `This is ${game.getPlayer()}'s turn`

        const board = document.getElementById('board');
        board.innerHTML = "";
        for(let i = 0; i < 3; i++) {
            for(let j = 0; j < 3; j++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.textContent = game.getValue(i, j);
                cell.addEventListener('click', () => {
                    game.playTurn(i, j);
                    updateBoard();
                });
                cell.style.color = game.getValue(i, j) == 'X' ? "red" : "green";
                board.append(cell);
            }
        }
    }
    return {updateBoard};
}

const screen = screenController();
screen.updateBoard();

