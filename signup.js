/* =================================
   HOPE - CREATE ACCOUNT
   JavaScript Version 1.0
================================= */

document.addEventListener("DOMContentLoaded", () => {

    const signupForm = document.getElementById("signupForm");

    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const googleSignup = document.getElementById("googleSignup");

    // Create Account
    signupForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = fullname.value.trim();
        const userEmail = email.value.trim();
        const userPassword = password.value;
        const confirm = confirmPassword.value;

        // Check empty fields
        if (!name || !userEmail || !userPassword || !confirm) {
            alert("Please complete all fields.");
            return;
        }

        // Check password length
        if (userPassword.length < 6) {
            alert("Password must contain at least 6 characters.");
            return;
        }

        // Confirm password
        if (userPassword !== confirm) {
            alert("Passwords do not match.");
            return;
        }

        // Firebase connection will be added later
        alert("Your information is valid! Firebase registration is coming next.");

    });

    // Google Signup
    googleSignup.addEventListener("click", () => {

        alert("Google Sign Up will be connected with Firebase soon.");

    });

    console.log("HOPE Signup JavaScript Loaded Successfully!");

});
