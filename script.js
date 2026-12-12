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
            console.log("But, this move is invalid!");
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

    
    const checkWinning = (x, y, winner) => {
        let row = 0;
        let col = 0;
        let diag = 0;
        let rdiag = 0;

        for (let i = 0; i < 3; i++) {
            // Check rows
            if (board[x][i].getValue() === board[x][y].getValue()) {
                row++;
            }

            if (board[i][y].getValue() === board[x][y].getValue()) {
                col++;
            }

            if (board[i][i].getValue() === board[x][y].getValue()) {
                diag++;
            }

            if (board[2 - i][i].getValue() === board[x][y].getValue()) {
                rdiag++;
            }
        }


        if (row === 3 || col === 3 || diag === 3 || rdiag === 3) {
            console.log(`${winner} has won!`);
            return true;
        } else {
            return false;
        }

        
    }

    return { playMove, printBoard, checkWinning };
}

// Game IIFE
const game = ((
    player1 = "Player One",
    player2 = "Player Two"
) => {
    const board = Gameboard();
    // Creating the player object
    const players = [
        {
            name: player1,
            symbol: "X"
        },
        {
            name: player2,
            symbol: "O"
        }
    ];

    let activePlayer = players[0];

    const getActivePlayer = () => activePlayer;
    
    const switchPlayerTurn = () => {
        if(activePlayer === players[0]) {
            activePlayer = players[1];
        } else {
            activePlayer = players[0];
        }
    };

    const printNewRound = () => {
        board.printBoard();
        console.log(`It's now ${getActivePlayer().name}'s turn!`);
    };

    const playRound = (xcoor, ycoor) => {
        console.log(
            `${getActivePlayer().name}'s makes a move on row ${xcoor} column ${ycoor}`
        );

        board.playMove(xcoor, ycoor, getActivePlayer().symbol);

        if (board.checkWinning(xcoor, ycoor, getActivePlayer().name)) {
            board.printBoard();
            return;
        } else {
            switchPlayerTurn();
            printNewRound();
        }

    };

    printNewRound();

    return { playRound };
})();