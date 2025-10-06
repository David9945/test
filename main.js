// Getting all the components
const navBar = document.querySelector("#navBar");
const mainContent = document.querySelector("#mainContent");
const buttonsContainer = document.querySelector("#buttonsContainer") 

const navAccount = document.querySelector("#navAccount");
const waterFilled = document.querySelector("#waterFilled");

const bottleBody = document.querySelector("#bottleBody")

const btn100 = document.querySelector("#btn100");
const btn250 = document.querySelector("#btn250");
const btn400 = document.querySelector("#btn400");
const btn500 = document.querySelector("#btn500");

// All pop up components
const containerPopUp = document.querySelector("#containerPopUp");
const accountContainer = document.querySelector("#accountContainer");

// For the water bottle
const volumeCompleteContainer = document.querySelector("#volumeCompleteContainer");
const volumeComplete = document.querySelector("#volumeComplete");
const totalVolumeNeeded = document.querySelector("#totalVolumeNeeded");

let userInfo = JSON.parse(localStorage.getItem('infoObj')) // Getting the user info

let userInfoName = userInfo.name; // Extracting the user's name from the user's info
navAccount.innerHTML = userInfoName[0]; // Adding the first letter of the user's name to their profile picture

const email = localStorage.getItem('email');
const password = localStorage.getItem('password');
const name = userInfo.name;
const age = userInfo.age;
const weight = userInfo.weight;
const gender = userInfo.gender;

let dailyIntake = localStorage.getItem('dailyIntake');
let updatedRise = Number(localStorage.getItem('updatedRise')) || 0;
let waterDrank = Number(localStorage.getItem('waterDrank')) || 0;

// Getting dark and light buttons
const navDark = document.querySelector("#navDark")
const navLight = document.querySelector("#navLight")

// For the accountContainer
const emailDisplay = document.querySelector(".emailDisplay");
const passwordDisplay = document.querySelector(".passwordDisplay");
const nameDisplay = document.querySelector(".nameDisplay");
const ageDisplay = document.querySelector(".ageDisplay")
const weightDisplay = document.querySelector(".weightDisplay");
const genderDisplay = document.querySelector(".genderDisplay")
const waterDisplay = document.querySelector(".waterDisplay")

// Pop up components
const accountCloseBtn = document.querySelector("#accountCloseBtn");

// Editing age and weights
const editWeight = document.querySelector("#editWeight");
const editAge = document.querySelector("#editAge");
const editAgeInput = document.querySelector("#editAgeInput");
const editWeightInput = document.querySelector("#editWeightInput");
const editWeightButton = document.querySelector("#editWeightButton");
const editAgeButton = document.querySelector("#editAgeButton");

// Editing goal
const editWater = document.querySelector("#editWater")
const editWaterInput = document.querySelector("#editWaterInput")
const editWaterButton = document.querySelector("#editWaterButton")

const accountInfoContainer = document.querySelector("#accountInfoContainer")
const preferencesInfoContainer = document.querySelector("#preferencesInfoContainer")
const accountInfoDisplayBtn = document.querySelector("#accountInfoDisplayBtn");
const preferencesDisplayBtn = document.querySelector("#preferencesDisplayBtn");

function calculateWaterRiseEachClick(ml) {
    volumeComplete.innerHTML = `${waterDrank}ml` // Displaying the total water drank

    if (updatedRise < bottleBody.offsetHeight) {
        let divisible = dailyIntake / ml; // Calculating divisble with the dailyIntake and the amount of water to be added
        let everyRise = bottleBody.offsetHeight / divisible; // Getting height of the bottle body
        updatedRise += everyRise; // increase the updatedRise every click
        waterFilled.style.height = `${updatedRise - 12}px`
        localStorage.setItem('updatedRise', updatedRise);

        if (updatedRise >= bottleBody.offsetHeight) {
            waterFilled.style.height = '100%';
            waterFilled.style.transition = '0.2s';
        }
    }

    else {
        waterFilled.style.height = '100%'
    }
}

