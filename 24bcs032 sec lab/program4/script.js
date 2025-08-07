function validateForm() {
const name = document.getElementById("name").value; 
const email = document.getElementById("email").value;
const password = document.getElementById("password").value; 
const phone = document.getElementById("phone").value;
const nameError = validateName(name); 
const emailError = validateEmail(email);
const passwordError = validatePassword(password); 
const phoneError = validatePhone(phone);
if (nameError === "Name is valid" && emailError === "Email is valid" && passwordError
=== "Password is valid" && phoneError === "Phone number is valid") { 
return true; // Allow form submission
}
// Display error messages
document.getElementById("nameError").innerText = nameError === "Name is valid" ? "" :
nameError;
document.getElementById("emailError").innerText = emailError === "Email is valid" ? "" :
emailError;
document.getElementById("passwordError").innerText = passwordError === "Password is valid" ? "" : passwordError;
document.getElementById("phoneError").innerText = phoneError === "Phone number isvalid" ? "" : phoneError;
return false; // Prevent form submission
}