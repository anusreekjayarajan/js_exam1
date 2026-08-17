

let n = 5;


for (let i = 1; i <= n; i++) {

    let rowContent = " ";

    
    for (let j = 1; j <= n - i; j++) {
        rowContent = rowContent + " ";
    }

    
    for (let j = 1; j <= i * 2 - 1; j++) {
        rowContent = rowContent + "*";
    }

    console.log(rowContent);
}


for (let i = n - 1; i >= 1; i--) {

    let rowContent = " ";

    
    for (let j = 1; j <= n - i; j++) {
        rowContent = rowContent + " ";
    }

    
    for (let j = 1; j <= i * 2 - 1; j++) {
        rowContent = rowContent + "*";
    }

    console.log(rowContent);
}