function getComputerChoice() {
    return Math.round(Math.random() * (3 - 1) + 1);
}

function getHumanChoice() {
    let a = prompt("What is your choice?");
    return a;
}


let humanScore = 0;
let computerScore = 0;
console.log(getHumanChoice())