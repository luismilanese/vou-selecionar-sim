# Vou Selecionar, Sim - Extensão Chrome

Uma extensão do Google Chrome que força todos os elementos de uma página web a permitir seleção de texto, modificando a propriedade CSS `user-select` para `text`. Nenhum CSS pode me dizer o que selecionar, filho.

## Funcionalidades

- ✅ Ativa automaticamente ao carregar páginas
- ✅ Força `user-select: text` em todos os elementos
- ✅ Interface popup para controlar a extensão
- ✅ Botões para ativar/desativar/alternar
- ✅ Indicador visual do status
- ✅ Funciona com conteúdo dinâmico
- ✅ Suporte para todos os prefixos de navegador

## Instalação

### Desenvolvimento Local

1. Clone ou baixe este repositório
2. Abra o Google Chrome
3. Vá para `chrome://extensions/`
4. Ative o "Modo do desenvolvedor" (Developer mode)
5. Clique em "Carregar extensão expandida" (Load unpacked)
6. Selecione a pasta deste projeto

## Como Usar

1. Instale a extensão
2. Navegue para qualquer página web
3. A extensão será ativada automaticamente
4. Clique no ícone da extensão para ver o status e controles
5. Use os botões para ativar/desativar conforme necessário

## Arquivos do Projeto

- `manifest.json` - Configuração da extensão
- `content.js` - Script injetado nas páginas
- `popup.html` - Interface da extensão
- `popup.js` - Lógica da interface
- `styles.css` - Estilos da interface

## Como Funciona

A extensão injeta CSS personalizado em todas as páginas que força a propriedade `user-select` para `text` em todos os elementos, incluindo:

```css
* {
  -webkit-user-select: text !important;
  -moz-user-select: text !important;
  -ms-user-select: text !important;
  user-select: text !important;
}
```

## Compatibilidade

- Google Chrome (Manifest V3)
- Todos os sites (permissão `<all_urls>`)
- Funciona com conteúdo carregado dinamicamente

## Desenvolvimento

Para modificar a extensão:

1. Faça suas alterações nos arquivos
2. Vá para `chrome://extensions/`
3. Clique no botão "Recarregar" da extensão
4. Teste as mudanças

## Licença

Este projeto é open source e está disponível sob a licença The Unlicense.
