// select HTML elements

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput")
const sendBtn = document.getElementById("sendBtn")
const clearBtn = document.getElementById("clearBtn")


// Add user message

// our OpenRouter API key 
const apikey = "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"

// function to add message bubble

// sender = "user" or "ai" → this decides if the bubble is on the right (user) or left (AI).

function addMessage(text, sender) {
    const message = document.createElement("div");
    message.classList.add("message", sender);

    const bubble = document.createElement("div");
    bubble.classList.add("bubble");
    bubble.textContent = text;

    message.appendChild(bubble);
    chatBox.appendChild(message);

    //scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight
}

// Function to call openRouter API 

function getAIResponse(userText) {
    //show typing bubble
    addMessage("AI is typing.....", "ai");

    fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${apikey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: "openai/gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are a helpful AI assistant. Always reply in simple English."
                },
                {
                    role: "user",
                    content: userText
                }
            ]

        })
    })
        .then(res => res.json())
        .then(data => {
            // Remove "Ai is tying..." bubble 
            chatBox.lastChild.remove();

            //Add actual AI response
            if (data.choices && data.choices.length > 0) {
                addMessage(data.choices[0].message.content, "ai")
            }
            else {
                addMessage("Ai did not resond. Try again.", "ai")
                console.log("Full API resonds:", data);
            }
        })
        .catch(err => {
            chatBox.lastChild.remove();
            addMessage("Error connecting to AI.", "ai")
            console.log(err);
        });

}


// send button click 

sendBtn.addEventListener("click", () => {
    const text = userInput.value.trim();
    if (!text) return;

    //show user message
    addMessage(text, "user");
    userInput.value = "";

    getAIResponse(text);
});

//Enter key sends message 

userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        sendBtn.click();
    }

})

// clear button 

clearBtn.addEventListener("click", () => {
    chatBox.innerHTML = "";
})





const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent =
        document.body.classList.contains("dark") ? "🌞" : "🌙";
});










