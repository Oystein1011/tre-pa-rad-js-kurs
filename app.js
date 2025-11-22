// Mulige vinnerkombinasjoner
const winningCombos = [
  [0, 1, 2], // rad 1
  [3, 4, 5], // rad 2
  [6, 7, 8], // rad 3
  [0, 3, 6], // kolonne 1
  [1, 4, 7], // kolonne 2
  [2, 5, 8], // kolonne 3
  [0, 4, 8], // diagonal
  [2, 4, 6]  // diagonal
];

// 1) Hent alle rutene på brettet
const boxes = document.querySelectorAll("#boxes .box");

// 2) 9 ruter som starter tomme
let board = Array(9).fill(null);

// 3) Variabel som sier om spillet er ferdig
let gameOver = false;

// 4) Hvem sin tur det er (starter med mennesket)
let currentPlayer = "human";

// 5) Hover-effekt (mouseover og mouseout)
boxes.forEach((box, index)=>{
    // mouseover → vis spillerens forhåndsvisning
    box.addEventListener("mouseover", ()=>{
        if (board[index]===null && !gameOver) {
            box.style.backgroundImage = "url('img/x.svg')";
            box.style.backgroundSize = "cover";
            box.style.backgroundPosition = "center";
        }
    });

    // mouseout → fjern forhåndsvisning hvis ikke valgt
    box.addEventListener("mouseout", ()=>{
        if (board[index]===null) {
            box.style.backgroundImage = "";
        }
    })
});

// 6) Klikkhåndtering for spilleren
boxes.forEach((box, index)=>{
    box.addEventListener("click", () => {
        // 1. Stopp hvis ruta er tatt eller spillet er ferdig
        if (board[index] !== null || gameOver) return;
        
        //2. Fjern hover-bilde
        box.style.backgroundImage = "";

        // 3. Sett X
        box.classList.add("boxHuman");
        board[index] = "H";

        // 4. Sjekk om spiller vant
        if (checkWinner("H")) {
            gameOver = true;
            setTimeout(() => {
            alert("Du vant!");
            resetGame();
            }, 50);
            return;
        }

        // 5. Sjekk uavgjort
        if (isDraw()) {
        gameOver = true;
        setTimeout(() => {
        alert("Uavgjort!");
        resetGame();
        }, 50);
        return;
        }
        // 6. Maskinens tur
        computerMove();
    });
});
function checkWinner(playerCode){

    return winningCombos.some(function (combo){
        const a = combo [0];
        const b = combo [1];
        const c = combo [2];

        return (
            board [a] === playerCode &&
            board [b] === playerCode &&
            board [c] === playerCode
        );
    });
}
function isDraw() {
    return board.every(function (cell) {
        return cell !== null;
    });
}
function computerMove() {
  if (gameOver) return;

  // 1. Finn alle ledige ruter (der board[index] === null)
  const emptyIndexes = board
    .map((value, index) => (value === null ? index : null))
    .filter(index => index !== null);

  // Ingen ledige ruter (burde allerede vært fanget av isDraw)
  if (emptyIndexes.length === 0) {
    return;
  }

  // 2. Velg en tilfeldig LEDIG index
  const randomPos = Math.floor(Math.random() * emptyIndexes.length);
  const randomIndex = emptyIndexes[randomPos];

  console.log("Maskinen velger rute:", randomIndex, "av", emptyIndexes);

  const box = boxes[randomIndex];
  if (!box) {
    return;
  }

  // 3. Marker maskinens trekk
  board[randomIndex] = "C";
  box.classList.add("boxComputer");
  box.style.backgroundImage = "";

  // 4. Sjekk om maskinen vant
  if (checkWinner("C")) {
    gameOver = true;
    setTimeout(() => {
    alert("Maskinen vant");
    resetGame();
    }, 50);
  return;
  }

  // 5. Sjekk uavgjort
  if (isDraw()) {
    alert("Uavgjort!");
    gameOver = true;
    resetGame();
    return;
  }
}

function resetGame() {
    setTimeout(()=>{
        // 1. Nullstill state
        board=Array(9).fill(null);
        gameOver =false;
        currentPlayer ="human"

        // 2. Nullstill rutene visuelt
        boxes.forEach(box => {
            box.classList.remove("boxHuman", "boxComputer");
            box.style.backgroundImage = "";

        });
    }, 600);
}