// updaing the waterFilled for when the user refreshes
waterFilled.style.height = `${localStorage.getItem('updatedRise') - 12}px`

if (updatedRise >= bottleBody.offsetHeight) {
    waterFilled.style.height = '100%';
    waterFilled.style.transition = '1s';
}

volumeComplete.innerHTML = `${waterDrank}ml`

btn100.addEventListener("click", () => {
    waterDrank += 100 // Adding the amount of water drank to the variable
    localStorage.setItem('waterDrank', waterDrank)
    calculateWaterRiseEachClick(100);
})

btn250.addEventListener("click", () => {
    waterDrank += 250 // Adding the amount of water drank to the variable
    localStorage.setItem('waterDrank', waterDrank)
    calculateWaterRiseEachClick(250);
})

btn400.addEventListener("click", () => {
    waterDrank += 400 // Adding the amount of water drank to the variable
    localStorage.setItem('waterDrank', waterDrank)
    calculateWaterRiseEachClick(400);
})

btn500.addEventListener("click", () => {
    waterDrank += 500 // Adding the amount of water drank to the variable
    localStorage.setItem('waterDrank', waterDrank)
    calculateWaterRiseEachClick(500);
})

// Displaying the volume completed by the user
totalVolumeNeeded.innerHTML = `${parseInt(localStorage.getItem('dailyIntake'))}ml`

navAccount.addEventListener("click", () => {
    // Blurring the background
    mainContent.style.filter = 'blur(10px)'
    buttonsContainer.style.filter = 'blur(10px)'
    navBar.style.filter = 'blur(10px)'
    accountContainer.style.opacity = '1' // Showing the accountContainer with opacity
    accountContainer.style.zIndex = '1' // Moving the accountContainer to the front

    // Checking if the background of body is not darkmode
    if (document.body.className !== 'darkmode') {
        document.body.style.backgroundColor = '#E3E3E3' // Darkening the background
    }
})

accountCloseBtn.addEventListener("click", () => {
    // Unblurring the background
    mainContent.style.filter = 'blur(0)'
    buttonsContainer.style.filter = 'blur(0)'
    navBar.style.filter = 'blur(0)'

    accountContainer.style.opacity = '0'; // Hiding the accountContainer with opacity
    accountContainer.style.zIndex = '0'; // Moving the accountContainer backwards for dev tools
    volumeCompleteContainer.style.zIndex = '1'; // Moving the volumeCompleteContainer forwards

    // Checking if the background of body is not darkmode

    if (document.body.className !== 'darkmode') {
        document.body.style.backgroundColor = '#fff' // Resetting the background color
    }
})

// For the accountContainer
emailDisplay.innerHTML = email;
passwordDisplay.innerHTML = password;
nameDisplay.innerHTML = name;
ageDisplay.innerHTML = age;
weightDisplay.innerHTML = weight + ' kg';
genderDisplay.innerHTML = gender;

function updateDailyIntake(weightOrInput) {
    dailyIntake = userInfo.weight * 35;

    if (weightOrInput.value !== '') {
        if (userInfo.age < 30) {
            dailyIntake *= 1
        }

        else if (userInfo.age >= 30 && userInfo.age <= 55) { // 30-55
            dailyIntake *= 0.95
        }

        else { // >55
            dailyIntake *= 0.9;
        }

        if (userInfo.gender === "Male") {
            dailyIntake *= 1;
        }

        else if (userInfo.gender === "Female"){ // If gender is female
            dailyIntake *= 0.9
        }

        else {
            dailyIntake *= 0.95
        }

        dailyIntake += 240 // Adjusting intake for a bit of exercise
    }

    localStorage.setItem('dailyIntake', dailyIntake)
}

// When clicking on the edit button for age
editAge.addEventListener("click", () => {
    ageDisplay.style.display = 'none';
    editAgeInput.style.display = 'inline';
    editAgeButton.style.display = 'inline';
    editAge.style.display = 'none'
})

