const tossSection = document.getElementById('toss-section');
const choiceSection = document.getElementById('choice-section');
const gameSection = document.getElementById('game-section');
const tossInput = document.getElementById('toss-input');
const oddButton = document.getElementById('odd-button');
const evenButton = document.getElementById('even-button');
const tossResult = document.getElementById('toss-result');
const batButton = document.getElementById('bat-button');
const bowlButton = document.getElementById('bowl-button');
const inningsTitle = document.getElementById('innings-title');
const playerInput = document.getElementById('player-input');
const playButton = document.getElementById('play-button');
const playerScoreDisplay = document.getElementById('player-score');
const computerScoreDisplay = document.getElementById('computer-score');
const targetSection = document.getElementById('target');
const targetScoreDisplay = document.getElementById('target-score');
const gameMessage = document.getElementById('game-message');

let playerScore = 0;
let computerScore = 0;
let playerBatting = true;
let target = 0;
let innings = 1;

function handleToss(playerChoice) {
    const playerToss = parseInt(tossInput.value);
    if (isNaN(playerToss) || playerToss < 1 || playerToss > 6) {
        alert('Please enter a number between 1 and 6 for the toss.');
        return;
    }
    const computerToss = Math.floor(Math.random() * 6) + 1;
    const total = playerToss + computerToss;
    const result = (total % 2 === 0) ? 'even' : 'odd';

    if (result === playerChoice) {
        tossResult.textContent = 'You won the toss!';
        choiceSection.style.display = 'block';
    } else {
        tossResult.textContent = 'Computer won the toss and chose to bowl.';
        playerBatting = true;
        startGame();
    }
    tossSection.style.display = 'none';
}

oddButton.addEventListener('click', () => handleToss('odd'));
evenButton.addEventListener('click', () => handleToss('even'));

batButton.addEventListener('click', () => {
    playerBatting = true;
    startGame();
});

bowlButton.addEventListener('click', () => {
    playerBatting = false;
    startGame();
});

function startGame() {
    choiceSection.style.display = 'none';
    gameSection.style.display = 'block';
    updateInningsTitle();
}

function updateInningsTitle() {
    if (innings === 1) {
        inningsTitle.textContent = playerBatting ? 'Your Batting' : 'Computer\'s Batting';
    } else {
        inningsTitle.textContent = playerBatting ? 'Your Batting (Chasing Target)' : 'Computer\'s Batting (Chasing Target)';
    }
}

playButton.addEventListener('click', () => {
    const playerValue = parseInt(playerInput.value);
    if (isNaN(playerValue) || playerValue < 0 || playerValue > 6) {
        alert('Please enter a number between 0 and 6.');
        return;
    }
    const computerValue = Math.floor(Math.random() * 7);

    gameMessage.textContent = `You played ${playerValue}, Computer played ${computerValue}`;

    if (playerValue === computerValue) {
        if (playerBatting) {
            gameMessage.textContent += '. You are OUT!';
            endInnings();
        } else {
            gameMessage.textContent += '. Computer is OUT!';
            endInnings();
        }
    } else {
        if (playerBatting) {
            playerScore += playerValue;
        } else {
            computerScore += computerValue;
        }
        updateScores();
        checkWin();
    }
    playerInput.value = '';
});

function updateScores() {
    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
}

function endInnings() {
    if (innings === 1) {
        innings = 2;
        target = (playerBatting ? playerScore : computerScore) + 1;
        targetSection.style.display = 'block';
        targetScoreDisplay.textContent = target;
        playerBatting = !playerBatting;
        updateInningsTitle();
    } else {
        endGame();
    }
}

function checkWin() {
    if (innings === 2) {
        if (playerBatting) {
            if (playerScore >= target) {
                gameMessage.textContent = 'You Win!';
                endGame();
            }
        } else {
            if (computerScore >= target) {
                gameMessage.textContent = 'Computer Wins!';
                endGame();
            }
        }
    }
}

function endGame() {
    playButton.disabled = true;
}
