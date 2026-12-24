/* ============================
   HOPE PROFILE JAVASCRIPT
============================ */

// Profile Elements
const profileImage = document.getElementById("profileImage");
const photoInput = document.getElementById("photoInput");
const changePhoto = document.getElementById("changePhoto");

const userName = document.getElementById("userName");
const userHandle = document.getElementById("userHandle");
const userBio = document.getElementById("userBio");

const editProfile = document.getElementById("editProfile");

// Load Saved Profile
function loadProfile() {

    const savedName = localStorage.getItem("hope_user_name");
    const savedUsername = localStorage.getItem("hope_username");
    const savedBio = localStorage.getItem("hope_user_bio");
    const savedPhoto = localStorage.getItem("hope_profile_photo");

    if (savedName) userName.textContent = savedName;

    if (savedUsername) {
        userHandle.textContent = "@" + savedUsername;
    }

    if (savedBio) userBio.textContent = savedBio;

    if (savedPhoto) profileImage.src = savedPhoto;
}

loadProfile();


// Change Profile Picture
changePhoto.addEventListener("click", () => {
    photoInput.click();
});

photoInput.addEventListener("change", () => {

    const file = photoInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Image must be smaller than 5MB.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        profileImage.src = event.target.result;

        localStorage.setItem(
            "hope_profile_photo",
            event.target.result
        );

    };

    reader.readAsDataURL(file);

});


// Edit Profile
editProfile.addEventListener("click", () => {

    const newName = prompt(
        "Enter your name:",
        userName.textContent
    );

    if (newName === null || !newName.trim()) return;

    const newUsername = prompt(
        "Enter your username:",
        userHandle.textContent.replace("@", "")
    );

    if (newUsername === null || !newUsername.trim()) return;

    const newBio = prompt(
        "Write your bio:",
        userBio.textContent
    );

    if (newBio === null) return;

    userName.textContent = newName.trim();

    userHandle.textContent =
        "@" + newUsername.trim().replace(/^@+/, "");

    userBio.textContent = newBio.trim();

    localStorage.setItem("hope_user_name", newName.trim());

    localStorage.setItem(
        "hope_username",
        newUsername.trim().replace(/^@+/, "")
    );

    localStorage.setItem("hope_user_bio", newBio.trim());

    alert("Profile updated successfully!");

});


// Header Buttons
document.getElementById("settingsBtn")
.addEventListener("click", () => {
    window.location.href = "settings.html";
});

document.getElementById("moreBtn")
.addEventListener("click", () => {
    alert("More profile options coming soon!");
});


// Profile Menu
document.getElementById("myPosts")
.addEventListener("click", () => {
    alert("Your posts will appear here.");
});

document.getElementById("savedPosts")
.addEventListener("click", () => {
    alert("Your saved posts will appear here.");
});

document.getElementById("myActivity")
.addEventListener("click", () => {
    alert("Your activity will appear here.");
});

document.getElementById("accountSettings")
.addEventListener("click", () => {
    window.location.href = "settings.html";
});

document.getElementById("helpCenter")
.addEventListener("click", () => {
    alert("HOPE Help & Support coming soon.");
});


// Logout
document.getElementById("logoutBtn")
.addEventListener("click", () => {

    const confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {
        window.location.href = "index.html";
    }

});

console.log("HOPE Profile System Loaded Successfully!");
