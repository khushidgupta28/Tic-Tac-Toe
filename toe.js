let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let turn0=true;
let msg=document.querySelector("#msg");
let msgcontainer=document.querySelector(".msg-container");
let count=0;

const winPatterns= [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        if (turn0){
            box.innerText='O';
            turn0=false;
        }

        else{
            box.innerText='X';
            turn0=true;
        }
        box.disabled=true;
        count++;

        let iswinner=checkWinner();

        if (count===9 && !iswinner){
            draw();
        }
    })
});

const checkWinner= () =>{
    for(pattern of winPatterns){
        let p1=boxes[pattern[0]].innerText;
        let p2=boxes[pattern[1]].innerText;
        let p3=boxes[pattern[2]].innerText;
        if (p1!="" && p2!= "" && p3!= ""){
            if(p1===p2 && p2===p3){
                console.log("Winner");
                disableBoxes();
                showWinner(p1);
            }
        }
    }
}

const showWinner= (winner) =>{
    msg.innerText= `CONGRATULATIONS!!! THE WINNER OF THIS GAME IS ${winner}`;
    msgcontainer.classList.remove("hide");
}

const draw=() =>{
    msg.innerText=`Game is a Draw!!!!`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
}

const resetGame= () =>{
    turn0=true;
    enableBoxes();
    msgcontainer.classList.add("hide");
}

const disableBoxes=() =>{
    for(let box of boxes){
        box.disable=true;
    }
}

const enableBoxes= () =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

newGamebtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);