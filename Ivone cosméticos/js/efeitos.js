/* =====================================================
   IVONE COSMÉTICOS - efeitos.js (jQuery + plug-in)
   Cada trecho traz um comentário "Em JS puro:" mostrando
   como o mesmo efeito seria escrito sem jQuery.

   1. Animação de entrada dos cards (fadeIn escalonado)
   2. Botão "voltar ao topo" (fadeIn/fadeOut + animate)
   3. Rolagem suave para âncoras
   4. Máscara de telefone (plug-in jQuery Mask)
   5. Envio simulado do formulário (Deferred + slideUp)
===================================================== */

// Em JS puro: document.addEventListener("DOMContentLoaded", function () { ... });
$(function () {

    /* ---------- 1. Cards aparecem em sequência ---------- */
    // Roda sempre que o script.js redesenha os cards (evento personalizado)
    // Em JS puro: document.addEventListener("produtosRenderizados", function () { ... });
    $(document).on("produtosRenderizados", function () {

        // Em JS puro: document.querySelectorAll(".produto-item").forEach(function (card, i) {
        //     card.style.opacity = 0;
        //     card.style.transition = "opacity .35s";
        //     setTimeout(function () { card.style.opacity = 1; }, i * 50);
        // });
        $(".produto-item").hide().each(function (i) {
            $(this).delay(i * 50).fadeIn(350);
        });
    });

    /* ---------- 2. Voltar ao topo ---------- */
    // Em JS puro: const topo = document.getElementById("btnTopo");
    const $topo = $("#btnTopo");

    // Em JS puro: window.addEventListener("scroll", function () {
    //     topo.style.display = window.scrollY > 400 ? "block" : "none";
    // });
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 400) { $topo.fadeIn(200); }
        else { $topo.fadeOut(200); }
    });

    // Em JS puro: topo.addEventListener("click", function () {
    //     window.scrollTo({ top: 0, behavior: "smooth" });
    // });
    $topo.on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 500);
    });

    /* ---------- 3. Rolagem suave para âncoras (#id) ---------- */
    // Em JS puro: document.querySelectorAll('a[href^="#"]') + addEventListener("click") +
    //             document.querySelector(href).scrollIntoView({ behavior: "smooth" });
    $('a[href^="#"]').not('[href="#"]').on("click", function (ev) {
        const $alvo = $(this.getAttribute("href"));
        if ($alvo.length) {
            ev.preventDefault();
            $("html, body").animate({ scrollTop: $alvo.offset().top - 70 }, 500);
        }
    });

    /* ---------- 4. Máscara de telefone (plug-in jQuery Mask) ---------- */
    // Em JS puro: seria preciso escutar o evento "input" do campo e reescrever o valor
    // com replace(/\D/g, "") + regex para inserir "(", ")" e "-". O plug-in faz isso.
    if ($.fn.mask) {
        // Celular tem 11 dígitos (9 após o DDD); fixo tem 10
        const comportamento = function (val) {
            return val.replace(/\D/g, "").length === 11 ? "(00) 00000-0000" : "(00) 0000-00009";
        };
        $("#telefone").mask(comportamento, {
            onKeyPress: function (val, e, campo, opcoes) { campo.mask(comportamento.apply({}, arguments), opcoes); }
        });
    }

    /* ---------- 5. Envio simulado (AJAX fictício) ---------- */
    // Em JS puro: document.addEventListener("formularioValido", function (e) { ... e.detail.link ... });
    $(document).on("formularioValido", function (e) {
        const $botao = $("#formContato button[type=submit]");
        const $retorno = $("#retornoForm");

        // Em JS puro: botao.disabled = true; botao.textContent = "Enviando...";
        $botao.prop("disabled", true).text("Enviando...");

        // Simula uma requisição ao servidor que demora 1 segundo
        // Em JS puro: new Promise(function (ok) { setTimeout(ok, 1000); }).then(function () { ... });
        $.Deferred(function (req) {
            setTimeout(req.resolve, 1000);
        }).done(function () {
            // Em JS puro: form.classList.add("d-none")  (sem animação de deslizar)
            $("#formContato").slideUp(400);
            // Em JS puro: retorno.querySelector("a").href = e.detail.link;
            $retorno.find("a").attr("href", e.originalEvent.detail.link);
            // Em JS puro: retorno.classList.remove("d-none");
            $retorno.hide().removeClass("d-none").fadeIn(500);
        });
    });

    // Botão "escrever outra mensagem" restaura o formulário
    $("#novaMensagem").on("click", function () {
        $("#retornoForm").fadeOut(200, function () {
            const $form = $("#formContato");
            $form[0].reset();
            $form.find(".is-valid, .is-invalid").removeClass("is-valid is-invalid");
            $form.find("button[type=submit]").prop("disabled", false).text("Enviar mensagem");
            $form.slideDown(400);
        });
    });
});