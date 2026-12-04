# Ivone Cosméticos

Projeto Integrador de **Programação Web I** — Centro Universitário Alves Faria (UniAlfa)
Curso: Análise e Desenvolvimento de Sistemas — Professor: George Mendes Marra

- **Aluna:** Geovana Moreira de Oliveira
- **Tema:** Catálogo digital de uma loja de cosméticos (site institucional/e-commerce simplificado, sem backend)
- **Entregas:** N1 (02/10/2026) HTML + CSS · N2 (04/12/2026) JavaScript + jQuery + Bootstrap

## Descrição

A Ivone Cosméticos é um catálogo digital com 20 produtos das marcas Natura, O Boticário, Avon e Eudora.
O cliente navega pelos produtos, filtra por marca, busca pelo nome, vê os detalhes e consulta a
disponibilidade pelo WhatsApp, com a mensagem já pronta.

## Tecnologias, bibliotecas e plug-ins

| Tecnologia | Versão | Uso no projeto |
| --- | --- | --- |
| HTML5 semântico | — | `header`, `nav`, `main`, `section`, `article`, `footer` |
| CSS3 (`css/style.css`) | — | Paleta da marca, variáveis CSS, tipografia, personalização do Bootstrap, media queries (mobile-first) |
| Bootstrap | 5.3.3 | Grid responsivo, navbar, cards, botões, modal, accordion e formulário |
| Bootstrap Icons | 1.11.3 | Ícones (WhatsApp, busca, sacola etc.) |
| JavaScript (`js/script.js`) | ES6 | Cards dinâmicos, filtro por marca, busca, modal e validação do formulário |
| jQuery (`js/efeitos.js`) | 3.7.1 | Animação dos cards, botão "voltar ao topo" e envio simulado (AJAX fictício) |
| **jQuery Mask Plugin** (plug-in) | 1.14.16 | Máscara do campo de telefone |
| Git e GitHub / GitHub Pages | — | Versionamento e publicação |

As bibliotecas são carregadas por CDN, então é necessário ter internet na primeira execução.

## Atendimento aos requisitos da etapa

| Requisito | Onde foi atendido |
| --- | --- |
| Bootstrap integrado ao CSS próprio | Grid, navbar, cards, botões, modal, accordion e formulário; o `css/style.css` é carregado depois do Bootstrap para personalizá-lo |
| 3 ou mais funcionalidades em JavaScript | 4 funcionalidades em `js/script.js` (lista abaixo) |
| jQuery em pelo menos uma funcionalidade | 3 funcionalidades em `js/efeitos.js` (lista abaixo) |
| Plug-in ou biblioteca externa | jQuery Mask Plugin e Bootstrap Icons |
| 3 ou mais páginas | 4 páginas: Início, Produtos, Sobre e Contato |
| Responsividade e usabilidade | Mobile-first, navbar que vira menu ☰, grid que passa de 1 a 4 colunas, foco visível por teclado |
| Testes em 2 navegadores | Google Chrome e Microsoft Edge (veja "Testes realizados") |
| README completo | Este arquivo |

## Funcionalidades

**JavaScript puro (`js/script.js`)**
1. Cards criados dinamicamente a partir de `js/dados.js` (manipulação do DOM).
2. Filtro por marca e busca por nome, com contador de resultados (eventos de clique e digitação).
3. Modal de detalhes preenchido com os dados do produto clicado.
4. Validação do formulário de contato (campos obrigatórios, formato de e-mail, telefone e tamanho mínimo da mensagem), com mensagens de erro do Bootstrap.

**jQuery e plug-in (`js/efeitos.js`)**
- Cards aparecem em sequência (`fadeIn`) a cada filtro.
- Botão "voltar ao topo" com `fadeIn`/`fadeOut` e `animate`.
- Envio simulado do formulário (`$.Deferred` + `slideUp`), que termina em um link do WhatsApp com a mensagem pronta.
- **jQuery Mask** (plug-in) no campo de telefone: `(62) 99999-9999`.

## Estrutura de pastas

```
ivone-cosmeticos/
├── index.html
├── pages/
│   ├── produtos.html
│   ├── sobre.html
│   └── contato.html
├── css/style.css
├── js/
│   ├── dados.js      (lista de produtos)
│   ├── script.js     (JavaScript puro)
│   └── efeitos.js    (jQuery e plug-in)
├── img/              (imagens dos produtos)
├── docs/
│   ├── planejamento.md   (objetivo, páginas e wireframe)
│   └── prints/           (prints das telas)
└── README.md
```

## Como executar

1. Baixe ou clone o projeto, mantendo a pasta `img/` com as 20 imagens dos produtos.
2. Abra o `index.html` no navegador (duplo clique). Não precisa de servidor.
3. Opcional, com servidor local: rode `python -m http.server 8000` na pasta do projeto e acesse `http://localhost:8000`.

É preciso ter conexão com a internet para carregar Bootstrap, jQuery e o plug-in de máscara.

## Publicação (GitHub Pages)

No repositório: **Settings → Pages → Branch `main` / pasta `/ (root)`**. O link de demonstração
aparece em alguns minutos. A pasta `img/` precisa estar no repositório.

## Telas principais

- **Início:** banner de apresentação, produtos em destaque e chamadas para o catálogo e para o WhatsApp.
- **Produtos:** catálogo completo com filtros por marca, busca e modal de detalhes.
- **Sobre:** história da loja, diferenciais e perguntas frequentes (accordion).
- **Contato:** formulário validado com máscara de telefone e envio da mensagem pelo WhatsApp.

### Prints

| Tela | Print |
| --- | --- |
| Início (desktop) | ![Início](docs/prints/01-inicio-desktop.png) |
| Produtos com filtro por marca aplicado | ![Filtro por marca](docs/prints/02-produtos-filtro.png) |
| Modal de detalhes do produto | ![Modal de detalhes](docs/prints/03-modal-produto.png) |
| Contato: validação com mensagens de erro | ![Validação do formulário](docs/prints/04-contato-validacao.png) |
| Contato: envio simulado concluído | ![Envio concluído](docs/prints/05-contato-sucesso.png) |
| Celular: menu aberto (modo responsivo) | ![Menu no celular](docs/prints/06-mobile-menu.png) |
| Sobre: perguntas frequentes (accordion) | ![Perguntas frequentes](docs/prints/07-sobre-faq.png) |

## Testes realizados

- **Navegadores:** Google Chrome e Microsoft Edge.
- **Resoluções:** desktop, tablet e celular (modo responsivo do DevTools, `F12` + `Ctrl + Shift + M`).
- **Verificado nos dois navegadores:** filtro por marca e busca, modal de detalhes, validação do formulário, máscara de telefone, envio simulado, menu responsivo e botão "voltar ao topo".

## Planejamento

Objetivo, páginas, conteúdo e wireframe estão em [`docs/planejamento.md`](docs/planejamento.md).
