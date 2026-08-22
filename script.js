const cells=document.querySelectorAll(".cell");
const status=document.querySelector("#status");
const  reset=document.querySelector("#reset-button");
const newGame = document.querySelector("#new");
const info = document.querySelector(".game-container");
const winningLine=document.querySelector(".winning-pattern")


let turno=true;
let gameOver=false;

const winPatterns=[
     [0,1,2],
     [0,3,6],
     [0,4,8],
     [1,4,7],
     [2,5,8],
     [2,4,6],
     [3,4,5],
     [6,7,8]
];

cells.forEach((box) => {
box.addEventListener("click", () => {

if(gameOver || box.innerText !== ""){
    return;
}


    if(turno){
      box.innerText="X"; 
      box.style.color="beige";
      turno=false;
    }
    else{
        box.innerText="O"
        box.style.color="beige";
        turno=true;
    }

   checkWiner();
     if(!gameOver){
        checkDraw();
           }

         
   
 });
 });

const checkWiner = () => {
    for (let pattern of winPatterns){
        let pos1= cells[pattern[0]].innerText
        let pos2= cells[pattern[1]].innerText
        let pos3= cells[pattern[2]].innerText

       if   (
                 pos1 != ""
             &&
                 pos2 != ""
             &&
                 pos3 != ""
            ) { 

        if(pos1 === pos2
          && pos2 === pos3){
           showWinner(pos1); 
           drawWinningLine(pattern); 
           return;  
}
 }
  }
   };

const showWinner = (winner) => {
    status.innerText=(`Congratulations, Winner is ${winner}`)
    info.classList.remove("hide");
    gameOver=true;
    reset.classList.add("hide");
   
};

const resetGame = () => {
    turno=true;
    gameOver=false;

    cells.forEach((cell) => {
        cell.innerText="";
    });

    info.classList.add("hide");
    status.innerText="";
   

    reset.classList.remove("hide");
    winningLine.style.display="none";

    
};

const checkDraw=()=> {
     let filled=[...cells].every((cell) => cell.innerText !== "");
     if(filled){
     status.innerText="It's A Draw!";
     info.classList.remove("hide");
     reset.classList.add("hide");
     gameOver=true;
     turnInfo.innerText="";

 if(document.body.classList.contains("light-m"))
    {
    status.style.color="#000000";
    } 
 else{
    status.style.color="beige";
    } 
 
}};

newGame.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);

const drawWinningLine=(pattern) => {

    const firstcell=cells[pattern[0]];
    const lastcell=cells[pattern[2]];

const boardRect=document.querySelector(".game-board").
getBoundingClientRect();

const firstrect=firstcell.getBoundingClientRect();
const lastrect=lastcell.getBoundingClientRect();

const x1=
firstrect.left +
firstrect.width / 2 -
boardRect.left;

const y1=
firstrect.top +
firstrect.height / 2 -
boardRect.top;

const x2=
lastrect.left +
lastrect.width / 2 -
boardRect.left;

const y2=
lastrect.top +
lastrect.height / 2 -
boardRect.top;

const length=Math.sqrt(
    (x2-x1)**2 +
    (y2-y1)**2
);

const angle=Math.atan2
(y2-y1,x2-x1) * (180 / Math.PI);

winningLine.style.display="block";
winningLine.style.width=`${length}px`;

winningLine.style.left=`${x1}px`;
winningLine.style.top=`${y1}px`;

winningLine.style.transform=
`rotate(${angle}deg)`;
};


const darkModeBtn = document.getElementById("dark");
darkModeBtn.addEventListener("click", () => {
document.body.classList.toggle("light-mode");

if(document.body.classList.contains("light-mode"))
{
    status.style.color="#000000";
}
 else{
    status.style.color="beige";
 }
});

