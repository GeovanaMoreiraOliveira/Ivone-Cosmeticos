/* =====================================================
   DADOS DOS PRODUTOS
   Fonte única de informação do catálogo. As páginas
   montam os cards a partir desta lista (js/script.js).
   destaque: true -> aparece também na página inicial
===================================================== */
const PRODUTOS = [
    // ---------- NATURA ----------
    { id: 1, marca: "Natura", nome: "Sabonete Puro Vegetal Tododia Macadâmia", preco: 34.90, img: "sabonete-macadamia.jpg",
      desc: "Sabonete vegetal com fragrância de macadâmia, ideal para deixar a pele limpa e perfumada.", destaque: true },
    { id: 2, marca: "Natura", nome: "Corretivo Cobertura Extrema 24h Una", preco: 49.90, img: "corretivo-una.jpg",
      desc: "Corretivo de alta cobertura para uma aparência uniforme e acabamento confortável." },
    { id: 3, marca: "Natura", nome: "Desodorante Colônia Kaiak Clássico Masculino 100ml", preco: 149.90, img: "kaiak-classico.jpg",
      desc: "Fragrância masculina marcante e refrescante para o dia a dia.", destaque: true },
    { id: 4, marca: "Natura", nome: "Deo Colônia Natura Homem Tradicional 100ml", preco: 139.90, img: "natura-homem.jpg",
      desc: "Fragrância masculina clássica, elegante e marcante." },
    { id: 5, marca: "Natura", nome: "Hidratante para o Corpo Ekos Andiroba 400ml", preco: 79.90, img: "ekos-andiroba.jpg",
      desc: "Hidratante corporal com textura cremosa para deixar a pele macia e hidratada." },

    // ---------- O BOTICÁRIO ----------
    { id: 6, marca: "O Boticário", nome: "Egeo Spicy Vibe Desodorante Colônia 90ml", preco: 164.90, img: "egeo-spicy-vibe.jpg",
      desc: "Fragrância envolvente e marcante para quem gosta de presença.", destaque: true },
    { id: 7, marca: "O Boticário", nome: "Floratta My Blue Desodorante Colônia 75ml", preco: 144.90, img: "floratta-my-blue.jpg",
      desc: "Fragrância delicada e feminina para momentos especiais." },
    { id: 8, marca: "O Boticário", nome: "Floratta Red Desodorante Colônia 75ml", preco: 144.90, img: "floratta-red.jpg",
      desc: "Fragrância feminina marcante, envolvente e sofisticada.", destaque: true },
    { id: 9, marca: "O Boticário", nome: "Malbec Desodorante Colônia 100ml", preco: 189.90, img: "malbec.jpg",
      desc: "Fragrância masculina sofisticada e marcante." },
    { id: 10, marca: "O Boticário", nome: "Creme Acetinado Hidratante Desodorante Corporal Lily 250g", preco: 259.90, img: "lily-creme.jpg",
      desc: "Hidratante corporal com textura acetinada e fragrância sofisticada." },

    // ---------- AVON ----------
    { id: 11, marca: "Avon", nome: "Desodorante Antitranspirante Roll-On On Duty 48h", preco: 11.49, img: "on-duty.jpg",
      desc: "Proteção antitranspirante para o dia a dia." },
    { id: 12, marca: "Avon", nome: "Corretivo Líquido Power Stay", preco: 16.12, img: "corretivo-power-stay.jpg",
      desc: "Corretivo líquido de longa duração para uma cobertura uniforme." },
    { id: 13, marca: "Avon", nome: "Creme Facial Renew Rejuvenescedor Noite 50g", preco: 69.90, img: "renew-noite.jpg",
      desc: "Creme facial desenvolvido para os cuidados da pele durante a noite.", destaque: true },
    { id: 14, marca: "Avon", nome: "Colônia Desodorante Far Away 50ml", preco: 94.90, img: "far-away.jpg",
      desc: "Fragrância feminina clássica, marcante e envolvente." },
    { id: 15, marca: "Avon", nome: "Máscara para Cílios Incolor Color Trend", preco: 21.90, img: "mascara-color-trend.jpg",
      desc: "Máscara incolor para cílios, ideal para um acabamento natural." },

    // ---------- EUDORA ----------
    { id: 16, marca: "Eudora", nome: "Shampoo Siàge Liso Intenso 250ml", preco: 49.99, img: "siage-liso-intenso.jpg",
      desc: "Shampoo para cuidados dos cabelos com proposta de efeito liso intenso." },
    { id: 17, marca: "Eudora", nome: "Kit Siàge Nutri Rosé (Shampoo + Condicionador)", preco: 79.99, img: "siage-nutri-rose.jpg",
      desc: "Kit com shampoo e condicionador para a rotina de cuidados dos cabelos.", destaque: true },
    { id: 18, marca: "Eudora", nome: "Club 6 Exclusive Desodorante Colônia 95ml", preco: 99.90, img: "club-6-exclusive.jpg",
      desc: "Fragrância masculina elegante e marcante." },
    { id: 19, marca: "Eudora", nome: "La Victorie Intense Eau de Parfum 75ml", preco: 199.89, img: "la-victorie-intense.jpg",
      desc: "Perfume sofisticado e intenso para ocasiões especiais.", destaque: true },
    { id: 20, marca: "Eudora", nome: "Batom Matte Make Me Kiss Me", preco: 34.40, img: "batom-make-me.jpg",
      desc: "Batom com acabamento matte para completar a maquiagem.", destaque: true }
];

// Número do WhatsApp da loja (DDI + DDD + número)
const WHATSAPP = "5562993803732";