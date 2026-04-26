
// Dynamic output

const choices = ["bat", "ball", "stump"];
const restart = document.getElementById("restart");
const timer = document.getElementById("timer");
const userChoice = document.getElementById("userChoice");
const compChoice = document.getElementById("compChoice");
const result = document.getElementById("result");
const finalScore = document.getElementById("finalScore");
const compScore = document.getElementById("compScore");
const OutPut = document.getElementById("game_result");


// Varibles


let score = 0;
let cScore = 0;
let time = 30;
let gameActive = true;


// Game Buttons 

choices.forEach(choice => {
    document.getElementById(choice).addEventListener("click", () => {
        play(choice);
    })    
})


// Restart Game Button

restart.addEventListener("click", () => {
    restartGame();
})




// Different Functions for game


// This is play function

function play(uChoice){
    if (gameActive)
        {
            const CRC = CompRandomChoice();
            const finalResult = getResult(uChoice, CRC);
            if (finalResult === "You Won! ") score++;
            if (finalResult === "You Lose !") cScore++;
            updateUI(uChoice, CRC, finalResult);
        }
    else
        finalUi("Game Over", score, cScore);
}

// Computer choice function


function CompRandomChoice(){
    const CompRandom = Math.floor(Math.random()*3);
    if (CompRandom === 0) return "bat";
    if (CompRandom === 1) return "ball";
    else
        return "stump";
}

// Result Function

function getResult(uChoice, cChoice){
    if (uChoice === cChoice) return "It is a Tie";
    if ((uChoice === "bat" && cChoice === "ball") || (uChoice === "ball" &&cChoice === "stump") || (uChoice === "stump" && cChoice === "bat"))
        return "You Won! ";
    else
        return "You Lose !";
}

// UI Update Function

function updateUI(users_Choice, Computers_Choice, Final_result){
    userChoice.innerText = `Your Choice is ${users_Choice}`;
    compChoice.innerText = `Computer Choice is ${Computers_Choice}`;
    result.innerText = `${Final_result}`;
    finalScore.innerText = `Your score is ${score}`; 
    compScore.innerText = `Computer score is ${cScore}`;
}

// Game Time function
let countdown;
function gameTimer(){
    clearInterval(countdown);
    countdown = setInterval( () => {
        time--;
        timer.innerText = `Time = ${time}`;
        if (time <= 0)
        {
            gameActive = false;
            clearInterval(countdown);
            result.innerText = `Time is Up and Game over`
            if (score > cScore)
                OutPut.innerText = "Congratulation You Won!";
            else if (score < cScore)
                OutPut.innerText = "Sorry You lose !";
            else
                OutPut.innerText = "It is a tie game "   
        }
    },1000)
}


// Reset Display Function

function resetUi(){
    userChoice.innerText = ``;
    compChoice.innerText = ``;
    result.innerText = ``;
    finalScore.innerText = `Your Score is 0`; 
    compScore.innerText = `Computer Score is 0`;
    timer.innerText = `Time = ${time}`;
    OutPut.innerText = ``;
}


gameTimer();
function restartGame(){
    score = 0;
    cScore = 0;
    time = 30;
    gameActive = true;
    resetUi();
    gameTimer();
}

function finalUi(last_msg, user_score, computer_score){
    userChoice.innerText = ``;
    compChoice.innerText = `Please Restart the Game`;
    result.innerText = '';
    finalScore.innerText = `Your score is ${user_score}`; 
    compScore.innerText = `Computer score is ${computer_score}`;
    timer.innerText = ``;
}
   