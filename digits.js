let prompt = require("prompt-sync")({ sigint: true })

num=prompt("Enter a number")

let count=0

while(num!=0)                       
                                    
{   
    count=count+1                                 
    num=Math.floor(num/10)          
                      
                                    
}                                   
console.log(`no of digits=${count}`);
                                 
                                    
                                    
                                    