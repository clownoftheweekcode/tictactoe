let allRows = document.querySelectorAll('tr');
let allCells = document.querySelectorAll('td');
let turn = "X";
let totalTurns = 0;
let board = [];
let possWins = [
    [1,2,3], [4,5,6], [7,8,9], // horizontal
    [1,4,7], [2,5,8], [3,6,9], // vertical
    [1,5,9], [3,5,7] // diagonal
];

allCells.forEach(cell => {
    cell.addEventListener('click', () => {
        console.log(board);
        if (cell.textContent === '') {
            cell.textContent = turn;
            if (turn === "X") {
                turn = "O";
            } else {
                turn = "X";
            }
            checkWinners();
        }
    });
});

function checkWinners() {
    for (let combi of possWins) {
        const [a,b,c] = combi;

    }
}