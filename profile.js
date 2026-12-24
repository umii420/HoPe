/* =====================================
   HOPE PROFILE SYSTEM
   ADVANCED VERSION 2.0
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    // =================================
    // PROFILE DATA
    // =================================

    const defaultProfile = {
        name: "Your Name",
        username: "yourusername",
        bio: "Welcome to HOPE 🌍 Connecting people, sharing ideas and creating opportunities.",
        location: "Add your location",
        profession: "Add your profession",
        education: "Add your education",
        skills: ["Creativity", "Communication", "Learning"],
        website: "",
        instagram: "",
        linkedin: "",
        photo: "",
        cover: ""
    };

    let profile = {
        ...defaultProfile,
        ...JSON.parse(localStorage.getItem("hope_profile") || "{}")
    };

    function saveProfile() {
        localStorage.setItem("hope_profile", JSON.stringify(profile));
        renderProfile();
    }

    // =================================
    // RENDER PROFILE
    // =================================

    function renderProfile() {

        $("userName").textContent = profile.name;
        $("userHandle").textContent = "@" + profile.username;
        $("userBio").textContent = profile.bio;

        $("userLocation").textContent = profile.location;
        $("profession").textContent = profile.profession;
        $("education").textContent = profile.education;
        $("aboutLocation").textContent = profile.location;

        if (profile.photo) {
            $("profileImage").src = profile.photo;
        }

        if (profile.cover) {
            $("coverPhoto").style.backgroundImage =
                `url("${profile.cover}")`;
        }

        // Skills
        $("skillsList").innerHTML = "";

        profile.skills.forEach(skill => {
            const span = document.createElement("span");
            span.textContent = skill;
            $("skillsList").appendChild(span);
        });

        // Social Links
        updateSocialLink("websiteLink", profile.website);
        updateSocialLink("instagramLink", profile.instagram);
        updateSocialLink("linkedinLink", profile.linkedin);
    }

    function updateSocialLink(id, url) {
        const link = $(id);

        if (url) {
            link.href = safeURL(url) || "#";
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        } else {
            link.href = "#";
            link.removeAttribute("target");
        }
    }

    function safeURL(value) {
        try {
            const url = new URL(value);
            if (["http:", "https:"].includes(url.protocol)) {
                return url.href;
            }
        } catch (error) {}
        return "";
    }

    renderProfile();


    // =================================
    // IMAGE UPLOAD
    // =================================

    function uploadImage(inputId, callback) {

        const input = $(inputId);

        input.addEventListener("change", () => {

            const file = input.files[0];

            if (!file) return;

            if (!file.type.startsWith("image/")) {
                alert("Please select a valid image.");
                input.value = "";
                return;
            }

            if (file.size > 3 * 1024 * 1024) {
                alert("Image size must be under 3MB.");
                input.value = "";
                return;
            }

            const reader = new FileReader();

            reader.onload = event => {
                callback(event.target.result);
                saveProfile();
            };

            reader.readAsDataURL(file);
        });
    }

    $("changePhoto").addEventListener("click", () => {
        $("photoInput").click();
    });

    uploadImage("photoInput", image => {
        profile.photo = image;
    });


    // Cover Photo
    $("changeCover").addEventListener("click", () => {
        $("coverInput").click();
    });

    uploadImage("coverInput", image => {
        profile.cover = image;
    });


    // =================================
    // EDIT PROFILE
    // =================================

    $("editProfile").addEventListener("click", () => {

        const name = prompt("Enter your full name:", profile.name);
        if (name === null) return;

        const username = prompt("Enter username:", profile.username);
        if (username === null) return;

        const bio = prompt("Write your bio:", profile.bio);
        if (bio === null) return;

        const location = prompt("Enter your city:", profile.location);
        if (location === null) return;

        if (!name.trim() || !username.trim()) {
            alert("Name and username are required.");
            return;
        }

        profile.name = name.trim();
        profile.username = username.trim().replace(/^@+/, "");
        profile.bio = bio.trim();
        profile.location = location.trim();

        saveProfile();

        alert("Your profile has been updated!");
    });


    // =================================
    // EDIT ABOUT
    // =================================

    $("editAbout").addEventListener("click", () => {

        const profession = prompt(
            "Your profession:",
            profile.profession
        );

        if (profession === null) return;

        const education = prompt(
            "Your education:",
            profile.education
        );

        if (education === null) return;

        profile.profession = profession.trim();
        profile.education = education.trim();

        saveProfile();

        alert("About information updated!");
    });


    // =================================
    // SKILLS MANAGEMENT
    // =================================

    $("editSkills").addEventListener("click", () => {

        const skill = prompt("Enter a new skill:");

        if (!skill || !skill.trim()) return;

        if (profile.skills.length >= 15) {
            alert("Maximum 15 skills allowed.");
            return;
        }

        if (profile.skills.some(
            s => s.toLowerCase() === skill.trim().toLowerCase()
        )) {
            alert("This skill already exists.");
            return;
        }

        profile.skills.push(skill.trim());

        saveProfile();

        alert("Skill added successfully!");
    });

    // Long press / click a skill to remove it
    $("skillsList").addEventListener("click", event => {

        if (event.target.tagName !== "SPAN") return;

        const skill = event.target.textContent;

        if (confirm(`Remove ${skill} from your skills?`)) {

            profile.skills = profile.skills.filter(
                s => s !== skill
            );

            saveProfile();
        }
    });


    // =================================
    // SOCIAL LINKS
    // =================================

    $("editLinks").addEventListener("click", () => {

        const website = prompt(
            "Website URL (leave blank to remove):",
            profile.website
        );

        if (website === null) return;

        const instagram = prompt(
            "Instagram profile URL:",
            profile.instagram
        );

        if (instagram === null) return;

        const linkedin = prompt(
            "LinkedIn profile URL:",
            profile.linkedin
        );

        if (linkedin === null) return;

        const values = [website, instagram, linkedin];

        if (values.some(value => value.trim() && !safeURL(value.trim()))) {
            alert("Please enter valid HTTP or HTTPS links.");
            return;
        }

        profile.website = website.trim();
        profile.instagram = instagram.trim();
        profile.linkedin = linkedin.trim();

        saveProfile();

        alert("Social links updated!");
    });


    // =================================
    // SHARE PROFILE
    // =================================

    $("shareProfile").addEventListener("click", async () => {

        const url = new URL("profile.html", window.location.href);
        url.searchParams.set("user", profile.username);

        const shareData = {
            title: profile.name + " | HOPE",
            text: "Connect with me on HOPE 🌍",
            url: url.href
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(url.href);
                alert("Profile link copied!");
            } else {
                prompt("Copy your profile link:", url.href);
            }
        } catch (error) {
            if (error.name !== "AbortError") {
                alert("Unable to share profile.");
            }
        }
    });


    // =================================
    // QR CODE
    // =================================

    $("generateQR").addEventListener("click", () => {

        const container = $("qrContainer");

        container.innerHTML = "";

        const url = new URL("profile.html", window.location.href);
        url.searchParams.set("user", profile.username);

        if (typeof QRCode === "undefined") {
            alert("QR library is not loaded.");
            return;
        }

        new QRCode(container, {
            text: url.href,
            width: 180,
            height: 180,
            colorDark: "#202124",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
    });


    // =================================
    // MEDIA TABS
    // =================================

    document.querySelectorAll(".media-tab").forEach(tab => {

        tab.addEventListener("click", () => {

            document.querySelectorAll(".media-tab")
                .forEach(item => item.classList.remove("active"));

            tab.classList.add("active");

            const selectedTab = tab.dataset.tab;

            const gallery = $("mediaGallery");

            gallery.innerHTML = "";

            const empty = document.createElement("div");
            empty.className = "empty-media";

            const icon = document.createElement("i");
            icon.className = selectedTab === "videos"
                ? "fa-solid fa-video"
                : "fa-solid fa-images";

            const message = document.createElement("p");
            message.textContent =
                `Your ${selectedTab} will appear here.`;

            empty.append(icon, message);
            gallery.appendChild(empty);
        });
    });


    // =================================
    // JOB CENTER
    // =================================

    $("myJobs").addEventListener("click", () => {
        location.href = "jobs.html";
    });

    $("jobApplications").addEventListener("click", () => {
        location.href = "applications.html";
    });

    $("savedJobs").addEventListener("click", () => {
        location.href = "saved-jobs.html";
    });


    // =================================
    // OTHER MENU BUTTONS
    // =================================

    $("settingsBtn").addEventListener("click", () => {
        location.href = "settings.html";
    });

    $("accountSettings").addEventListener("click", () => {
        location.href = "settings.html";
    });

    $("privacySettings").addEventListener("click", () => {
        location.href = "privacy.html";
    });

    $("helpCenter").addEventListener("click", () => {
        alert("HOPE Help & Support is coming soon!");
    });

    $("savedPosts").addEventListener("click", () => {
        alert("Saved posts feature coming soon!");
    });

    $("myPosts").addEventListener("click", () => {
        alert("Your posts will appear here.");
    });

    $("myActivity").addEventListener("click", () => {
        alert("Your activity will appear here.");
    });

    $("viewMedia").addEventListener("click", () => {
        alert("Your complete media gallery is coming soon!");
    });

    $("moreBtn").addEventListener("click", () => {
        alert("More profile options coming soon!");
    });


    // =================================
    // LOGOUT
    // =================================

    $("logoutBtn").addEventListener("click", () => {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            // Firebase logout will be connected later.
            location.href = "index.html";
        }
    });


    console.log("HOPE Advanced Profile v2.0 Loaded!");

});
