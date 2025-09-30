// Getting all the compnents
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const signUpButton = document.querySelector("#signUpButton");
const errorWarning = document.querySelector("#errorWarning");

// Setting the validations
let emailCount = 0;
let passwordCount = 0;

if (!localStorage.getItem('email')) { // Only runs below code if there is no email found in localStorage
    signUpButton.addEventListener("click", () => {
        for (let i = 0; i < email.value.length; i++) {
            if (email.value[i] === '@') {
                emailCount++;  // Incrementing the emailCount
            }

            else if (email.value[i] === '.') {
                emailCount++;
            }
        }

        for (let i = 0; i < password.value.length; i++) {
            if (Number(password.value[i])) {
                passwordCount++; // Incrementing the passwordCount
            }
        }

        if (emailCount >= 2 && passwordCount > 0) { // Checking if the email and password are valid
            localStorage.setItem('email', email.value); // Sets email
            localStorage.setItem('password', password.value); // Sets password
            window.location.href = "info.html"; // Redirecting user
        }

        else {
            errorWarning.style.display = 'inline'; // Displays the error message if email or password are invlalid
        }
    })
}

else {
    window.location.href = 'info.html' // Sends the user to info page if they already have an account
}