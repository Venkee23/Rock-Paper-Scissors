let userScore=0;
let compScore=0;

let choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

const userScores=document.querySelector("#user-msg");
const compScores=document.querySelector("#comp-msg");

const showWinner=(userWin,userChoice,compChoice)=>
{
    if(userWin)
    {
        userScore++;
        userScores.innerText=userScore;
         msg.innerText=`You won ! Your ${userChoice} beats ${compChoice}`;
         msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScores.innerText=compScore;
         msg.innerText=`You loose !${compChoice} beats ${userChoice}`;
          msg.style.backgroundColor="red";
    }
}
const genCompChoice=()=>
{
    const options=["rock","paper","scissors"];
    const randomIndex=Math.floor(Math.random()*3);
    return options[randomIndex];
}
const playGame=(userChoice)=>
{
    const compChoice=genCompChoice();
    if(userChoice===compChoice)
    {
      msg.innerText="Game was draw ! Play again.";
     msg.style.backgroundColor="purple";
    }
    else{
        let userWin=true;
        if(userChoice==="rock")
        {
            userWin=compChoice==="paper"?false:true;
        }
        else if(userChoice==="paper")
        {
             userWin=compChoice==="scissors"?false:true;
        }
        else{
             userWin=compChoice==="rock"?false:true;
        }
       showWinner(userWin,userChoice,compChoice);
    }
}

choices.forEach((choice)=>
{
   choice.addEventListener("click",()=>
    {
      const userChoice=choice.getAttribute("id");
      playGame(userChoice);
    });
    
});
