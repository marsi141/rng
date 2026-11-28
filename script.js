const myMin=document.getElementById("min");
const myMax=document.getElementById("max");
const button=document.getElementById("button");
const myH3=document.getElementById("myH3");
let min,max;

let rn;
button.onclick=function(){
 min=document.getElementById("min").value;
min=Number(min);
    max=document.getElementById("max").value;
   max=Number(max);
   rn=Math.floor(Math.random()*(max-min+1))+min;
  
    myH3.textContent=rn;    
}

