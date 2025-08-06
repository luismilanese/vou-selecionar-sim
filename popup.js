// CSS User Select Text - Popup Script

document.addEventListener("DOMContentLoaded", async () => {
  const statusDot = document.getElementById("statusDot");
  const statusText = document.getElementById("statusText");
  const toggleBtn = document.getElementById("toggleBtn");
  const toggleText = document.getElementById("toggleText");
  const enableBtn = document.getElementById("enableBtn");
  const disableBtn = document.getElementById("disableBtn");

  // Função para atualizar a interface com base no status
  function updateUI(enabled) {
    if (enabled) {
      statusDot.className = "status-dot active";
      statusText.textContent = "Ativo";
      toggleText.textContent = "Desativar";
      enableBtn.disabled = true;
      disableBtn.disabled = false;
    } else {
      statusDot.className = "status-dot inactive";
      statusText.textContent = "Inativo";
      toggleText.textContent = "Ativar";
      enableBtn.disabled = false;
      disableBtn.disabled = true;
    }
  }

  // Função para enviar mensagem para o content script
  async function sendMessage(action) {
    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });
      return await chrome.tabs.sendMessage(tab.id, { action });
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
      statusText.textContent = "Erro";
      return null;
    }
  }

  // Obter status inicial
  const initialStatus = await sendMessage("getStatus");
  if (initialStatus) {
    updateUI(initialStatus.enabled);
  } else {
    statusText.textContent = "Erro";
  }

  // Event listeners
  toggleBtn.addEventListener("click", async () => {
    const response = await sendMessage("toggle");
    if (response) {
      updateUI(response.enabled);
    }
  });

  enableBtn.addEventListener("click", async () => {
    const response = await sendMessage("enable");
    if (response) {
      updateUI(response.enabled);
    }
  });

  disableBtn.addEventListener("click", async () => {
    const response = await sendMessage("disable");
    if (response) {
      updateUI(response.enabled);
    }
  });

  // Atualizar status a cada segundo (para sincronizar com mudanças externas)
  setInterval(async () => {
    const status = await sendMessage("getStatus");
    if (status) {
      updateUI(status.enabled);
    }
  }, 1000);
});
