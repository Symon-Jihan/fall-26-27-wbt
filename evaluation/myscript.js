function addTwoInput(a, b){
	return a + b;
}

let a = 5;
let b = 10;
function addition(){
	let res = addTwoInput(a, b);
	document.getElementById("res").innerHTML = res;
}
 
document.getElementById("btn").addEventListener("click", addition); 

if(res > 100){
	alert("Big Number");
}
console.log(res);
