document.addEventListener('DOMContentLoaded', function() {
    const boxesContainer = document.getElementById('boxes-container'); 
    const remainingPlayersDisplay = document.getElementById('remaining-players'); 
    const remainingTimeDisplay = document.getElementById('remaining-time'); 
    const playerNameDisplay = document.querySelector('.player-name'); 
    const skipRoundButton = document.getElementById('skip-round-button'); 

    let remainingPlayers = 25;
    let roundTime = 10; 
    let timer; 
    let players = []; 
    let currentPlayerIndex = 0; 


    fetch('/players')
    .then(response => response.json())
    .then(data => {
        players = data;
        playerNameDisplay.textContent = `Oyuncu: ${players[currentPlayerIndex]}`;
        startRound();
    })
    .catch(error => console.error('Error fetching players:', error));

const images = [
    'goldrare.jpg', 'hero.jpg', 'century.jpg', 'sphero.jpg',
    'totalrush.jpg', 'goldnormal.jpg', 'totw.jpg', 'icon.jpg',
    'rttk.jpg', 'trackstars.jpg', 'silverrare.jpg', 'centuryicon.jpg',
    'ballondor.jpg', 'thunder.jpg', 'thundericon.jpg', 'silvernormal.jpg'
];
const boxes = [];
for (let i = 0; i < 16; i++) {
    const box = document.createElement('div'); 
    box.className = 'box';
    box.style.backgroundImage = `url(${images[i]})`; 
    box.style.backgroundSize = 'cover'; 
    box.style.backgroundPosition = 'center'; 
    box.dataset.boxId = i + 1; 

    box.addEventListener('click', function() {
        const currentPlayer = players[currentPlayerIndex];
        const correctBoxes = getCorrectBox(currentPlayer);

        if (correctBoxes.includes(parseInt(box.dataset.boxId))) {
            box.style.visibility = 'hidden';
        }

        remainingPlayers--; 
        remainingPlayersDisplay.textContent = remainingPlayers; 

        if (allBoxesHidden()) {
            alert('Kazandınız!'); 
            resetGame(); 
            return;
        }

        
        if (remainingPlayers <= 0) {
            alert('Kaybettiniz!'); 
            resetGame();
            return;
        }

       
        currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
        playerNameDisplay.textContent = `Oyuncu: ${players[currentPlayerIndex].name}`;

        resetTimer(); 
    });

    boxes.push(box); 
    boxesContainer.appendChild(box); 
}
function allBoxesHidden() {
    return boxes.every(box => box.style.visibility === 'hidden');
}

function startRound() {
    remainingTimeDisplay.textContent = roundTime; 
    timer = setInterval(updateTime, 1000);
    if (remainingPlayers <= 0) {
        clearInterval(timer); 
        alert('Oyun Bitti!'); 
    }
}


function resetTimer() {
    clearInterval(timer);
    roundTime = 10; 
    startRound();
}

function updateTime() {
    roundTime--; 
    remainingTimeDisplay.textContent = roundTime; 

    if (roundTime <= 0) {
        clearInterval(timer); 
        remainingPlayers--; 
        remainingPlayersDisplay.textContent = remainingPlayers;

        currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
        playerNameDisplay.textContent = `Oyuncu: ${players[currentPlayerIndex].name}`;

        if (remainingPlayers > 0) {
            roundTime = 10; 
            startRound(); 
        } else {
            clearInterval(timer);
            alert('Oyun Bitti!'); 
            resetGame(); 
        }
    }
}


function resetGame() {
    remainingPlayers = 25; 
    currentPlayerIndex = 0; 
    remainingPlayersDisplay.textContent = remainingPlayers;
    playerNameDisplay.textContent = `Oyuncu: ${players[currentPlayerIndex].name}`;

    boxes.forEach(box => {
        box.style.visibility = 'visible'; 
    });

    clearInterval(timer);
    roundTime = 10; 
    startRound(); 
}

const skipRoundBox = document.getElementById('skip-round-box'); 

skipRoundBox.addEventListener('click', function() {
    currentPlayerIndex = (currentPlayerIndex + 1) % players.length; 
    playerNameDisplay.textContent = `Oyuncu: ${players[currentPlayerIndex].name}`;

    remainingPlayers--; 
    remainingPlayersDisplay.textContent = remainingPlayers;

    resetTimer(); 
});





});