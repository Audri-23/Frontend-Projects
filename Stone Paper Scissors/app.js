let userScore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userSc=document.querySelector("#user-score");
const compSc=document.querySelector("#comp-score");

choices.forEach((choice)=>{
    choice.addEventListener("click", ()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});

const playGame = (userChoice)=>{
    const compChoice=genCompChoice();

    if (userChoice===compChoice){
        msg.innerText="Game was Draw! Play Again."
        msg.style.backgroundColor="grey";
    }else{
        if (userChoice==="rock"){
            if (compChoice==="paper"){
                msg.innerText=`You Lose! Paper beats your ${userChoice}`;
                msg.style.backgroundColor="red";
                compScore+=1;
                compSc.innerText=compScore;
            }else{
                msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`;
                msg.style.backgroundColor="green";
                userScore+=1;
                userSc.innerText=userScore;
            }
        }else if (userChoice==="paper"){
            if (compChoice==="rock"){
                msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`;
                msg.style.backgroundColor="green";
                userScore+=1;
                userSc.innerText=userScore;
            }else{
                msg.innerText=`You Lose! Scissors beats your ${userChoice}`;
                msg.style.backgroundColor="red";
                compScore+=1;
                compSc.innerText=compScore;
        }
        }else{
            if (compChoice==="rock"){
                msg.innerText=`You Lose! Rock beats your ${userChoice}`;
                msg.style.backgroundColor="red";
                compScore+=1;
                compSc.innerText=compScore;
            }else{
                msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`;
                msg.style.backgroundColor="green";
                userScore+=1;
                userSc.innerText=userScore;
            }
        }
    }
}


const genCompChoice = ()=>{
    const options=["rock", "paper", "scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
}