function login() {
    let username = prompt("enter your username");
    let password = prompt("enter your password");

    if (username === "admin" && password === "1234") {
        return "you logged in successfully";
    } else {
        return "Invalid username or password";
    }
}
alert(login());