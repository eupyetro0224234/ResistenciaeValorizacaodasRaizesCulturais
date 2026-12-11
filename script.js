const messageButton = document.querySelector("#message-button");
const message = document.querySelector("#message");

messageButton.addEventListener("click", () => {
  message.hidden = !message.hidden;
  messageButton.textContent = message.hidden ? "Uma mensagem" : "Fechar mensagem";
});
