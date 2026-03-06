let userscore=0;
let computerscore=0;
const choices=document.querySelectorAll('.choice');
const msg=document.querySelector('#msg');
const userscorepara=document.querySelector('#user-score');
const computerscorepara=document.querySelector('#computer-score');

const gencompchoice=()=>{
    const options=['rock','paper','scissors'];
    const randidx=Math.floor(Math.random()*3);
    return options[randidx];
}
 const drawgame=()=>{
    console.log("game draw");
    msg.innerText="game draw";
    msg.style.backgroundColor="#081b31";
 }

 const showwinner=(userwin,userchoice,compchoice)=>{
    if(userwin){
        userscore++;
        userscorepara.innerText=userscore;
        console.log("you win");
        msg.innerText=`you win! your, ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }else{
        computerscore++;
        computerscorepara.innerText=computerscore;
        console.log("you lose");
        msg.innerText=`you lose, ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor="red";
    }
}

const playgame=(userchoice)=>{
    console.log("user choice =",userchoice);
    //generate comp choice
    const compchoice=gencompchoice();
    console.log("comp choice =",compchoice);
   if(userchoice===compchoice){
    drawgame();
   }else{
    let userwin=true;
    if(userchoice=="rock"){
        //scissors,paper
        userwin=compchoice==="paper"?false:true;
    }
    else if(userchoice=="paper"){
        //rock,scissor
        userwin=compchoice==="scissors"?false:true;
   }
   else{
    //rock,paper
    userwin=compchoice==="rock"?false:true;
   }
   showwinner(userwin,userchoice,compchoice);
}
};
choices.forEach(choice=>{
    choice.addEventListener('click',()=>{
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);
    })
})