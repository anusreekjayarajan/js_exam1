let prompt = require("prompt-sync")({ sigint: true })

let num=prompt("Ente a number")

let a=0   

let b=1

for(i=1;i<=num;i++)
{
    console.log(a);              
                                
                                
    c=a+b                       
    a=b
    b=c
    
}