editAgeButton.addEventListener("click", () => {
    // Saving the new value of age to localStorage
    userInfo.age = editAgeInput.value;
    localStorage.setItem('infoObj', JSON.stringify(userInfo))
    updateDailyIntake(editAgeInput); // Calculating new dailyIntake
    totalVolumeNeeded.innerHTML = `${Math.floor(dailyIntake)}ml`
    editAgeButton.style.display = 'none';
    editAgeInput.style.display = 'none';
    editAge.style.display = 'inline';
    ageDisplay.style.display = 'inline'
    ageDisplay.innerHTML = userInfo.age
})

editWeight.addEventListener("click", () => {
    weightDisplay.style.display = 'none';
    editWeight.style.display = 'none';
    editWeightButton.style.display = 'inline'
    editWeightInput.style.display = 'inline';
})

editWeightButton.addEventListener("click", () => {
    // Saving the new value of weight to localStorage
    userInfo.weight = editWeightInput.value;
    localStorage.setItem('infoObj', JSON.stringify(userInfo));
    updateDailyIntake(editWeightInput); // Calculating new dailyIntake
    totalVolumeNeeded.innerHTML = `${Math.floor(dailyIntake)}ml`
    editWeightButton.style.display = 'none';
    editWeightInput.style.display = 'none';
    editWeight.style.display = 'inline';
    weightDisplay.style.display = 'inline';
    weightDisplay.innerHTML = userInfo.weight + ' kg'
})

preferencesDisplayBtn.addEventListener("click", () => {
    preferencesInfoContainer.style.display = 'inline'
    accountInfoContainer.style.display = 'none'
    accountInfoDisplayBtn.classList.add("accountInactive");
    preferencesDisplayBtn.classList.add("preferencesActive");
})

accountInfoDisplayBtn.addEventListener("click", () => {
    accountInfoContainer.style.display = 'inline'
    preferencesInfoContainer.style.display = 'none'
    accountInfoDisplayBtn.classList.remove("accountInactive");
    preferencesDisplayBtn.classList.remove("preferencesActive");
})

// For the preferencesInfoContainer
waterDisplay.innerHTML = localStorage.getItem('dailyIntake') + 'ml'

editWater.addEventListener("click", () => {
    waterDisplay.style.display = 'none';
    editWater.style.display = 'none';
    editWaterInput.style.display = 'inline';
    editWaterButton.style.display = 'inline';
})

editWaterButton.addEventListener("click", () => {
    if (editWaterInput.value.trim() !== '') {
        dailyIntake = editWaterInput.value

        localStorage.setItem('dailyIntake', dailyIntake); // Saving new value to localStorage
        
        waterDisplay.innerHTML = localStorage.getItem('dailyIntake') + 'ml' // Changing to new value
        totalVolumeNeeded.innerHTML = localStorage.getItem('dailyIntake') + 'ml'

        waterDisplay.style.display = 'inline';
        editWater.style.display = 'inline';

        editWaterInput.style.display = 'none';
        editWaterButton.style.display = 'none';
    }
})

// Making the theme toggle work
navDark.addEventListener("click", () => {
    document.body.classList.toggle("darkmode");
    navDark.style.display = 'none';
    navLight.style.display = 'inline';
    localStorage.setItem('theme', 'dark');

    document.body.classList.add('darkmode')
    document.body.classList.remove('lightmode')
    document.body.style.transition = '1s';
})

navLight.addEventListener("click", () => {
    document.body.classList.toggle("darkmode");
    navDark.style.display = 'inline';
    navLight.style.display = 'none';
    localStorage.setItem('theme', 'light');

    document.body.classList.add('lightmode')
    document.body.classList.remove('darkmode')
    document.body.style.transition = '1s';
})

// Checking what the theme is when the user refreshes
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('darkmode')
    document.body.classList.remove('lightmode')
    document.body.style.transition = '0s';
    navDark.style.display = 'none';
    navLight.style.display = 'inline';
}

else {
    document.body.classList.add('lightmode');
    document.body.classList.remove('darkmode');
    document.body.style.transition = '0s';
}
