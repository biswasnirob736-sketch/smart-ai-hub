const form = document.getElementById("promptForm");
const input = document.getElementById("promptInput");
const chatArea = document.getElementById("chatArea");
const sendBtn = document.getElementById("sendBtn");
const welcome = document.getElementById("welcome");
const pageTitle = document.getElementById("pageTitle");
const toolHint = document.getElementById("toolHint");
let activeTool = "chat";

const labels = {
  chat: ["AI Chat", "AI Chat · Ask anything"],
  code: ["Code Assistant", "Code Assistant · Build and debug"],
  writing: ["Writing Assistant", "Writing Assistant · Create polished content"],
  image: ["Image Prompt Maker", "Image Prompt Maker · Create a detailed image prompt"]
};

function chooseTool(tool) {
  activeTool = tool;
  document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.tool === tool));
  pageTitle.textContent = labels[tool][0];
  toolHint.textContent = labels[tool][1];
  input.placeholder = tool === "code" ? "Describe the code you want to create..." :
    tool === "writing" ? "What would you like to write?" :
    tool === "image" ? "Describe the image you imagine..." : "Message Smart AI Hub...";
  input.focus();
}
document.querySelectorAll(".nav-item").forEach(b => b.addEventListener("click", () => chooseTool(b.dataset.tool)));
document.querySelectorAll(".suggestion").forEach(b => b.addEventListener("click", () => {
  input.value = b.dataset.prompt;
  input.focus();
}));

function addMessage(who, content, isError = false) {
  const empty = chatArea.querySelector(".empty-card");
  if (empty) empty.remove();
  const box = document.createElement("div");
  box.className = "message" + (who === "You" ? " user" : "") + (isError ? " error" : "");
  const label = document.createElement("div");
  label.className = "who";
  label.textContent = who.toUpperCase();
  const body = document.createElement("div");
  body.textContent = content;
  box.append(label, body);
  chatArea.appendChild(box);
  chatArea.scrollTop = chatArea.scrollHeight;
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;
  welcome.style.display = "none";
  addMessage("You", message);
  input.value = "";
  sendBtn.disabled = true;
  sendBtn.querySelector("span").textContent = "Thinking";
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, tool: activeTool })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Request failed.");
    addMessage("Smart AI", data.answer);
  } catch (error) {
    addMessage("Notice", error.message, true);
  } finally {
    sendBtn.disabled = false;
    sendBtn.querySelector("span").textContent = "Send";
  }
});
