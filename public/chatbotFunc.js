const messageInput = document.getElementById("messageInput");
const chatBody = document.getElementById("chat-body");

const userData = {
    message: null
}

//create a div for dynamic for userhistory
const createMessageElement = (userMessage, classes) => {
    const div = document.createElement("div");
    div.className = `message ${classes}`;
    div.innerHTML = `<div class="message-text">${userMessage}</div>`;
    return div;
}

//create a div for dynamic for bot thinking
const createLoading = () => {
    const div = document.createElement("div");
    div.className = "message bot-message bg-sky-400 rounded-2xl rounded-bl-none w-fit h-fit px-4 py-2 shadow";
    div.innerHTML = `<div class="message bot-message bg-sky-400 rounded-2xl rounded-bl-none w-fit h-fit px-4 py-2 shadow">
                            <div class="message-text">
                                <div class="thinking-indicator">
                                    <div class="dot"></div>
                                    <div class="dot"></div>
                                    <div class="dot"></div>
                                </div>
                            </div>
                        </div>`;
    return div;
}

//create a div for dynamic for bot responses
const generateBotResponse = async(userMessage, loadingDiv) => {
    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: userMessage }),
        });
        const data = await response.json();

        // Replace loading bubble with actual response
        loadingDiv.querySelector(".message-text").innerHTML = data.reply;

    } catch (error){
        loadingDiv.querySelector(".message-text").innerHTML = "Something went wrong!";
    }
}

//handle outgoing messages
const handleOutgoingMessage = (userMessage) => {
    const outgoingMessageDiv = createMessageElement(
        userMessage,
        "user-message text-right bg-white rounded-2xl rounded-br-none w-fit h-fit px-4 py-2 shadow ml-auto"
    );
    chatBody.appendChild(outgoingMessageDiv);
    messageInput.value = "";

    //bot loading
    setTimeout(() => {
        const incomingMessageDiv = createLoading();
        chatBody.appendChild(incomingMessageDiv);
        //AUTOSCROL olalala
        chatBody.scrollTop = chatBody.scrollHeight;

        //we gen gem's and stoof
        generateBotResponse(userMessage, incomingMessageDiv);
    }, 650);
}

//handle Enter KeyPress
messageInput.addEventListener("keydown", (e) => {
    const userMessage = e.target.value.trim();
    if (e.key === "Enter" && userMessage) {
        e.preventDefault();
        handleOutgoingMessage(userMessage);
    }
});