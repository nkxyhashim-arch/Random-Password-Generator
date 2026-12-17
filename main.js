
// Random Password Generator

function generatePassword() {

    var characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$!";

    var password = "";

    for (var i = 0; i < 10; i++) {

        var random = Math.floor(Math.random() * characters.length);

        password = password + characters[random];

    }

    console.log("Your Password: " + password);
}

generatePassword();
