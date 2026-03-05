function getComputerChoice() {
    return Math.round(Math.random() * (3 - 1) + 1);
}

function getHumanChoice() {
    let a = prompt("What is your choice?");
    return a;
}

function playRound(valores, humanScore, computerScore) {
    let humanChoice = getComputerChoice();
    let computerChoice = getComputerChoice();
    let a = humanChoice.toLowerCase();
    let human = a.charAt(0) + a.charAt(1);
    let computer = computerChoice - 1;

    if (human == valores[0]) {
        human = 0;
    } else if (human == valores[1]) {
        human = 1;
    } else if (b == valores[2]) {
        human = 2;
    }

    if (human == computer) {
        console.log("Eligieron la misma opcion! Empate");
    } else if (human == 0 && computer == 1) {   //papel vs piedra #
        console.log("Perdiste! Papel le gana a Piedra");
        computerScore++;
    } else if (computer == 0 && human == 1) {
        console.log("Ganaste! Papel le gana a Piedra");
        humanScore++;
    } else if (computer == 0 && human == 3) {  //piedra vs tijera #
        console.log("Perdiste! Piedra le gana a tijera");
        computerScore++;
    } else if (computer == 3 && human == 0) {
        console.log("Ganaste! Piedra le gana a tijera");
        humanScore++;
    } else if (computer == 3 && human == 1) {  //papel vs tijera
        console.log("Perdiste! Tijera le gana a papel");
        computerScore++;
    } else if (computer == 1 && human == 3) {
        console.log("Ganaste! Tijera le gana a papel");
        humanScore++;
    };
    
}

function playGame(valores) {
    let humanScore = 0;
    let computerScore  = 0;
    while (humanScore <= 5 || computerScore <= 5) {
        playRound(valores, humanScore, computerScore);
    }
}

let valores = ["pi", "pa", "ti"];

playGame(valores);