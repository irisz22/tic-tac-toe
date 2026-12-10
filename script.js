// Create individual cells 
function Cell() {
    let value = "";

    const setValue = (player) => {
        value = player;
    };

    const getValue = () => value;

    return { setValue, getValue };
}

// Create gameboard
function Gameboard() {
    const rows = 3;
    const columns = 3;
    const board = [];

    for (let i = 0; i < rows; i++) {
        board[i] = [];
        for (let j = 0; j < columns; j++) {
            board[i].push(Cell());
        }
    }

    const playMove = (xcoor, ycoor, player) => {
        const cellBool = board[xcoor][ycoor].getValue() === "";
        if (cellBool) {
            board[xcoor][ycoor].setValue(player);
        } else {
            console.log(`This move is valid!`);
            return;
        }
    }

    const printBoard = () => {
        const boardWithCellValues = board.map((row) =>
        row.map((cell) => cell.getValue()) // cell is just the name i gave 
        );
        console.log(boardWithCellValues);
    };
    // Using map to avoid mutating the original board

    return { playMove, printBoard };
}

function players() {
    const players = [
        {
            name: "Player One",
            symbol: "X",
        },
        {
            name: "Player Two",
            symbol: "O"
        }
    ]

    const getActivePlayerSym = () => activePlayer.symbol;

    let activePlayer = players[0];

    const getActivePlayer = () => activePlayer;

    const switchPlayerTurn = () => {
        if(activePlayer === players[0]) {
            activePlayer = players[1];
        } else {
            activePlayer = players[0];
        }
    };

    return { getActivePlayerSym, getActivePlayer, switchPlayerTurn };
}

const game = (() => {
    const board = Gameboard();
    const players = players();

    const printNewRound = () => {
        board.printBoard();
        console.log(`It's now ${players.getActivePlayer().name}'s turn!`);
    };

    const playRound = (xcoor, ycoor) => {
        console.log(
            `${players.getActivePlayer().name}'s makes a move on row ${xcoor} column ${ycoor}`
        );

        board.playMove(xcoor, ycoor, players.getActivePlayerSym());

        players.switchPlayerTurn();
        printNewRound();

    };

    printNewRound();

    return { playRound };
})();