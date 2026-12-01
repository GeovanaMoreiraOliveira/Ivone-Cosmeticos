
/*
 * IVONE COSMÉTICOS
 * Recorte automático de fundos brancos e quase brancos.
 *
 * O script:
 * - Processa as fotos dos cards de produtos.
 * - Processa a foto do modal Ver detalhes.
 * - Mantém áreas brancas que não estejam conectadas às bordas.
 * - Não altera os arquivos originais da pasta img.
 */

(() => {
    'use strict';

    const seletor = '.produto-card img, #modalProduto #modalImg';

    const processadas = new WeakMap();

    function ehFundoClaro(r, g, b) {
        const menor = Math.min(r, g, b);
        const maior = Math.max(r, g, b);

        return menor >= 218 && (maior - menor) <= 34;
    }

    function removerFundo(img) {
        if (!img || !img.complete) return;
        if (!img.naturalWidth || !img.naturalHeight) return;

        const origem = img.currentSrc || img.src;

        if (!origem || origem.startsWith('data:image/gif')) return;
        if (processadas.get(img) === origem) return;

        if (
            img.dataset.fundoProcessado === 'true' &&
            img.dataset.srcOriginal === origem
        ) {
            return;
        }

        const maxDimensao = 1500;

        const escala = Math.min(
            1,
            maxDimensao / Math.max(img.naturalWidth, img.naturalHeight)
        );

        const largura = Math.max(
            1,
            Math.round(img.naturalWidth * escala)
        );

        const altura = Math.max(
            1,
            Math.round(img.naturalHeight * escala)
        );

        const canvas = document.createElement('canvas');

        canvas.width = largura;
        canvas.height = altura;

        const contexto = canvas.getContext('2d', {
            willReadFrequently: true
        });

        if (!contexto) return;

        try {
            contexto.drawImage(img, 0, 0, largura, altura);

            const imagem = contexto.getImageData(
                0,
                0,
                largura,
                altura
            );

            const pixels = imagem.data;
            const total = largura * altura;

            const fila = new Uint32Array(total);
            const visitado = new Uint8Array(total);

            let inicio = 0;
            let fim = 0;

            function adicionar(indice) {
                if (visitado[indice]) return;

                visitado[indice] = 1;

                const p = indice * 4;

                if (pixels[p + 3] === 0) return;

                if (
                    !ehFundoClaro(
                        pixels[p],
                        pixels[p + 1],
                        pixels[p + 2]
                    )
                ) {
                    return;
                }

                fila[fim++] = indice;
            }

            /*
             * Começa pelas quatro bordas.
             * Assim, o algoritmo não remove áreas brancas
             * isoladas dentro do próprio produto.
             */

            for (let x = 0; x < largura; x++) {
                adicionar(x);
                adicionar((altura - 1) * largura + x);
            }

            for (let y = 0; y < altura; y++) {
                adicionar(y * largura);
                adicionar(y * largura + largura - 1);
            }

            /*
             * Percorre os pixels claros conectados às bordas.
             */

            while (inicio < fim) {
                const indice = fila[inicio++];

                const p = indice * 4;

                pixels[p + 3] = 0;

                const x = indice % largura;
                const y = (indice / largura) | 0;

                if (x > 0) {
                    adicionar(indice - 1);
                }

                if (x < largura - 1) {
                    adicionar(indice + 1);
                }

                if (y > 0) {
                    adicionar(indice - largura);
                }

                if (y < altura - 1) {
                    adicionar(indice + largura);
                }
            }

            contexto.putImageData(imagem, 0, 0);

            const png = canvas.toDataURL('image/png');

            img.dataset.srcOriginal = origem;
            img.dataset.srcProcessada = png;
            img.dataset.fundoProcessado = 'true';

            processadas.set(img, origem);

            img.src = png;

        } catch (erro) {
            /*
             * Se a imagem vier de outro domínio sem permissão
             * CORS, mantém a fotografia original.
             */

            console.warn(
                'Ivone Cosméticos: não foi possível recortar esta imagem automaticamente.',
                erro
            );
        }
    }

    function observarImagem(img) {
        if (!(img instanceof HTMLImageElement)) return;

        const origem = img.currentSrc || img.src;

        if (
            img.dataset.fundoProcessado === 'true' &&
            img.dataset.srcProcessada === origem
        ) {
            return;
        }

        if (
            img.dataset.fundoProcessado === 'true' &&
            img.dataset.srcOriginal !== origem
        ) {
            delete img.dataset.fundoProcessado;
            delete img.dataset.srcProcessada;
        }

        if (img.complete) {
            removerFundo(img);
        } else {
            img.addEventListener(
                'load',
                () => removerFundo(img),
                { once: true }
            );
        }
    }

    function varrer(no) {
        if (!(no instanceof Element)) return;

        if (no.matches(seletor)) {
            observarImagem(no);
        }

        no.querySelectorAll(seletor).forEach(observarImagem);
    }

    function iniciar() {
        document.querySelectorAll(seletor).forEach(observarImagem);

        const observador = new MutationObserver(mudancas => {
            for (const mudanca of mudancas) {
                if (mudanca.type === 'childList') {
                    mudanca.addedNodes.forEach(no => {
                        if (no instanceof Element) {
                            varrer(no);
                        }
                    });
                }

                if (
                    mudanca.type === 'attributes' &&
                    mudanca.target instanceof HTMLImageElement
                ) {
                    observarImagem(mudanca.target);
                }
            }
        });

        observador.observe(document.body, {
            subtree: true,
            childList: true,
            attributes: true,
            attributeFilter: ['src']
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            iniciar,
            { once: true }
        );
    } else {
        iniciar();
    }
})();
