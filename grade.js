let prompt = require("prompt-sync")({ sigint: true })

let score = prompt("Input a score (1-100)")

if (score >= 90) {
    console.log("A");

}
else if (score >= 80 && score <= 89) {
    console.log("B");
    
}
else if(score >= 70 && score <= 79)
{
    console.log("C");
    
}
else if(score>=60 && score<=69)
{
    console.log("D");
    
}
else if (score<60) {
    console.log("F");
    
}
