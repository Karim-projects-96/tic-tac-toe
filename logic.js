let boxes=document.querySelectorAll(".box");
let reset_button = document.querySelector("#reset-button");
let Newgame=document.querySelector("#New-game");
let msg_container = document.querySelector(".msg-container");
let msg=document.querySelector("#msg")

let turnO = true; // plyerturn

 const winpatterns = [
[ 0,1,2],
[0,3,6],
[0,4,8],
[1,4,7],
[2,5,8],
[2,4,6],
[3,4,5],
[6,7,8]
 ];
 
const resetGame= () =>{
turnO=true;
anableBoxes();
msg_container.classList.add("hide")
}

boxes.forEach((box) =>{
    box.addEventListener("click" , ()=>{
           
          if(turnO){
            box.innerText="O";
            box.style.color="#7400b8";
            turnO= false;
        }else{
            box.innerText="X";
            box.style.color="red";
turnO=true;

          }
          box.disabled=true;
          checkwinner();
    });
});


const anableBoxes = () =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const showWinner=(winner)=>{
    msg.innerText= `Congratulation Winner is  ${winner} 🎆🎇🧨`;
    msg.style.color="darkwhite";

    msg_container.classList.remove("hide");
    disableBoxes();
}
const checkwinner= () =>{

     for(pattern of winpatterns){

       
       let pos1val =   boxes[pattern[0]].innerText;
       let pos2val =   boxes[pattern[1]].innerText;
       let pos3val =   boxes[pattern[2]].innerText;

       if(pos1val != "" && pos2val != "" && pos3val != ""){
        if(pos1val === pos2val && pos2val === pos3val){
           
            showWinner(pos1val);
        }
       }
     }
};



Newgame.addEventListener("click",resetGame);
reset_button.addEventListener("click",resetGame);