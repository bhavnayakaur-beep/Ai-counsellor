function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  const typingIndicator = document.getElementById("typing-indicator");
  typingIndicator.style.display = "block";

  setTimeout(() => {
    typingIndicator.style.display = "none";
    const response = getCounsellorResponse(message);
    addMessage(response, "bot");
  }, 1000);
}


function addMessage(text, sender) {
  const chatBox = document.getElementById("chat-box");
  const div = document.createElement("div");
  div.className = `message ${sender}`;
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;

  const history = JSON.parse(localStorage.getItem("chatHistory")) || [];
  history.push({ text, sender });
  localStorage.setItem("chatHistory", JSON.stringify(history));
}


function getAIResponse(userMessage) {
  const msg = userMessage.toLowerCase();

  if (msg.includes("stress") || msg.includes("anxious") || msg.includes("pressure")) {
    return "That sounds really overwhelming. You're not alone — would you like to talk about what's causing the stress?";
  }

  if (msg.includes("sad") || msg.includes("depressed") || msg.includes("down")) {
    return "I'm really sorry you're feeling this way. It's okay to feel like this, and talking about it is a strong first step.";
  }

  if (msg.includes("career") || msg.includes("job") || msg.includes("future")) {
    return "Career decisions can feel confusing. Want to tell me more about what you're thinking or worried about?";
  }
 

  if (msg.includes("confidence") || msg.includes("self doubt")) {
  return "Self-doubt happens to everyone at times. Try to remind yourself of small wins you’ve achieved they’re proof of your capability.";
  }

  if (msg.includes("motivation") || msg.includes("tired")) {
  return "It’s okay to feel unmotivated sometimes. Take a short break, be kind to yourself, and focus on one small step forward.";
  }

  return "Thank you for sharing. I’m here to listen. Can you tell me a bit more about what’s going on?";
}

window.onload = () => {
  const history = JSON.parse(localStorage.getItem("chatHistory")) || [];
  history.forEach(msg => addMessage(msg.text, msg.sender));

  addMessage(
    "Hi, I’m your AI Counsellor 🤍 You can talk to me about stress, career, emotions, or anything on your mind.",
    "bot"
  );

  document.getElementById("user-input").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

};
