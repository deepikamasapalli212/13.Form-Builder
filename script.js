const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

e.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const phone = document.getElementById("phone").value.trim();
const password = document.getElementById("password").value;
const confirmPassword = document.getElementById("confirmPassword").value;
const gender = document.getElementById("gender").value;

if(password !== confirmPassword){
message.style.color = "red";
message.textContent = "Passwords do not match!";
return;
}

if(phone.length !== 10 || isNaN(phone)){
message.style.color = "red";
message.textContent = "Enter valid 10-digit phone number!";
return;
}

message.style.color = "green";
message.textContent = "Registration Successful!";
form.reset();

});
