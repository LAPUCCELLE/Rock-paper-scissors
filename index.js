const ROCK = 0;
const PAPER = 1;
const SCISSORS = 2;

const buttonRock = document.createElement('button');
const buttonPaper = document.createElement('button');
const buttonScissors = document.createElement('button');
const buttonContainer = document.createElement('div');
const divResult = document.createElement('div');
const divScore = document.createElement('div');
const divWinner = document.createElement('div');

buttonRock.textContent = 'Rock';
buttonPaper.textContent = 'Paper';
buttonScissors.textContent = 'Scissors';

buttonRock.dataset.choice = ROCK;
buttonPaper.dataset.choice = PAPER;
buttonScissors.dataset.choice = SCISSORS;

divWinner.style.fontWeight = 'bold';

buttonContainer.append(buttonRock,buttonPaper,buttonScissors);
document.body.append(buttonContainer);
document.body.append(divResult,divScore,divWinner);


let computerScore = 0;
let humanScore = 0;

const disableButtons = () => { 
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => button.disabled = true);
}


const getComputerChoice = (max=3) => {
    return Math.floor(Math.random() * max);
}


const handleClick = (e) => {
    if (computerScore === 5 || humanScore === 5) disableButtons();
    const humanChoice = Number(e.target.dataset.choice);
    const result = playRound(humanChoice);
    divResult.textContent = result;
    divScore.textContent = `Score HUMAN: ${humanScore} - COMPUTER ${computerScore}`;
    if (humanScore === 5) {
        divWinner.textContent = "HUMAN WINS THE GAME!!!"; 
        divResult.textContent = '';
    } else if (computerScore === 5) {
        divWinner.textContent = "COMPUTER WINS THE GAME!!!";
        divResult.textContent = ''
    }
}

buttonContainer.addEventListener('click', handleClick);

const playRound = (humanChoice) => {

    let computerChoice = getComputerChoice();
    if (humanChoice === computerChoice) {
        return 'Draw';
    } else if (
        (humanChoice == 1 && computerChoice == 0) ||
        (humanChoice == 2 && computerChoice == 1) ||
        (humanChoice == 0 && computerChoice == 2)   
    ) {
        humanScore++;
        return 'HUMAN WINS!!!'
    } else {    
        computerScore++;
        return 'COMPUTER WINS!!!';
    }
}




