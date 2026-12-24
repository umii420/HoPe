// ===================================
// HOPE APP — HOME JAVASCRIPT
// ===================================

document.addEventListener("DOMContentLoaded", () => {

    // SEARCH
    const searchInput = document.querySelector(
        '.search-section input'
    );

    const postCards = document.querySelectorAll('.post-card');

    if (searchInput) {
        searchInput.addEventListener("input", () => {
            const searchText = searchInput.value.toLowerCase();

            postCards.forEach(post => {
                post.style.display = post.innerText
                    .toLowerCase()
                    .includes(searchText) ? "block" : "none";
            });
        });
    }

    // LIKE BUTTONS
    document.querySelectorAll(".post-actions button").forEach(button => {

        if (button.innerText.includes("Like")) {

            button.addEventListener("click", () => {

                const liked = button.dataset.liked === "true";

                button.dataset.liked = String(!liked);

                button.innerText = liked ? "♡ Like" : "♥ Liked";

                button.style.color = liked
                    ? "#68758b"
                    : "#2878e8";
            });
        }
    });

    // CREATE POST BUTTON
    const createPostButton = document.querySelector(
        ".create-post button"
    );

    if (createPostButton) {
        createPostButton.addEventListener("click", () => {
            alert("HOPE Create Post feature coming soon!");
        });
    }

    // NAVIGATION ACTIVE STATE
    document.querySelectorAll(".nav-item").forEach(item => {

        item.addEventListener("click", () => {

            document.querySelectorAll(".nav-item")
                .forEach(nav => nav.classList.remove("active"));

            item.classList.add("active");
        });
    });

    console.log("HOPE Home System Loaded Successfully!");

});
