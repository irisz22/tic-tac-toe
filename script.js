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
    };

    const getBoard = () => board;

    let invalid = false;
    const checkInvalid = () => invalid;

    const playMove = (xcoor, ycoor, player) => {
        const cellBool = board[xcoor][ycoor].getValue() === "";
        if (cellBool) {
            board[xcoor][ycoor].setValue(player);
            invalid = false;
        } else {
            console.log("But, this move is invalid!");
            invalid = true;
            return;
        }
    };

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
    };

    const resetBoard = () => {
        board.forEach((row) => {
            row.forEach((cell) => {
                cell.setValue("");
            });
        });
    };

    // Check for ties
    const checkTies = () => {board.every((row) => 
        row.every((cell) => cell.getValue() !== "")
    )};

    return { getBoard, playMove, printBoard, checkWinning, checkInvalid, resetBoard, checkTies };
};

// Game function and logic
function Game(
    player1 = "Player One",
    player2 = "Player Two") {
    
    const board = Gameboard();
    
    const setPlayerOne = (player1) => player1;
    const setPlayerTwo = (player2) => player2;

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

    const resetPlayer = () => activePlayer = players[0];

    // Print board in console
    const printNewRound = () => {
        board.printBoard();
        console.log(`It's now ${getActivePlayer().name}'s turn!`);
    };

    let win = false;
    const getWin = () => win;

    const playRound = (xcoor, ycoor) => {
        console.log(
            `${getActivePlayer().name}'s makes a move on row ${xcoor} column ${ycoor}`
        );

        board.playMove(xcoor, ycoor, getActivePlayer().symbol);
        console.log(`Move is ${board.isInvalid()}`);

        if (board.checkWinning(xcoor, ycoor, getActivePlayer().name)) {
            board.printBoard();
            win = true;
            return;
        } else {
            switchPlayerTurn();
            printNewRound();
        }

    };

    // Some reference the Gameboard(), once called in display it will be called on the Game()
    return { playRound, getBoard: board.getBoard, setPlayerOne, setPlayerTwo, getActivePlayer, checkInvalid: board.checkInvalid, checkTies: board.checkTies, getWin, resetPlayer, resetBoard: board.resetBoard };
};

// Display Controls
function Display() {
    const game = Game();

    const boardDisplay = document.getElementById("game");
    const textDisplay = document.querySelector(".text");
    const resetButton = document.querySelector(".reset");

    // Gameboard for this game
    let board = game.getBoard();

    // 'Removes' all content and repopulates board from data from backend
    const updateScreen = () => {
        boardDisplay.textContent = "";
        textDisplay.textContent = "";

        let player = game.getActivePlayer().name;
        let win = game.getWin();
        let invalid = game.checkInvalid();
        let ties = game.checkTies();

        // Change text based on situation
        // WHERE TO PUT THIS TEXT IS BETTER, IN THE BUTTON UPDATE OR OUTSIDE!!
        if (win) {
            textDisplay.textContent = `${player} has won the game!`;
        } else if (invalid) {
            textDisplay.textContent = `That was an invalid move! Now it's ${player}'s turn...`;
        } 
        textDisplay.textContent = `It's now ${player}'s turn...`
        
        // Updating board display each time
        board.forEach((row, rowindex) => {
            row.forEach((cell, colindex) => {
                const cellButton = document.createElement("button");
                cellButton.classList.add('cell');

                cellButton.dataset.row = rowindex;
                cellButton.dataset.col = colindex;

                if (cell.getValue() === "X") {
                    cellButton.classList.add('red');
                } else if (cell.getValue() === "O") {
                    cellButton.classList.add('blue');
                }

                cellButton.textContent = cell.getValue();
                boardDisplay.appendChild(cellButton);

                // Two game ending conditions & normal execution play
                if (win) {
                    textDisplay.textContent = `${player} has won the game!`;
                    return;
                } else if (ties) {
                    textDisplay.textContent = "There has been a tie!";
                    return;                    
                } else {
                    // executing the move when pressed
                    cellButton.addEventListener("click", playedMove);
                }
            });
        });

    };

    // Play move function to update UI
    function playedMove(e) {
        let xcoor = e.target.dataset.row;
        let ycoor = e.target.dataset.col;
        game.playRound(xcoor, ycoor);
        
        updateScreen();
    };

    // Reset game function to reset UI and backend
    function resetGame() {
        game.resetBoard();
        game.resetPlayer();

        updateScreen();
    };

    resetButton.addEventListener("click", resetGame);

    // Initial render
    updateScreen();
}

Display();

// Put names and display results!