const userScoreNum = document.querySelector("#user-score");
const compScoreNum = document.querySelector("#comp-score");
let userScore=0;
let compScore=0;
const choices = document.querySelectorAll(".choice");
const message = document.querySelector("#msg");

const genCompChoice = () => {
    const opt=["rock","paper","scissors"];
    return opt[Math.floor(Math.random()*3)];
}

const playGame = (userChoice) => {
    const compChoice = genCompChoice();
    if((userChoice==="rock" && compChoice==="scissors") 
    || (userChoice==="paper" && compChoice==="rock")
    || (userChoice==="scissors" && compChoice==="paper")){
        userScoreNum.innerText=++userScore;
        message.innerText=`You choose ${userChoice} & Computer choose ${compChoice}, You won`;
        message.style.backgroundColor = "green";
    }
    else if((userChoice==="rock" && compChoice==="paper") 
    || (userChoice==="paper" && compChoice==="scissors")
    || (userChoice==="scissors" && compChoice==="rock")){
        compScoreNum.innerText=++compScore;
        message.innerText=`You choose ${userChoice} & Computer choose ${compChoice}, Computer won`;
        message.style.backgroundColor = "red";
    }
    else{
        message.innerText=`You choose ${userChoice} & Computer choose ${compChoice}, Game Draw`;
        message.style.backgroundColor = "#081b31";
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})