let prompt=require("prompt-sync")({sigint:true})

let n=Number(prompt("Enter a number")); 

let arm=0;

let num1=n;

let num2=n;

count=0

while(num1!=0)
{
    count=count+1
    num1=Math.floor(num1/10)
}

while(n>0)
{
    digit=n%10
    arm=arm+(digit**count)
    n=Math.floor(n/10)

}
if(arm==num2)
{
    console.log("armstrong number");
    
}
else
{
    console.log("not an armstrong number");
    
}




