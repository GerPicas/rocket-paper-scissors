function getComputerChoice() {
    return Math.round(Math.random() * (3 - 1) + 1);
}

function getHumanChoice(valores) {
    let humanChoice = prompt("What is your choice?");
    let a = humanChoice.toLowerCase();
    let human = a.charAt(0) + a.charAt(1);

    if (human == valores[0]) {
        human = 0;
    } else if (human == valores[1]) {
        human = 1;
    } else if (human == valores[2]) {
        human = 2;
    }

    return human;
}

function playRound(valores, humanScore, computerScore) {
    let human = getHumanChoice(valores);
    let computerChoice = getComputerChoice();
    let computer = computerChoice - 1;
    let winner;

    if (human == computer) {
        console.log("Eligieron la misma opcion! Empate");
    } else if (human == 0 && computer == 1) {   //papel vs piedra #
        console.log("Perdiste! Papel le gana a Piedra");
        winner = "r";
        return winner;
    } else if (computer == 0 && human == 1) {
        console.log("Ganaste! Papel le gana a Piedra");
        winner = "h";
        return winner;
    } else if (computer == 0 && human == 2) {  //piedra vs tijera #
        console.log("Perdiste! Piedra le gana a tijera");
        winner = "r";
        return winner;
    } else if (computer == 2 && human == 0) {
        console.log("Ganaste! Piedra le gana a tijera");
        winner = "h";
        return winner;
    } else if (computer == 2 && human == 1) {  //papel vs tijera
        console.log("Perdiste! Tijera le gana a papel");
        winner = "r";
        return winner;
    } else if (computer == 1 && human == 2) {
        console.log("Ganaste! Tijera le gana a papel");
        winner = "h";
        return winner;
    };
    
}

function playGame(valores) {
    let humanScore = 0;
    let computerScore  = 0;
    while (humanScore < 5 && computerScore < 5) {
        let winner = playRound(valores, humanScore, computerScore);
        if (winner == "h") {
            humanScore++;
        } else {
            computerScore++;
        }
    }

    if (humanScore == 5) {
        console.log("Felicitaciones! Has ganado");
    } else {
        console.log("Perdiste!")
    }
}

let valores = ["pi", "pa", "ti"];

playGame(valores);