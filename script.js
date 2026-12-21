
// =================================
// STEP 1: GET HTML ELEMENTS
// =================================

const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");

const passwordInput = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const forgotPassword = document.getElementById("forgotPassword");

const googleLogin = document.getElementById("googleLogin");

const signUp = document.getElementById("signUp");


// =================================
// STEP 2: SHOW / HIDE PASSWORD
// =================================

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.setAttribute(
            "aria-label",
            "Hide password"
        );

    } else {

        passwordInput.type = "password";

        togglePassword.setAttribute(
            "aria-label",
            "Show password"
        );

    }

});


// =================================
// STEP 3: LOGIN FORM
// =================================

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    const password = passwordInput.value.trim();

    if (email === "" || password === "") {

        alert("Please enter your Email and Password.");

        return;

    }

    alert("Login form submitted successfully!");

});


// =================================
// STEP 4: FORGOT PASSWORD
// =================================

forgotPassword.addEventListener("click", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {

        alert("Please enter your Email Address first.");

    } else {

        alert("Password reset feature will be connected soon.");

    }

});


// =================================
// STEP 5: GOOGLE LOGIN
// =================================

googleLogin.addEventListener("click", function () {

    alert("Google Login will be connected soon.");

});


// =================================
// STEP 6: SIGN UP
// =================================

signUp.addEventListener("click", function (event) {

    event.preventDefault();

    alert("Sign Up page will be connected soon.");

});
