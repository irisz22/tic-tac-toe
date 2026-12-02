// Create gameboard
const gameBoard = function () {
    let gameboard = new Array(9);


}

function createPlayer(name, symbol) {
    return {
        name,
        symbol
    }
}

const player1 = createPlayer("Rose", "X");
const player2 = createPlayer("Iris", "O");