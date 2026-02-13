let boxes = document.querySelectorAll(".box");
let resetBtn=document.querySelector(".reset-btn");
let winMsg=document.querySelector(".winner");
let whole=document.querySelector(".container");
let turn=document.querySelector("#turn");
let currPlayer=1;

let winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        if (currPlayer){
            box.innerText="O";
            currPlayer=0;
            turn.innerText="X's Turn";
        }else{
            box.innerText="X";
            currPlayer=1;
            turn.innerText="O's Turn";
        }
        box.disabled=true;
        box.style.backgroundColor="#C6D8FF";
        winner();
    });
});


const checkDraw= ()=>{
    for (let box of boxes){
        if (box.innerText===""){
            return false;
        }
    }
    return true;
}

const disBoxes = ()=>{
    for (let box of boxes){
        box.disabled=true;
    }
}

const enBoxes = ()=>{
    for (let box of boxes){
        box.disabled=false;
        box.innerText="";
        box.style.backgroundColor="#fff";
    }
}

const winner = ()=>{
    for (let pattern of winPatterns){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;

        if (pos1!="" && pos2!="" && pos3!=""){
            if (pos1===pos2 && pos2===pos3){
                disBoxes();
                winMsg.innerText=`Congratulations, Winner is Player ${pos1}`;
                winMsg.style.display="flex";
                whole.classList.add("hide");
                resetBtn.innerText="New Game";
                return;
            }
        }
    }
    if (checkDraw()){
        disBoxes();
        winMsg.innerText=`Game is Draw! Try Again`;
        winMsg.style.display="flex";
        whole.classList.add("hide");
        resetBtn.innerText="New Game";
    }
}

const resetGame = ()=>{
    currPlayer=1;
    enBoxes();
    winMsg.style.display="none";
    whole.classList.remove("hide");
    resetBtn.innerText="Reset Game";
}

resetBtn.addEventListener("click", resetGame);
