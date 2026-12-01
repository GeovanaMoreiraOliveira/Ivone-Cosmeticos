# Ivone Cosméticos

Projeto Integrador de **Programação Web I** — Centro Universitário Alves Faria (UniAlfa)
Curso: Análise e Desenvolvimento de Sistemas — Professor: George Mendes Marra

- **Aluno(s):** _(preencher nome completo)_
- **Tema:** Catálogo digital de uma loja de cosméticos (site institucional/e-commerce simplificado, sem backend)
- **Entregas:** N1 (02/10/2026) HTML + CSS · N2 (04/12/2026) JavaScript + jQuery + Bootstrap

## Descrição

A Ivone Cosméticos é um catálogo digital com 20 produtos das marcas Natura, O Boticário, Avon e Eudora.
O cliente navega pelos produtos, filtra por marca, busca pelo nome, vê os detalhes e consulta a
disponibilidade pelo WhatsApp, com a mensagem já pronta.

## Tecnologias utilizadas

| Tecnologia | Uso no projeto |
| --- | --- |
| HTML5 semântico | `header`, `nav`, `main`, `section`, `article`, `footer` |
| CSS3 (`css/style.css`) | Paleta da marca, variáveis CSS, tipografia, personalização do Bootstrap, media queries |
| Bootstrap 5.3.3 | Grid responsivo, navbar, cards, botões, modal, accordion, formulário |
| JavaScript (`js/script.js`) | Montagem dos cards, filtro por marca, busca, modal dinâmico, validação do formulário |
| jQuery 3.7.1 (`js/efeitos.js`) | Animação dos cards, botão voltar ao topo, rolagem suave, envio simulado (AJAX fictício) |
| jQuery Mask Plugin 1.14.16 | Máscara do campo de telefone |
| Bootstrap Icons 1.11.3 | Ícones (WhatsApp, busca, etc.) |

Bibliotecas carregadas por CDN (é necessário internet na primeira execução).

## Funcionalidades

**JavaScript puro**
1. Cards criados dinamicamente a partir de `js/dados.js` (manipulação do DOM).
2. Filtro por marca e busca por nome, com contador de resultados (eventos de clique e digitação).
3. Modal de detalhes preenchido com os dados do produto clicado.
4. Validação do formulário de contato (campos obrigatórios, e-mail, telefone, mensagem), com mensagens de erro do Bootstrap.

**jQuery e plug-in**
- Cards aparecem em sequência (`fadeIn`) a cada filtro.
- Botão "voltar ao topo" com `fadeIn/fadeOut` e `animate`.
- Rolagem suave para âncoras.
- Envio simulado do formulário (`$.Deferred` + `slideUp`).
- **jQuery Mask** (plug-in) no telefone.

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
├── docs/planejamento.md   (objetivo, páginas e wireframe)
└── README.md
```

## Como executar

1. Baixe/descompacte o projeto, mantendo a pasta `img/` com as 20 imagens dos produtos.
2. Abra o `index.html` no navegador (duplo clique). Não precisa de servidor.
3. Opcional, com servidor local: `python -m http.server 8000` na pasta do projeto e acesse `http://localhost:8000`.

## Publicação (GitHub Pages)

No repositório: **Settings → Pages → Branch `main` / pasta `/ (root)`**. O link de demonstração
aparece em alguns minutos. Lembre-se de enviar também a pasta `img/`.

## Planejamento

Objetivo, páginas, conteúdo e wireframe estão em [`docs/planejamento.md`](docs/planejamento.md).

## Telas principais

- **Início:** banner, apresentação, 8 produtos em destaque, atalhos por marca e chamada para contato.
- **Produtos:** catálogo completo com filtros por marca, busca e modal de detalhes.
- **Sobre:** história da loja, diferenciais e perguntas frequentes (accordion).
- **Contato:** formulário validado com máscara de telefone e envio da mensagem pelo WhatsApp.

_Inserir aqui os prints das telas (ex.: pasta `docs/prints/`)._

## Testes realizados

- Navegadores: _(preencher, ex.: Google Chrome e Microsoft Edge)_
- Resoluções: desktop, tablet e celular (modo responsivo do DevTools).
- Validação do HTML no [validador do W3C](https://validator.w3.org/) e conferência do console do navegador: _(preencher)_
