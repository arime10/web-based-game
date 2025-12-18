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

    
    fetch('/footballers')
        .then(response => response.json())
        .then(data => {
            players = data; 
            playerNameDisplay.textContent = `Oyuncu: ${players[currentPlayerIndex].name}`;
            startRound(); 
        })
        .catch(error => console.error('Oyuncular yüklenirken hata oluştu:', error));

    const images = [
        'spain.png', 'mancity.png', 'topscorer.png', 'italy.png', 'lens.png',
        'everton.png', 'champions.jpg', 'denmark.png', 'newcastle.png', 'bdor.jpg',
        'girona.png', 'juve.png', 'dortmund.png', 'germany.png', 'spurs.jpeg',
        'chelsea.png'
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

    
    function getCorrectBox(player) {
        const correctBoxes = [];

        if (player.nationality_id === 1) correctBoxes.push(1); // İspanya
        if (player.team_id === 1) correctBoxes.push(2); // ManCity
        if (player.topscorer === 1) correctBoxes.push(3); // Gol Kralı
        if (player.nationality_id === 2) correctBoxes.push(4); // İtalya
        if (player.team_id === 2) correctBoxes.push(5); // Lens
        if (player.team_id === 3) correctBoxes.push(6); // Everton
        if (player.champions === 1) correctBoxes.push(7); // Şampiyonlar
        if (player.nationality_id === 3) correctBoxes.push(8); // Danimarka
        if (player.team_id === 4) correctBoxes.push(9); // Newcastle
        if (player.ballondor === 1) correctBoxes.push(10); // Ballon d'Or
        if (player.team_id === 5) correctBoxes.push(11); // Girona
        if (player.team_id === 6) correctBoxes.push(12); // Juventus
        if (player.team_id === 7) correctBoxes.push(13); // Dortmund
        if (player.nationality_id === 4) correctBoxes.push(14); // Almanya
        if (player.team_id === 13) correctBoxes.push(15); // Spurs
        if (player.team_id === 9) correctBoxes.push(16); // Chelsea

        return correctBoxes; 
    }
});
