document.addEventListener('DOMContentLoaded', () => {
    // Game state variables
    let playerScore = 0;
    let computerScore = 0;
    let target = -1;
    let playerIsBatting = true;
    let gameOver = false;

    // DOM Elements for Toss
    const tossSection = document.getElementById('toss-section');
    const tossInput = document.getElementById('toss-input');
    const oddButton = document.getElementById('odd-button');
    const evenButton = document.getElementById('even-button');
    const tossResult = document.getElementById('toss-result');

    // DOM Elements for Choice
    const choiceSection = document.getElementById('choice-section');
    const batButton = document.getElementById('bat-button');
    const bowlButton = document.getElementById('bowl-button');

    // DOM Elements for Game
    const gameBoard = document.getElementById('game-board');
    const playerHeading = document.getElementById('player-heading');
    const playerChoices = document.getElementById('player-choices');
    const computerChoiceDisplay = document.getElementById('computer-choice');
    const resultMessage = document.getElementById('result-message');
    const playerScoreDisplay = document.getElementById('player-score');
    const computerScoreDisplay = document.getElementById('computer-score');
    const targetDisplay = document.getElementById('target');

    function handleToss(playerTossChoice) {
        const playerTossNumber = parseInt(tossInput.value);
        if (isNaN(playerTossNumber) || playerTossNumber < 0 || playerTossNumber > 6) {
            tossResult.textContent = 'Please enter a number between 0 and 6.';
            return;
        }

        const computerTossNumber = Math.floor(Math.random() * 7);
        const sum = playerTossNumber + computerTossNumber;
        const resultIsEven = sum % 2 === 0;

        let tossWinner;
        if ((resultIsEven && playerTossChoice === 'Even') || (!resultIsEven && playerTossChoice === 'Odd')) {
            tossWinner = 'player';
            tossResult.textContent = `You chose ${playerTossChoice} and the number ${playerTossNumber}. The computer chose ${computerTossNumber}. The sum is ${sum}. You won the toss!`;
            tossSection.style.display = 'none';
            choiceSection.style.display = 'block';
        } else {
            tossWinner = 'computer';
            tossResult.textContent = `You chose ${playerTossChoice} and the number ${playerTossNumber}. The computer chose ${computerTossNumber}. The sum is ${sum}. The computer won the toss.`;
            tossSection.style.display = 'none';
            const computerChoice = Math.random() < 0.5 ? 'bat' : 'bowl';
            if (computerChoice === 'bat') {
                playerIsBatting = false;
                resultMessage.textContent = 'Computer has chosen to bat first.';
            } else {
                playerIsBatting = true;
                resultMessage.textContent = 'Computer has chosen to bowl first.';
            }
            startGame();
        }
    }

    oddButton.addEventListener('click', () => handleToss('Odd'));
    evenButton.addEventListener('click', () => handleToss('Even'));

    batButton.addEventListener('click', () => {
        playerIsBatting = true;
        resultMessage.textContent = 'You have chosen to bat first.';
        startGame();
    });

    bowlButton.addEventListener('click', () => {
        playerIsBatting = false;
        resultMessage.textContent = 'You have chosen to bowl first.';
        startGame();
    });

    function startGame() {
        choiceSection.style.display = 'none';
        gameBoard.style.display = 'block';
        updatePlayerHeading();
    }

    function updatePlayerHeading() {
        if (playerIsBatting) {
            playerHeading.textContent = "Your Turn to Bat";
        } else {
            playerHeading.textContent = "Your Turn to Bowl";
        }
    }

    playerChoices.addEventListener('click', (e) => {
        if (gameOver || !e.target.classList.contains('choice')) return;

        const playerChoice = parseInt(e.target.dataset.value);
        const computerChoice = Math.floor(Math.random() * 7);

        computerChoiceDisplay.textContent = computerChoice;

        if (playerIsBatting) {
            if (playerChoice === computerChoice) {
                resultMessage.textContent = 'You are out!';
                target = playerScore + 1;
                targetDisplay.textContent = target;
                playerIsBatting = false;
                resultMessage.textContent += ` Computer needs to score ${target} to win.`;
                updatePlayerHeading();
                if(target === 1){
                    resultMessage.textContent = 'Computer needs to score 1 to win.';
                }
            } else {
                playerScore += playerChoice;
                playerScoreDisplay.textContent = playerScore;
                resultMessage.textContent = `You scored ${playerChoice} runs.`;
            }
        } else {
            if (playerChoice === computerChoice) {
                resultMessage.textContent = 'Computer is out! You win!';
                gameOver = true;
                playerChoices.style.display = 'none';
            } else {
                computerScore += computerChoice;
                computerScoreDisplay.textContent = computerScore;
                resultMessage.textContent = `Computer scored ${computerChoice} runs.`;

                if (target !== -1 && computerScore >= target) {
                    resultMessage.textContent += ' Computer wins!';
                    gameOver = true;
                    playerChoices.style.display = 'none';
                }
            }
        }
    });
});
