function order(item){

let token = Math.floor(Math.random()*1000);

document.getElementById("message").innerHTML =
"Order placed for " + item + " ✅ Token No: " + token;

}