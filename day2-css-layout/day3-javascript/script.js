// 6. Interactive Component using Event Listener

const button = document.createElement("button");
button.textContent = "Click Me";

const message = document.createElement("p");

button.addEventListener("click", () => {
    message.textContent =
        "Great! JavaScript event listener is working!";
});

document.body.appendChild(button);
document.body.appendChild(message);
