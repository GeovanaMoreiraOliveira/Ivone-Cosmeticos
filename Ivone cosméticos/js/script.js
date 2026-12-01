
/* =====================================================
   IVONE COSMÉTICOS - script.js (JavaScript puro)
   Funcionalidades:
   1. Montagem dinâmica dos cards
   2. Filtro por marca + busca por nome
   3. Modal de detalhes preenchido dinamicamente
   4. Validação do formulário de contato
===================================================== */

// Prefixo dos caminhos: páginas dentro de /pages usam "../"
const BASE = document.body.dataset.base || "";

/* ---------- Funções auxiliares ---------- */

// Formata número como moeda brasileira
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Gera o link do WhatsApp com mensagem pronta
function linkWhatsApp(mensagem) {
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem);
}

function linkProduto(p) {
    return linkWhatsApp(
        "Olá! Gostaria de consultar a disponibilidade do produto: " +
        p.nome + "."
    );
}

/* ---------- 1. Montagem dos cards ---------- */

// Cria o HTML de um card usando componentes Bootstrap
function criarCard(p) {
    return `
    <div class="col produto-item">
        <article class="card produto-card h-100 p-3">
            <span class="marca-produto mb-2">${p.marca}</span>

            <h3 class="card-title">${p.nome}</h3>

            <img
                src="${BASE}img/${p.img}"
                alt="${p.nome}"
                loading="lazy"
                class="mb-3"
            >

            <div class="d-flex flex-column flex-grow-1">
                <p class="descricao">${p.desc}</p>

                <strong class="preco mt-auto mb-3">
                    ${formatarPreco(p.preco)}
                </strong>

                <div class="d-grid gap-2">
                    <button
                        type="button"
                        class="btn btn-contorno btn-sm"
                        data-bs-toggle="modal"
                        data-bs-target="#modalProduto"
                        data-id="${p.id}"
                    >
                        <i class="bi bi-eye"></i>
                        Ver detalhes
                    </button>

                    <a
                        href="${linkProduto(p)}"
                        class="btn btn-terracota btn-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i class="bi bi-whatsapp"></i>
                        Consultar produto
                    </a>
                </div>
            </div>
        </article>
    </div>`;
}

