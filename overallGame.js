document.addEventListener('DOMContentLoaded', function () {
    const gameMessage = document.getElementById('game-message'); 
    const scoreDisplay = document.getElementById('score'); 
    let correctAnswers = 0; 
    let wrongAnswers = 0; 
    let players = []; 
    let player1, player2, currentFeature1, currentFeature2; 

    
    fetch('/gamers')
        .then(response => response.json())
        .then(gamersData => {
            players = gamersData;
            generatePlayers(); 
        })
        .catch(error => console.error('Hata:', error));

  
    function generatePlayers() {
        const randomIndex1 = Math.floor(Math.random() * players.length); 
        let randomIndex2;
        do {
            randomIndex2 = Math.floor(Math.random() * players.length); 
        } while (randomIndex1 === randomIndex2); 

        player1 = players[randomIndex1];
        player2 = players[randomIndex2];

        const features = ['PAC', 'SHO', 'PAS', 'DRI', 'DEF', 'PHY']; 

        currentFeature1 = features[Math.floor(Math.random() * features.length)];
        currentFeature2 = features[Math.floor(Math.random() * features.length)];

        document.getElementById('player1').textContent = `${player1.name} - ${currentFeature1}`;
        document.getElementById('player2').textContent = `${player2.name} - ${currentFeature2}`;
        document.getElementById('vs').textContent = 'VS';

        gameMessage.textContent = 'Özellik karşılaştırmasını yapmak için bir butona basın.';
    }

    window.showFeature = function () {

        document.getElementById('player1').textContent = `${player1.name} - ${currentFeature1}: ${player1[currentFeature1]}`;
        document.getElementById('player2').textContent = `${player2.name} - ${currentFeature2}: ${player2[currentFeature2]}`;

        gameMessage.textContent = 'Doğru ya da yanlış olduğunu tahmin edin:';
    };

    window.checkAnswer = function (userAnswer) {
        let correctAnswer;

        if (player1[currentFeature1] > player2[currentFeature2]) {
            correctAnswer = 'higher'; 
        } else if (player1[currentFeature1] < player2[currentFeature2]) {
            correctAnswer = 'lower'; 
        } else {
            correctAnswer = 'same'; 
        }

        if (userAnswer === correctAnswer) {
            correctAnswers++; 
            gameMessage.textContent = `Doğru yaptınız! ${player1.name} - ${player1[currentFeature1]} ${currentFeature1}  ${player2.name} - ${player2[currentFeature2]} ${currentFeature2}`;
        } else {
            wrongAnswers++; 
            gameMessage.textContent = `Yanlış cevap! ${player1.name} - ${player1[currentFeature1]} ${currentFeature1}  ${player2.name} - ${player2[currentFeature2]} ${currentFeature2}`;
        }

        
        scoreDisplay.textContent = `Doğru: ${correctAnswers} / Yanlış: ${wrongAnswers}`;

        setTimeout(() => {
            if (correctAnswers === 5) {
                
                alert('Kazandınız!');
                correctAnswers = 0;
                wrongAnswers = 0;
                scoreDisplay.textContent = `Doğru: ${correctAnswers} / Yanlış: ${wrongAnswers}`;
                generatePlayers(); 
            } else if (wrongAnswers === 3) {
                alert('3 yanlışa ulaştınız kaybettiniz');
                correctAnswers = 0;
                wrongAnswers = 0;
                scoreDisplay.textContent = `Doğru: ${correctAnswers} / Yanlış: ${wrongAnswers}`;
                generatePlayers(); 
            } else {
                generatePlayers();
            }
        }, 3000); 

    };

});
