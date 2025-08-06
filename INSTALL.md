# Instruções de Instalação - CSS User Select Text Extension

## Passo a Passo para Instalar a Extensão

### 1. Preparar os Ícones

Primeiro, você precisa gerar os ícones para a extensão:

1. Abra o arquivo `icon-generator.html` em qualquer navegador
2. Clique nos botões para baixar os três ícones:
   - `icon16.png` (16x16 pixels)
   - `icon48.png` (48x48 pixels)
   - `icon128.png` (128x128 pixels)
3. Coloque os arquivos PNG baixados na pasta raiz do projeto

### 2. Instalar no Chrome

1. Abra o Google Chrome
2. Digite `chrome://extensions/` na barra de endereços
3. Ative o **"Modo do desenvolvedor"** no canto superior direito
4. Clique em **"Carregar extensão expandida"**
5. Selecione a pasta `plugin-css-select` completa
6. A extensão aparecerá na lista e será ativada automaticamente

### 3. Como Usar

#### Uso Automático

- A extensão é ativada automaticamente em todas as páginas
- Todos os elementos passarão a permitir seleção de texto

#### Controle Manual

1. Clique no ícone da extensão na barra de ferramentas do Chrome
2. Use a interface popup para:
   - Ver o status atual (Ativo/Inativo)
   - **Alternar**: Liga/desliga com um clique
   - **Ativar**: Força a ativação
   - **Desativar**: Força a desativação

### 4. Funcionalidades

✅ **Seleção Universal**: Permite selecionar texto em qualquer elemento da página  
✅ **Ativação Automática**: Funciona automaticamente ao carregar páginas  
✅ **Interface Intuitiva**: Popup com status visual e controles simples  
✅ **Compatibilidade Total**: Funciona com todos os prefixos CSS de navegador  
✅ **Conteúdo Dinâmico**: Funciona mesmo com elementos carregados via JavaScript

### 5. Casos de Uso

Esta extensão é útil para:

- Copiar texto de sites que bloqueiam seleção
- Facilitar acessibilidade em páginas mal projetadas
- Desenvolvedores testando comportamento de seleção
- Usuários que precisam copiar conteúdo para estudos/pesquisa

### 6. Solução de Problemas

**Extensão não aparece:**

- Verifique se o "Modo do desenvolvedor" está ativado
- Certifique-se de que todos os arquivos estão na pasta correta

**Ícones não aparecem:**

- Gere os ícones usando o `icon-generator.html`
- Verifique se os arquivos PNG estão nomeados corretamente

**Não funciona em uma página:**

- Clique no ícone da extensão e tente ativar manualmente
- Algumas páginas podem ter proteções especiais do navegador

### 7. Estrutura de Arquivos Final

```
plugin-css-select/
├── manifest.json
├── content.js
├── popup.html
├── popup.js
├── styles.css
├── icon16.png
├── icon48.png
├── icon128.png
├── icon-generator.html
├── README.md
└── INSTALL.md
```

### 8. Desenvolvimento

Para modificar a extensão:

1. Edite os arquivos necessários
2. Vá para `chrome://extensions/`
3. Clique no ícone de "Recarregar" da extensão
4. Teste as mudanças

---

**Nota**: Esta extensão usa Manifest V3, a versão mais recente do sistema de extensões do Chrome, garantindo compatibilidade futura.