// Desenha uma lista de produtos dentro de um container
function renderizar(lista, container) {
    if (lista.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <p class="mb-1 fs-5">Nenhum produto encontrado.</p>
                <p class="texto-suave">
                    Tente outro nome ou escolha "Todos" nos filtros.
                </p>
            </div>`;
    } else {
        container.innerHTML = lista.map(criarCard).join("");
    }

    // Avisa o efeitos.js que os cards foram redesenhados
    document.dispatchEvent(new Event("produtosRenderizados"));
}

/* ---------- 2. Filtro e busca ---------- */

function iniciarCatalogo() {
    const grade = document.getElementById("gradeProdutos");

    if (!grade) return;

    const campoBusca = document.getElementById("busca");
    const botoes = document.querySelectorAll(".filtros button");
    const contador = document.getElementById("contador");

    let marcaAtual = "Todos";

    function atualizar() {
        const termo = campoBusca.value.trim().toLowerCase();

        const lista = PRODUTOS.filter(function (p) {
            const marcaOk =
                marcaAtual === "Todos" || p.marca === marcaAtual;

            const nomeOk = p.nome.toLowerCase().includes(termo);

            return marcaOk && nomeOk;
        });

        renderizar(lista, grade);

        if (contador) {
            contador.textContent =
                lista.length +
                (lista.length === 1 ? " produto" : " produtos");
        }
    }

    // Clique nos botões de marca
    botoes.forEach(function (botao) {
        botao.addEventListener("click", function () {
            botoes.forEach(function (b) {
                b.classList.remove("ativo");
                b.setAttribute("aria-pressed", "false");
            });

            botao.classList.add("ativo");
            botao.setAttribute("aria-pressed", "true");

            marcaAtual = botao.dataset.marca;

            atualizar();
        });
    });

    // Digitação na busca
    if (campoBusca) {
        campoBusca.addEventListener("input", atualizar);
    }

    // Abre já filtrado se vier da página inicial
    const marcaUrl = new URLSearchParams(location.search).get("marca");

    if (marcaUrl) {
        const alvo = document.querySelector(
            '.filtros button[data-marca="' + marcaUrl + '"]'
        );

        if (alvo) {
            alvo.click();
        } else {
            atualizar();
        }
    } else {
        atualizar();
    }
}

// Página inicial: mostra apenas os produtos em destaque
function iniciarDestaques() {
    const grade = document.getElementById("gradeDestaques");

    if (!grade) return;

    renderizar(
        PRODUTOS.filter(function (p) {
            return p.destaque;
        }),
        grade
    );
}

/* ---------- 3. Modal de detalhes ---------- */

function iniciarModal() {
    const modal = document.getElementById("modalProduto");

    if (!modal) return;

    const img = document.getElementById("modalImg");

    // Preenche as informações quando o modal vai abrir
    modal.addEventListener("show.bs.modal", function (evento) {
        const botao = evento.relatedTarget;

        if (!botao || !botao.dataset.id) return;

        const id = Number(botao.dataset.id);

        const p = PRODUTOS.find(function (item) {
            return item.id === id;
        });

        if (!p) return;

        document.getElementById("modalTitulo").textContent = p.nome;
        document.getElementById("modalMarca").textContent = p.marca;
        document.getElementById("modalDesc").textContent = p.desc;
        document.getElementById("modalPreco").textContent =
            formatarPreco(p.preco);

        img.src = BASE + "img/" + p.img;
        img.alt = p.nome;

        document.getElementById("modalLink").href = linkProduto(p);

        // O efeito 3D é aplicado somente à imagem do modal.
        img.classList.add("produto-imagem-3d");
    });

    // Remove o efeito quando o modal fecha
    modal.addEventListener("hidden.bs.modal", function () {
        if (img) {
            img.classList.remove("produto-imagem-3d");
        }
    });
}

/* ---------- 4. Validação do formulário de contato ---------- */

function iniciarFormulario() {
    const form = document.getElementById("formContato");

    if (!form) return;

    // Regras de validação
    const regras = {
        nome: function (v) {
            return v.trim().length >= 3;
        },

        email: function (v) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
        },

        telefone: function (v) {
            const n = v.replace(/\D/g, "");
            return n.length === 10 || n.length === 11;
        },

        assunto: function (v) {
            return v !== "";
        },

        mensagem: function (v) {
            return v.trim().length >= 10;
        }
    };

    // Marca o campo como válido ou inválido
    function validarCampo(campo) {
        const regra = regras[campo.name];

        if (!regra) return true;

        const ok = regra(campo.value);

        campo.classList.toggle("is-valid", ok);
        campo.classList.toggle("is-invalid", !ok);

        return ok;
    }

    const campos = form.querySelectorAll("[name]");

    // Valida ao sair do campo e revalida enquanto digita
    campos.forEach(function (campo) {
        campo.addEventListener("blur", function () {
            validarCampo(campo);
        });

        campo.addEventListener("input", function () {
            if (campo.classList.contains("is-invalid")) {
                validarCampo(campo);
            }
        });
    });

    // Evento de envio
    form.addEventListener("submit", function (evento) {
        evento.preventDefault();

        let tudoOk = true;

        campos.forEach(function (campo) {
            if (!validarCampo(campo)) {
                tudoOk = false;
            }
        });

        if (!tudoOk) {
            const primeiroInvalido = form.querySelector(".is-invalid");

            if (primeiroInvalido) {
                primeiroInvalido.focus();
            }

            return;
        }

        // Monta a mensagem para o WhatsApp
        const d = new FormData(form);

        const texto =
            "Olá! Meu nome é " + d.get("nome") + ".\n" +
            "Assunto: " + d.get("assunto") + "\n" +
            d.get("mensagem") + "\n" +
            "Contato: " + d.get("telefone") +
            " / " + d.get("email");

        // Entrega para o efeitos.js simular o envio
        document.dispatchEvent(
            new CustomEvent("formularioValido", {
                detail: {
                    link: linkWhatsApp(texto)
                }
            })
        );
    });
}

/* ---------- Inicialização ---------- */

document.addEventListener("DOMContentLoaded", function () {
    iniciarDestaques();
    iniciarCatalogo();
    iniciarModal();
    iniciarFormulario();

    // Ano atual no rodapé
    document.querySelectorAll(".ano-atual").forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });
});
