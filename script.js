function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    
    if(email ==="admin@gmail.com" && password === "1234"){
        alert("Login Successful");
    } else {
        alert("Invalid Email or Password");
    }
}
function showPassword(){

    let password = document.getElementById("password");
    
    if(password.type === "password"){
        password.type = "text";
    } else {
        password.type = "password";
    }
}