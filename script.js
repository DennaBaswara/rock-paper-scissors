

let humanScore = 0
let computerScore = 0

function getComputerChoice() { 
    switch (Math.floor(Math.random()*3) ) {
        case 0 : 
        return "ROCK";
        case 1 : 
        return "PAPER";
        case 2 : 
        return "SCISSORS";
    }
};


function getHumanChoice() {
    const pilihan = prompt ("Type ROCK, PAPER or SCISSORS", "").toUpperCase()
    return pilihan
}

function playRound(humanChoice, computerChoice) {
    if(computerChoice=="ROCK" && humanChoice=="ROCK") {
        return "EQUAL!!! You both are ROCKS"
    } else if(computerChoice=="ROCK" && humanChoice=="PAPER") {
        humanScore++
        return "YOU WIN!!! PAPER beats ROCK"
    } else if(computerChoice=="ROCK" && humanChoice=="SCISSORS") {
        computerScore++
        return "YOU LOSE!!! ROCK beats SCISSORS"
    } else if(computerChoice=="PAPER" && humanChoice=="PAPER") {
        return "EQUAL!!! You both are PAPERS"
    } else if(computerChoice=="PAPER" && humanChoice=="ROCK") {
        computerScore++
        return "YOU LOSE!!! PAPER beats ROCK"
    } else if(computerChoice=="PAPER" && humanChoice=="SCISSORS") {
        humanScore++
        return "YOU WIN!!! SCISSORS beats PAPER"
    } else if(computerChoice=="SCISSORS" && humanChoice=="SCISSORS") {
        return "EQUAL!!! You both are SCISSORS"
    } else if(computerChoice=="SCISSORS" && humanChoice=="ROCK") {
        humanScore++
        return "YOU WIN!!! ROCK beats SCISSORS"
    } else if(computerChoice=="SCISSORS" && humanChoice=="PAPER") {
        computerScore++
        return "YOU LOSE!!! SCISSORS beats PAPER"
    }
}

let humanSelect 
let computerSelect 

function playGame() { do {
humanSelect = getHumanChoice()
computerSelect = getComputerChoice()


console.log("You : "+humanSelect)
console.log("Computer : "+computerSelect)


const roundResults = playRound(humanSelect, computerSelect)
console.log(roundResults)
console.log("Your Score : ", humanScore)
console.log("Computer Score : ", computerScore)
alert(roundResults)
console.log(roundResults)
}
while(humanSelect==computerSelect)
}
function playTheGame() {let round = 1

    const greetings = "Welcome to the ROCK PAPER SCISSORS game"

    alert(greetings)
    console.log(greetings)

    for (let i = 0; i < 5; i++) {
        let roundReminder = "Round "+ round + " begins!"
    alert(roundReminder)
    console.log(roundReminder)
    playGame()
    round+= 1
    }
    const endReminder = "The END"
   if (humanScore > computerScore) {
        finalResult = "Result : Human wins"
        console.log(finalResult);
        alert(endReminder)
        console.log(endReminder)
        alert(finalResult)
    } else if (humanScore == computerScore) {
        finalResult = "Result : Both are equal"
        console.log(finalResult);
        alert(endReminder)
        console.log(endReminder)
        alert(finalResult)
    } else if (humanScore < computerScore) {
        finalResult = "Result : Computer wins"
        console.log(finalResult);
        alert(endReminder)
        console.log(endReminder)
        alert(finalResult)
    }
}

playTheGame()