document.addEventListener("DOMContentLoaded", function () {
    const display = document.getElementById("calc-display");
    const buttons= document.getElementsByClassName('btn');
    let currentValue="";//used to display the final value of display

function Result()//just takes the all value from display and evaluates it
{
    const convertedValue=currentValue.replace("÷","/").replace("×","*").replace("%","*0.01")
    const Result=eval(convertedValue);//never to use this eval func cuz it runs js for evaluation
    currentValue=Result.toString();//gets the new evaluated string
    display.value=currentValue;//displaying the output result
}

    //adding click event listner to every button at once
     for(let i=0;i<buttons.length;i++)//works to traverse every button 
     {
        let button=buttons[i];//initialzing each buttons to button
        button.addEventListener("click",function(){//function to display the value

         const value=button.innerText;//stores the symbol or num to value

         if(value=="AC"){//logic to clear the display

           currentValue=" ";
           display.value=currentValue;

         }else if(value=="="){
           Result();//calls the result function only when we click on "="
         }else{

          currentValue+=value;//adds the clicked button to display
          display.value=currentValue;//displays the final output

         }

        });
     }
});