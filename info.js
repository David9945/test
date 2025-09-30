// Getting all the compnents
const button = document.querySelector("#button");
const displayName = document.querySelector("#displayName");
const weight = document.querySelector("#weight");
const age = document.querySelector("#age");
const gender = document.querySelector("#gender");

const errorWarning = document.querySelector("#errorWarning");

// Redirecting user to index.html if their account already exists
if (localStorage.getItem('infoObj')) {
    window.location.href = 'index.html'
}

button.addEventListener("click", () => {
    // Checking if all components contain information
    if (!(displayName.value.trim() === "" || weight.value.trim() === "" || age.value.trim() === "" || gender.value === "Gender")) {
        const infoObj = // Saving info to an object
        {
            name: displayName.value,
            weight: weight.value,
            age: age.value,
            gender: gender.value
        }

        // Claculating daily water intake value
        let dailyIntake = weight.value * 35;

        if (age.value < 30) {
            dailyIntake *= 1
        }

        else if (age.value >= 30 && age.value <= 55) { // 30-55
            dailyIntake *= 0.95
        }

        else { // >55
            dailyIntake *= 0.9;
        }

        if (gender.value === "Male") {
            dailyIntake *= 1;
        }

        else if (gender.value === "Female"){ // If gender is female
            dailyIntake *= 0.9
        }

        else {
            dailyIntake *= 0.95
        }

        dailyIntake += 240 // Adjusting intake for a bit of exercise

        localStorage.setItem('dailyIntake', dailyIntake) // Storing the daily intake

        localStorage.setItem('infoObj', JSON.stringify(infoObj)) // Saving object to localStorage
    }

    else {
        errorWarning.style.display = 'inline'; // If components are blank, display an error
    }

    if (localStorage.getItem('infoObj')) {
    window.location.href = 'index.html' // Redirect the user to main page
}
})