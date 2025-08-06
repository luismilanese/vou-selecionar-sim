// CSS User Select Text - Content Script
// Este script modifica o CSS da página para permitir seleção de texto

(function () {
  "use strict";

  let isEnabled = false;
  let injectedStyle = null;

  // CSS que força user-select: text em todos os elementos
  const forceSelectCSS = `
        * {
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            user-select: text !important;
        }
        
        /* Garantir que elementos específicos também permitam seleção */
        input, textarea, select, button, [contenteditable] {
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            user-select: text !important;
        }
    `;

  // Função para aplicar o CSS
  function enableTextSelection() {
    if (!injectedStyle) {
      injectedStyle = document.createElement("style");
      injectedStyle.type = "text/css";
      injectedStyle.id = "css-user-select-text-extension";
      injectedStyle.textContent = forceSelectCSS;
      document.head.appendChild(injectedStyle);
    }
    isEnabled = true;
    console.log("CSS User Select Text: Ativado");
  }

  // Função para remover o CSS
  function disableTextSelection() {
    if (injectedStyle) {
      injectedStyle.remove();
      injectedStyle = null;
    }
    isEnabled = false;
    console.log("CSS User Select Text: Desativado");
  }

  // Função para alternar entre ativar/desativar
  function toggleTextSelection() {
    if (isEnabled) {
      disableTextSelection();
    } else {
      enableTextSelection();
    }
    return isEnabled;
  }

  // Listener para mensagens do popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    switch (request.action) {
      case "toggle":
        const newState = toggleTextSelection();
        sendResponse({ enabled: newState });
        break;
      case "getStatus":
        sendResponse({ enabled: isEnabled });
        break;
      case "enable":
        enableTextSelection();
        sendResponse({ enabled: true });
        break;
      case "disable":
        disableTextSelection();
        sendResponse({ enabled: false });
        break;
    }
  });

  // Ativar automaticamente ao carregar a página
  enableTextSelection();

  // Observer para aplicar o CSS em elementos adicionados dinamicamente
  const observer = new MutationObserver((mutations) => {
    if (isEnabled && injectedStyle && !document.head.contains(injectedStyle)) {
      document.head.appendChild(injectedStyle);
    }
  });

  observer.observe(document, {
    childList: true,
    subtree: true,
  });
})();
