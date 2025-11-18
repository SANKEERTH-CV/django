document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('game-form');
    const numberInput = document.getElementById('number-input');
    const resultDiv = document.getElementById('result');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const userNumber = parseInt(numberInput.value);
        const computerNumber = Math.floor(Math.random() * 101);

        const userIsEven = userNumber % 2 === 0;
        const computerIsEven = computerNumber % 2 === 0;

        let resultText = `You chose ${userNumber} (which is ${userIsEven ? 'even' : 'odd'}). The computer chose ${computerNumber} (which is ${computerIsEven ? 'even' : 'odd'}). `;

        if (userIsEven === computerIsEven) {
            resultText += 'You win!';
        } else {
            resultText += 'You lose!';
        }

        resultDiv.textContent = resultText;
    });
});
