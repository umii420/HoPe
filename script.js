
/* =================================
   HOPE APP - JAVASCRIPT
   Version 1.0
================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Login Elements
    const loginForm = document.querySelector("#loginForm");
    const emailInput = document.querySelector("#email");
    const passwordInput = document.querySelector("#password");

    // Password Show / Hide
    const togglePassword = document.querySelector("#togglePassword");

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener("click", () => {
            passwordInput.type =
                passwordInput.type === "password"
                    ? "text"
                    : "password";
        });
    }

    // Login Form
    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const email = emailInput?.value.trim();
            const password = passwordInput?.value;

            if (!email || !password) {
                alert("Please enter your email and password.");
                return;
            }

            if (password.length < 6) {
                alert("Password must be at least 6 characters.");
                return;
            }

            alert("Your form is ready. Connect Firebase Authentication to sign in.");

        });
    }

    // Google Login Button
    const googleButton = document.querySelector("#googleLogin");

    if (googleButton) {
        googleButton.addEventListener("click", () => {
            alert("Google Login will be activated through Firebase.");
        });
    }

    // Sign Up Button
    const signupButton = document.querySelector("#signupButton");

    if (signupButton) {
        signupButton.addEventListener("click", () => {
            alert("HOPE account registration is coming soon.");
        });
    }

    console.log("HOPE JavaScript Successfully Loaded!");
});
