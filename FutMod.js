document.addEventListener('DOMContentLoaded', function() {
    const boxesContainer = document.getElementById('boxes-container');
    const remainingPlayersDisplay = document.getElementById('remaining-players');
    const remainingTimeDisplay = document.getElementById('remaining-time');
    const playerNameDisplay = document.querySelector('.player-name');
    const gameOverMessage = document.createElement('div');
    const skipRoundButton = document.getElementById('skip-round-button'); // Get Skip Round button

    let remainingPlayers = 25;
    let roundTime = 10;
    let timer;
    let players = [];
    let currentPlayerIndex = 0;

    const correctBoxes = {
        1: [1, 3, 7],
        2: [2, 4],
        3: [2],
        4: [1],
        5: [1, 5],
        6: [6],
        7: [1, 7, 13],
        8: [8],
        9: [1, 9],
        10: [1, 10],
        11: [7, 11],
        12: [8, 12],
        13: [1, 13, 14],
        14: [1, 7, 14],
        15: [8, 15],
        16: [16],
        17: [1, 3],
        18: [8],
        19: [1, 9],
        20: [1, 7, 13],
        21: [1],
        22: [6],
        23: [11],
        24: [16],
        25: [16]
    };

    // Fetch player names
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

    // Create 16 boxes
    const boxes = [];
    for (let i = 0; i < 16; i++) {
        const box = document.createElement('div');
        box.className = 'box';
        box.style.backgroundImage = `url(${images[i]})`;
        box.style.backgroundSize = 'cover';
        box.style.backgroundPosition = 'center';
        box.dataset.boxId = i + 1;

        box.addEventListener('click', function() {
            const currentRoundBoxes = correctBoxes[currentPlayerIndex + 1];
            if (currentRoundBoxes && currentRoundBoxes.includes(parseInt(box.dataset.boxId))) {
                box.style.visibility = 'hidden';
            }

            currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
            playerNameDisplay.textContent = `Oyuncu: ${players[currentPlayerIndex]}`;
            remainingPlayers--;
            remainingPlayersDisplay.textContent = remainingPlayers;

            resetTimer();

            // Check if all boxes are hidden (win condition)
            if (allBoxesHidden()) {
                alert('You Win!');
                resetGame(); // Reset the game after winning
            }

            // If no players remain (lose condition), reset the game
            if (remainingPlayers <= 0) {
                alert('Game Over!');
                resetGame();
            }
        });

        boxes.push(box);
        boxesContainer.appendChild(box);
    }

    // Start the round
    function startRound() {
        remainingTimeDisplay.textContent = roundTime;
        timer = setInterval(updateTime, 1000);
        if (remainingPlayers <= 0) {
            clearInterval(timer);
            alert('Game Over!');
            resetGame();
        }
    }

    // Reset the timer
    function resetTimer() {
        clearInterval(timer);
        roundTime = 10;
        startRound();
    }

    // Update the timer
    function updateTime() {
        roundTime--;
        remainingTimeDisplay.textContent = roundTime;

        if (roundTime <= 0) {
            clearInterval(timer);
            remainingPlayers--;

            remainingPlayersDisplay.textContent = remainingPlayers;

            currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
            playerNameDisplay.textContent = `Oyuncu: ${players[currentPlayerIndex]}`;

            if (remainingPlayers > 0) {
                roundTime = 10;
                startRound();
            } else {
                clearInterval(timer);
                alert('Game Over!');
                resetGame();
            }
        }
    }

    // Reset the game when it's over
    function resetGame() {
        remainingPlayers = 25;
        remainingPlayersDisplay.textContent = remainingPlayers;

        // Reset all boxes
        boxes.forEach(box => {
            box.style.visibility = 'visible';
        });

        // Reset the timer
        clearInterval(timer);
        roundTime = 10;
        startRound();
    }

    // Function to check if all boxes are hidden (win condition)
    function allBoxesHidden() {
        return boxes.every(box => box.style.visibility === 'hidden');
    }

    const skipRoundBox = document.getElementById('skip-round-box'); // Get Skip Round box

    // Skip Round Box functionality
    skipRoundBox.addEventListener('click', function() {
        currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
        playerNameDisplay.textContent = `Oyuncu: ${players[currentPlayerIndex]}`;

        remainingPlayers--;  // Decrease remaining players
        remainingPlayersDisplay.textContent = remainingPlayers;

        resetTimer();
    });
});
