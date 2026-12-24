// =====================================
// HOPE AI ASSISTANT — JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const input = document.querySelector(".input-box input");
    const sendButton = document.querySelector(".send-button");
    const chatMessages = document.querySelector(".chat-messages");
    const newChatButton = document.querySelector(".chat-heading span");
    const suggestions = document.querySelectorAll(".suggestion-card");

    // SEND MESSAGE
    function sendMessage() {

        const message = input.value.trim();

        if (!message) return;

        // USER MESSAGE
        const userMessage = document.createElement("div");
        userMessage.className = "user-message";

        const userText = document.createElement("p");
        userText.textContent = message;

        userMessage.appendChild(userText);
        chatMessages.appendChild(userMessage);

        input.value = "";

        chatMessages.scrollTop = chatMessages.scrollHeight;

        // DEMO AI RESPONSE
        setTimeout(() => {

            const aiMessage = document.createElement("div");
            aiMessage.className = "ai-message";

            const avatar = document.createElement("div");
            avatar.className = "message-avatar";
            avatar.textContent = "✦";

            const content = document.createElement("div");
            content.className = "message-content";

            const heading = document.createElement("strong");
            heading.textContent = "HOPE AI";

            const response = document.createElement("p");
            response.textContent =
                "Thanks for your message! HOPE AI is currently in demo mode. Our intelligent assistant will be connected soon.";

            content.appendChild(heading);
            content.appendChild(response);

            aiMessage.appendChild(avatar);
            aiMessage.appendChild(content);

            chatMessages.appendChild(aiMessage);

            chatMessages.scrollTop = chatMessages.scrollHeight;

        }, 600);
    }

    // BUTTON CLICK
    sendButton.addEventListener("click", sendMessage);

    // ENTER KEY
    input.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {
            sendMessage();
        }

    });

    // SUGGESTION CARDS
    suggestions.forEach(card => {

        card.addEventListener("click", () => {

            const title = card.querySelector("strong").textContent;

            const prompts = {
                "Find a Job": "Help me explore job opportunities.",
                "Learn Something": "Help me learn a new skill.",
                "Generate Ideas": "Help me generate creative ideas.",
                "World Knowledge": "Tell me something useful about the world."
            };

            input.value = prompts[title] || title;
            input.focus();

        });

    });

    // NEW CHAT
    newChatButton.addEventListener("click", () => {

        chatMessages.innerHTML = `
            <div class="ai-message">
                <div class="message-avatar">✦</div>

                <div class="message-content">
                    <strong>HOPE AI</strong>
                    <p>
                        Hello! Welcome to HOPE.
                        How can I help you today?
                    </p>
                </div>
            </div>
        `;

        input.value = "";

    });

    console.log("HOPE AI Assistant Loaded!");

});

// HOPE AI Three Dot Settings Menu

document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.getElementById("aiMenuBtn");
    const settingsMenu = document.getElementById("aiSettingsMenu");

    const newChatOption = document.getElementById("menuNewChat");
    const clearChatOption = document.getElementById("menuClearChat");
    const historyOption = document.getElementById("menuChatHistory");
    const helpOption = document.getElementById("menuHelp");

    const chatMessages = document.getElementById("chatMessages");
    const existingNewChatBtn = document.getElementById("newChatBtn");

    if (!menuBtn || !settingsMenu) return;

    // Open and close menu
    menuBtn.addEventListener("click", function (event) {
        event.stopPropagation();
        settingsMenu.classList.toggle("show");
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
        if (!settingsMenu.contains(event.target) &&
            !menuBtn.contains(event.target)) {
            settingsMenu.classList.remove("show");
        }
    });

    // Close with Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            settingsMenu.classList.remove("show");
        }
    });

    // New Chat
    newChatOption.addEventListener("click", function () {
        settingsMenu.classList.remove("show");

        if (existingNewChatBtn) {
            existingNewChatBtn.click();
        }
    });

    // Clear Chat
    clearChatOption.addEventListener("click", function () {
        settingsMenu.classList.remove("show");

        if (chatMessages && confirm("Are you sure you want to clear this chat?")) {
            chatMessages.innerHTML = "";
        }
    });

    // Chat History - future feature
    historyOption.addEventListener("click", function () {
        settingsMenu.classList.remove("show");
        alert("Chat History will be available soon!");
    });

    // Help and Support
    helpOption.addEventListener("click", function () {
        settingsMenu.classList.remove("show");
        alert("Welcome to HOPE AI Help & Support!");
    });

});

