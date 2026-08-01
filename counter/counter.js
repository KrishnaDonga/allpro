let inc =document.getElementById("increase");
let dec=document.getElementById("decrease");
let res=document.getElementById("reseat");
 
const counter=document.getElementById("countnumber")




let count=0;
inc.onclick=function(){
    count++
    counter.textContent=count;
}
dec.onclick=function(){
    count--
    counter.textContent=count;
}
res.onclick=function(){
    count=0
    counter.textContent=count;
}

  
