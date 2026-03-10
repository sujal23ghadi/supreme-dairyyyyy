function showMessage(){
alert("Welcome to Supreme Dairy!");
}

function validateForm(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;

if(name=="" || email==""){
alert("Please fill all fields");
return false;
}

alert("Message Sent Successfully!");

return true;

}