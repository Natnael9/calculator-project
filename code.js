let number1 = 0;
let number2 = 0;
let opreator = "";
let result = 0;
let cleared = false;
let count = 0;
function clr(){
document.getElementById("display").value = "";
document.getElementById("expression").innerHTML = "";
  number1 = 0;
  number2 = 0;
  opreator = "";
  result = 0;
  cleared = false;
}

function appendNumber(number){
   
if (cleared){
    document.getElementById("expression").innerHTML = "";
    cleared = false;}
    
     document.getElementById("display").value += number;
    document.getElementById("expression").innerHTML += number;
    

}



function operate(Op){
    number1 = parseFloat(document.getElementById("display").value);
    opreator = Op; 
    document.getElementById("display").value = "";
    document.getElementById("expression").innerHTML += Op;
    
}

function equals(){
     cleared = true;
    number2 = parseFloat(document.getElementById("display").value);
    if (opreator == ""){result = number1}
    if(opreator == "/"){ result = number1/number2}
    else if(opreator == "*"){ result = number1 * number2}
    else if(opreator == "+"){ result = number1 + number2}
    else if (opreator == "-"){ result = number1 - number2}
    document.getElementById("expression").innerHTML +=  "=" + result ;
    document.getElementById("display").value = document.getElementById("expression").innerHTML;

}
document.addEventListener("keydown",(e)=>{
    const k = e.key;
    if(!isNaN(k) || k === "."){appendNumber(k)}
    else if (["+", "-","*", "/"].includes(k)){ operate(k)}
    else if (k === "Enter") equals()
    else if (k === "Backspace") backspace();
    else if (k === "Escape") clr();
})