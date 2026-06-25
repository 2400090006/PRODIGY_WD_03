const cells=document.querySelectorAll(".cell");

const status=document.getElementById("status");

const restart=document.getElementById("restart");

let board=["","","","","","","","",""];

let currentPlayer="X";

let running=true;

const winPatterns=[

[0,1,2],

[3,4,5],

[6,7,8],

[0,3,6],

[1,4,7],

[2,5,8],

[0,4,8],

[2,4,6]

];

cells.forEach(cell=>cell.addEventListener("click",cellClicked));

restart.addEventListener("click",restartGame);

function cellClicked(){

const index=this.dataset.index;

if(board[index]!=""||!running){

return;

}

board[index]=currentPlayer;

this.textContent=currentPlayer;

checkWinner();

}

function changePlayer(){

currentPlayer=currentPlayer=="X"?"O":"X";

status.textContent="Player "+currentPlayer+"'s Turn";

}

function checkWinner(){

let won=false;

for(let i=0;i<winPatterns.length;i++){

const pattern=winPatterns[i];

const a=board[pattern[0]];

const b=board[pattern[1]];

const c=board[pattern[2]];

if(a==""||b==""||c=="") continue;

if(a==b&&b==c){

won=true;

break;

}

}

if(won){

status.textContent="🎉 Player "+currentPlayer+" Wins!";

running=false;

}

else if(!board.includes("")){

status.textContent="🤝 Match Draw!";

running=false;

}

else{

changePlayer();

}

}

function restartGame(){

board=["","","","","","","","",""];

currentPlayer="X";

running=true;

status.textContent="Player X's Turn";

cells.forEach(cell=>cell.textContent="");

}