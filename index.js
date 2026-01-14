const getComputerChoice = (max=3) => {
    return Math.floor(Math.random() * max);
}

const choiceToNumber = (str) => {
    if (!str) return null;
    
    switch (str.toLowerCase().trim()) {
        case 'rock':
            return 0;
            break;
        case 'paper':
            return 1;
            break;
        case 'scissors':
            return 2;
            break;
        default:
            return null;
    }
}


const getHumanChoice = () => {
    const humanChoice = prompt('Choose your weapon');
    return choiceToNumber(humanChoice);
}

const playRound = () => {
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();

    if (humanChoice == null) {
        console.log('Invalid input, Round skipped');
        return
    } else if (humanChoice == computerChoice) {
        console.log('Draw!');
    } else if (
        (humanChoice == 1 && computerChoice == 0) ||
        (humanChoice == 2 && computerChoice == 1) ||
        (humanChoice == 0 && computerChoice == 2)   
    ) {
        console.log('HUMAN WINS!!!');
        humanScore++;
    } else { 
        console.log('COMPUTER WINS!!!');
        computerScore++;
    }
        console.log(`The score is:\n HUMAN: ${humanScore} ---- COMPUTER: ${computerScore}`); 
}

const playGame = (number) => {
    let i = 1;
    while ( i <= number) {
        playRound();
        i++;
    }
}

let computerScore = 0;
let humanScore = 0;

playGame(5);



