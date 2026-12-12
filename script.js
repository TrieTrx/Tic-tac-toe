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
    function resetBoard() {
        for(let i = 0; i < rows; i++) {
            for(let j = 0; j < columns; j++) {
                board[i][j].assignValue(' ');
            }
        }
    }
    return {printBoard, toggleCell, getValue, resetBoard};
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
    function getOtherPlayer() {
        switchPlayer();
        let otherName = currentPlayer.name;
        switchPlayer();
        return otherName;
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
        let ok = 0;

        let draw = true;
        for(let i = 0; i < 3; i++) {
            for(let j = 0; j < 3; j++) {
                if(board.getValue(i, j) === ' ') draw = false;
            }
        }
        if(draw) return 2;

        for(let i = 0; i < 3; i++) {
            if(board.getValue(i, 0) !== ' ') {
                let currentState = 1;
                for(let j = 0; j < 3; j++) 
                    if(board.getValue(i, 0) !== board.getValue(i, j)) currentState = 0;
                ok |= currentState;
            }
        }
        for(let j = 0; j < 3; j++) {
            if(board.getValue(0, j) !== ' ') {
                let currentState = 1;
                for(let i = 0; i < 3; i++) 
                    if(board.getValue(0, j) !== board.getValue(i, j)) currentState = 0;
                ok |= currentState;
            }
        }

        if(board.getValue(0, 0) !== ' ') {
            let currentState = 1;
            for(let i = 0; i < 3; i++) {
                if(board.getValue(0, 0) !== board.getValue(i, i))
                    currentState = 0;
            }
            ok |= currentState;
        }

        // Anti-diagonal
        if(board.getValue(0, 2) !== ' ') {
            let currentState = true;
            for(let i = 0; i < 3; i++) {
                if(board.getValue(0, 2) !== board.getValue(i, 2-i))
                    currentState = false;
            }
            ok |= currentState;
        }
        return ok
    }
    function resetBoard() {
        board.resetBoard();
        currentPlayer = players[0];
    }
    return {playTurn, getValue, getPlayer, getCondition, resetBoard, getOtherPlayer};
}

function screenController() {
    const game = GameController();
    function updateBoard() {
        const finished = game.getCondition();

        const header = document.querySelector('h1');
        if(finished == 2) header.innerHTML = "This is a draw"
        else if(finished == 1) header.innerText = `${game.getOtherPlayer()} win!`
        else header.innerText = `This is ${game.getPlayer()}'s turn`

        const board = document.getElementById('board');
        board.innerHTML = "";
        for(let i = 0; i < 3; i++) {
            for(let j = 0; j < 3; j++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.textContent = game.getValue(i, j);
                cell.addEventListener('click', () => {
                    if(finished) {
                        game.resetBoard();
                    }
                    else {
                        game.playTurn(i, j);
                    }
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

