# Planejamento — Ivone Cosméticos (Etapa 1 do roteiro)

## Objetivo do site
Mostrar o catálogo de produtos de beleza da Ivone de forma simples e permitir que o cliente
consulte a disponibilidade pelo WhatsApp. Público: clientes que já conhecem as marcas
(Natura, O Boticário, Avon e Eudora) e acessam principalmente pelo celular.

## Páginas
| Página | Função |
| --- | --- |
| `index.html` | Apresentar a loja, mostrar produtos em destaque e levar ao catálogo |
| `pages/produtos.html` | Catálogo completo com filtro por marca e busca |
| `pages/sobre.html` | Quem é a loja, diferenciais e perguntas frequentes |
| `pages/contato.html` | Formulário com validação e atalho para o WhatsApp |

## Conteúdo mínimo
Título e frase de destaque, 20 produtos (nome, marca, descrição, preço e imagem),
texto institucional, formulário de contato e botão de WhatsApp.

## Wireframe (estrutura comum a todas as páginas)

```
┌────────────────────────────────────────────┐
│ Ivone Cosméticos     Início Produtos Sobre Contato │  <- header + nav (vira menu ☰ no celular)
├────────────────────────────────────────────┤
│                                            │
│              BANNER / TÍTULO (h1)          │  <- main
│                                            │
├────────────────────────────────────────────┤
│ seção: texto de apresentação               │
├────────────────────────────────────────────┤
│ seção: [card][card][card][card]            │  <- 1 coluna (celular) até 4 (desktop)
├────────────────────────────────────────────┤
│ seção escura: chamada para o WhatsApp      │
├────────────────────────────────────────────┤
│ rodapé                                     │  <- footer
└────────────────────────────────────────────┘
```

## Decisões de projeto
- **Mobile-first:** o CSS base é para celular; `min-width` adiciona regras para tablet e desktop.
- **Paleta da marca:** marrom `#3A2118`, dourado `#C69A3A`, creme `#F7F1E8`, terracota `#B24E17`.
- **Dados em um só lugar:** os produtos ficam em `js/dados.js` e as páginas montam os cards a partir dele.
- **Sem backend:** o envio do formulário é simulado e termina em um link do WhatsApp.