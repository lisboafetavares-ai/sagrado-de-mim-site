// Fonte única dos produtos da loja (usada por loja.html, checkout e painel).
// Para colocar foto real: salvar em assets/produtos/ e preencher "img" (ex.: "assets/produtos/home-spray-500.jpg").
// Produto com "limitado": true não vira sob encomenda: quando o estoque zera, aparece como esgotado.
// Produtos com o mesmo "grupo" aparecem num anúncio só na loja, com escolha de tamanho ("variante").
// Produto com "preco": null fica escondido na loja até ter preço.
// Produto com "oculto": true fica fora da loja (não está disponível no momento); para voltar, apague o "oculto".
// O estoque NÃO fica aqui: fica na tabela "stock" do Supabase.

// Aromas de Home Spray e Difusor (lista geral)
const AROMAS = ["Bamboo Trouss", "Nerolia Vetiver", "Incenso Spicy", "Lavanda", "Verbena", "Herbeus", "Maison Vert", "Bobo & Jabuticaba", "Alecrim"];

const AROMAS_HIDRATANTE = ["Aveia e Mel", "Chá Branco", "Mademoiselle", "Rosa Chá"];
const AROMAS_SABONETE = ["Alecrim Blanc", "Rosa Mosqueta", "Algas", "Chá Verde"];
const AROMAS_LIQUIDO_ESPUMA = ["Rosas Brancas"];
const AROMAS_SABONETE_LIQUIDO = ["Rosas Brancas", "Erva Doce"];
const AROMAS_VELAS = ["Lavandin", "Flor de Cerejeira", "Spicy Incense", "Folhas & Bamboo", "Caramelo", "Chocolate", "Canela"];
const AROMAS_LENCOL = ["Chá Branco", "Bamboo Dreams", "Lavanda", "Flor de Cerejeira"];
const AROMAS_BODY_SPLASH = ["Dreams", "Lavanda", "Rosa & Lichia", "Imaginato"];
const AROMAS_SHIMMER = ["Madamme Magnólia", "Madamme Rosa"];
const AROMAS_NEUTRALIZADOR = ["Capim Limão", "Bamboo Trouss", "Amazônia"];
const AROMAS_PASSA_FACIL = ["Confort Home"];

// Lista de aromas de cada produto: usa "aromas" do produto se tiver, senão a lista geral AROMAS.
function aromasDe(p) {
  if (!p || !p.aroma) return [];
  return p.aromas || AROMAS;
}

const PRODUTOS = [
  // Casa & Ambiente
  {"id": "difusor-250", "grupo": "difusor", "grupoNome": "Difusor de Varetas", "variante": "Difusor 250ml", "cat": "Perfumaria & Ambiente", "nome": "Difusor de Varetas", "tamanho": "250ml", "preco": 168.5, "aroma": true, "img": "assets/produtos/difusor-bamboo-2.jpg", "fotos": ["assets/produtos/difusor-bamboo-2.jpg", "assets/produtos/difusor-bamboo-1.jpg", "assets/produtos/difusor-bamboo-3.jpg", "assets/produtos/difusor-lilas.jpg", "assets/produtos/difusor-cristais.jpg", "assets/produtos/difusor-varetas-opcoes.jpg", "assets/produtos/difusor-quadrado.jpg", "assets/produtos/difusor.jpg"], "varetas": true},
  {"id": "refil-500", "grupo": "difusor", "grupoNome": "Difusor de Varetas", "variante": "Refil 500ml", "cat": "Perfumaria & Ambiente", "nome": "Refil de Difusor de Varetas", "tamanho": "500ml", "preco": 175.0, "aroma": true, "img": null},
  {"id": "refil-1l", "grupo": "difusor", "grupoNome": "Difusor de Varetas", "variante": "Refil 1L", "cat": "Perfumaria & Ambiente", "nome": "Refil de Difusor de Varetas", "tamanho": "1L", "preco": 346.9, "aroma": true, "img": null},
  {"id": "home-spray-250", "grupo": "home-spray", "grupoNome": "Home Spray", "variante": "250ml", "cat": "Perfumaria & Ambiente", "nome": "Home Spray", "tamanho": "250ml", "preco": 45.0, "aroma": true, "img": "assets/produtos/home-spray-bamboo-250.jpg", "fotos": ["assets/produtos/home-spray-bamboo-250.jpg", "assets/produtos/home-spray-bamboo.jpg", "assets/produtos/home-spray.jpg"]},
  {"id": "home-spray-500", "grupo": "home-spray", "grupoNome": "Home Spray", "variante": "500ml", "cat": "Perfumaria & Ambiente", "nome": "Home Spray", "tamanho": "500ml", "preco": 85.0, "aroma": true, "img": "assets/produtos/home-spray-bamboo.jpg", "fotos": ["assets/produtos/home-spray-bamboo.jpg", "assets/produtos/home-spray.jpg"]},
  {"id": "agua-lencol", "cat": "Perfumaria & Ambiente", "nome": "Água para Lençol", "tamanho": "250ml", "preco": null, "aroma": true, "aromas": AROMAS_LENCOL, "img": "assets/kits/agua-lencol.jpg"},
  {"id": "neutralizador-70", "cat": "Perfumaria & Ambiente", "nome": "Neutralizador de Odores", "tamanho": "70ml", "preco": 29.9, "aroma": true, "aromas": AROMAS_NEUTRALIZADOR, "img": null},
  {"id": "passa-facil", "cat": "Perfumaria & Ambiente", "nome": "Passa Fácil", "tamanho": "", "preco": 29.9, "aroma": true, "aromas": AROMAS_PASSA_FACIL, "img": null},
  {"id": "vela-p", "grupo": "vela", "grupoNome": "Vela na Latinha", "variante": "Pequena", "cat": "Perfumaria & Ambiente", "nome": "Vela na Latinha — Pequena", "tamanho": "", "preco": 35.0, "aroma": true, "aromas": AROMAS_VELAS, "img": "assets/kits/vela.jpg"},
  {"id": "vela-g", "grupo": "vela", "grupoNome": "Vela na Latinha", "variante": "Grande", "cat": "Perfumaria & Ambiente", "nome": "Vela na Latinha — Grande", "tamanho": "", "preco": 70.0, "aroma": true, "aromas": AROMAS_VELAS, "img": "assets/kits/vela.jpg"},
  {"id": "kit-lavabo", "cat": "Perfumaria & Ambiente", "nome": "Kit Lavabo", "tamanho": "Difusor + Sabonete Líquido", "preco": null, "aroma": true, "img": "assets/produtos/kit-lavabo.jpg"},
  {"id": "aromatizador-100", "cat": "Perfumaria & Ambiente", "nome": "Aromatizador de Ambientes", "tamanho": "100ml", "preco": 26.9, "aroma": true, "oculto": true, "img": null},

  // Perfumes (perfume só personalizado, pelo quiz)
  {"id": "body-splash-250", "cat": "Perfumaria Pessoal", "nome": "Body Splash", "tamanho": "250ml", "preco": 89.9, "aroma": true, "aromas": AROMAS_BODY_SPLASH, "img": null},
  {"id": "body-shimmer-225", "cat": "Perfumaria Pessoal", "nome": "Body Shimmer", "tamanho": "225ml", "preco": null, "aroma": true, "aromas": AROMAS_SHIMMER, "img": null},
  {"id": "perfume-cabelo-40", "cat": "Perfumaria Pessoal", "nome": "Perfume para Cabelos", "tamanho": "40ml", "preco": 44.9, "aroma": true, "oculto": true, "img": null},

  // Corpo
  {"id": "hidratante-250", "grupo": "hidratante", "grupoNome": "Hidratante Corporal", "variante": "250ml", "cat": "Corpo", "nome": "Hidratante Corporal", "tamanho": "250ml", "preco": 79.9, "aroma": true, "oculto": true, "aromas": AROMAS_HIDRATANTE, "img": null},
  {"id": "hidratante-moldura-300", "grupo": "hidratante", "grupoNome": "Hidratante Corporal", "variante": "300g · pote Moldura", "cat": "Corpo", "nome": "Hidratante Corporal", "tamanho": "300g · pote Moldura", "preco": 129.9, "aroma": true, "aromas": AROMAS_HIDRATANTE, "img": "assets/produtos/hidratante.jpg"},
  {"id": "manteiga-200", "cat": "Corpo", "nome": "Manteiga Corporal", "tamanho": "200g", "preco": 149.9, "aroma": true, "oculto": true, "img": null},
  {"id": "creme-pes-100", "cat": "Corpo", "nome": "Creme para Tratamento dos Pés", "tamanho": "100ml", "preco": 89.9, "aroma": true, "oculto": true, "img": null},

  // Banho & Facial
  {"id": "sabonete-fatia-125", "cat": "Banho & Facial", "nome": "Sabonete Fatia", "tamanho": "125g", "preco": 32.0, "aroma": true, "aromas": AROMAS_SABONETE, "img": "assets/produtos/sabonete-fatia.jpg"},
  {"id": "sabonete-gel-250", "cat": "Banho & Facial", "nome": "Sabonete Líquido", "tamanho": "250ml", "preco": 123.6, "aroma": true, "aromas": AROMAS_SABONETE_LIQUIDO, "img": "assets/produtos/sabonete-liquido.jpg", "fotos": ["assets/produtos/sabonete-liquido.jpg", "assets/produtos/sabonete-liquido-erva-doce.jpg", "assets/produtos/erva-doce-dupla.jpg", "assets/produtos/erva-doce-linha.jpg"]},
  {"id": "espuma-facial-70", "cat": "Banho & Facial", "nome": "Espuma de Limpeza Facial", "tamanho": "70ml", "preco": 62.0, "aroma": true, "aromas": AROMAS_LIQUIDO_ESPUMA, "img": null},

  // Natal 2026 — aparecem só na página natal.html (oculto na loja). São peças únicas:
  // a quantidade disponível de cada kit é definida no painel (Estoque). Quantidade 0 = esgotado.
  {"id": "natal-spa-sensorial", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Kit Spa Sensorial", "tamanho": "Tina de madeira", "preco": 189.0, "itens": ["Sabonete líquido", "Spray energético", "Sais de banho", "Vela na lata", "Bucha de banho", "Tina de madeira"], "nota": "Chá de Laranjeira com óleo essencial", "img": "assets/natal/spa-tina-1.jpg", "fotos": ["assets/natal/spa-tina-1.jpg", "assets/natal/spa-tina-2.jpg", "assets/natal/spa-tina-3.jpg", "assets/natal/spa-vela.jpg", "assets/natal/spa-sais.jpg", "assets/natal/spa-sabonete.jpg", "assets/natal/spa-spray.jpg"]},
  {"id": "natal-cesto-natural", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Kit Natural", "tamanho": "Tina de madeira", "preco": 199.0, "itens": ["2 sabonetes em barra", "Sais de banho em pote de vidro com colher", "Home spray", "Vela na lata", "Saquinho para sabonete", "Tina de madeira"], "img": "assets/natal/natural-1.jpg", "fotos": ["assets/natal/natural-1.jpg", "assets/natal/natural-2.jpg", "assets/natal/natural-3.jpg"]},
  {"id": "natal-aromatizador", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Kit Aromatizador de Ambientes", "tamanho": "Caixa de Natal + sacola", "preco": 159.0, "itens": ["Home spray", "Difusor de aromas com varetas", "Caixa de Natal", "Sacola de presente"], "img": "assets/natal/aromatizador-1.jpg", "fotos": ["assets/natal/aromatizador-1.jpg", "assets/natal/aromatizador-2.jpg"]},
  {"id": "natal-edicao-prata", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Kit Edição Limitada Prata", "tamanho": "Caixa de Natal + sacola", "preco": 149.0, "itens": ["Sabonete líquido", "Aromatizador de ambientes", "Caixa de Natal com laço", "Sacola de presente"], "img": "assets/natal/prata-1.jpg", "fotos": ["assets/natal/prata-1.jpg", "assets/natal/prata-2.jpg", "assets/natal/prata-3.jpg"]},
  {"id": "natal-difusor-dourado", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Difusor Dourado", "tamanho": "Com caixa de Natal", "preco": 99.0, "itens": ["Difusor de ambientes com varetas", "Caixa de Natal"], "img": "assets/natal/difusor-dourado-1.jpg", "fotos": ["assets/natal/difusor-dourado-1.jpg", "assets/natal/difusor-dourado-2.jpg"]},
  {"id": "natal-champagne-dupla", "grupo": "natal-champagne", "grupoNome": "Champagne Toast", "variante": "Sais + Sabonete", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Champagne Toast — Sais + Sabonete", "tamanho": "Edição limitada", "preco": 185.0, "itens": ["Sais de banho em pote com colher", "Sabonete líquido"], "img": "assets/natal/champagne-1.jpg", "fotos": ["assets/natal/champagne-1.jpg", "assets/natal/champagne-sais.jpg"]},
  {"id": "natal-champagne-sais", "grupo": "natal-champagne", "grupoNome": "Champagne Toast", "variante": "Só os sais", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Champagne Toast — Sais de Banho", "tamanho": "Edição limitada", "preco": 69.0, "itens": ["Sais de banho em pote com colher"], "img": "assets/natal/champagne-sais.jpg"},
  {"id": "natal-champagne-sabonete", "grupo": "natal-champagne", "grupoNome": "Champagne Toast", "variante": "Só o sabonete", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Champagne Toast — Sabonete Líquido", "tamanho": "Edição limitada", "preco": 129.0, "itens": ["Sabonete líquido"], "img": "assets/natal/champagne-1.jpg"},
  {"id": "natal-banho-hexagonal", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Kit Banho Caixinha", "tamanho": "Caixa hexagonal de madeira", "preco": 109.0, "itens": ["Sais de banho em pote", "Vela na lata", "Sabonete em barra", "Sabonete massageador", "Saquinho para sabonete"], "img": "assets/natal/hexagonal-1.jpg", "fotos": ["assets/natal/hexagonal-1.jpg"]},
  {"id": "natal-spa-mini", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Mini Spa Sensorial", "tamanho": "Com sacola kraft", "preco": 89.0, "itens": ["Sabonete líquido", "Sais de banho", "Sacola de presente"], "nota": "Chá de Laranjeira com óleo essencial", "img": "assets/natal/spa-mini-1.jpg", "fotos": ["assets/natal/spa-mini-1.jpg", "assets/natal/spa-mini-2.jpg", "assets/natal/spa-sacola.jpg"]},
  {"id": "natal-oval-dourado", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Kit Dourado", "fotoInteira": true, "tamanho": "Frascos ovais com tampa dourada", "preco": 269.0, "itens": ["Sabonete líquido", "Difusor de ambientes", "Varetas com pedrinhas decorativas"], "img": "assets/natal/oval-dourado-1.jpg", "fotos": ["assets/natal/oval-dourado-1.jpg", "assets/natal/oval-dourado-2.jpg"]},
  {"id": "natal-sache-perfume", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Sachê Florido + Perfume de Bolsa", "tamanho": "Sachê de tecido com flores", "preco": 75.0, "itens": ["Sachê perfumado de tecido com flores", "Perfume de bolsa 10ml"], "img": "assets/natal/sache-perfume-1.jpg", "fotos": ["assets/natal/sache-perfume-1.jpg"]},
  {"id": "natal-spa-caixa", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Kit Spa Sensorial na Caixa", "tamanho": "Caixa kraft com visor", "preco": 199.0, "itens": ["2 sabonetes faciais", "Spray energético", "Sais de banho em pote de vidro", "Vela aromática em pote com tampa", "Saquinho para sabonete"], "nota": "Chá de Laranjeira e Chá de Cidreira", "img": "assets/natal/spa-caixa-1.jpg", "fotos": ["assets/natal/spa-caixa-1.jpg"]},
  {"id": "natal-tina-rosas", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Tina de Sabonetes de Rosa", "tamanho": "Tina de madeira", "preco": 139.0, "itens": ["8 sabonetes artesanais em formato de rosa", "Tina de madeira"], "img": "assets/natal/tina-rosas-1.jpg", "fotos": ["assets/natal/tina-rosas-1.jpg", "assets/natal/tina-rosas-2.jpg"]},
  {"id": "natal-caixinha-rosas", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Caixinha de Sabonetes de Rosas", "tamanho": "Bandeja de madeira", "preco": 69.0, "itens": ["4 sabonetes artesanais (rosas e corações)", "Bandeja de madeira"], "img": "assets/natal/caixinha-rosas-1.jpg", "fotos": ["assets/natal/caixinha-rosas-1.jpg"]},
  {"id": "natal-vela-buque", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Vela Buquê de Flores", "tamanho": "Com base de madeira", "preco": 119.0, "itens": ["Vela aromática em formato de buquê", "Base de madeira com laço de ráfia"], "img": "assets/natal/vela-buque-1.jpg", "fotos": ["assets/natal/vela-buque-1.jpg", "assets/natal/vela-buque-2.jpg"]},
  {"id": "natal-vela-peonia", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Vela Peônia", "tamanho": "Pote de vidro canelado com tampa", "preco": 99.0, "itens": ["Vela aromática em formato de peônia", "Pote de vidro canelado com tampa e laço"], "img": "assets/natal/vela-peonia-1.jpg", "fotos": ["assets/natal/vela-peonia-1.jpg"]},
  {"id": "natal-vela-cupula", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Vela Rosa na Cúpula", "tamanho": "Copo e cúpula de vidro", "preco": 89.0, "itens": ["Vela aromática em formato de rosa", "Cúpula de vidro com laço"], "img": "assets/natal/vela-cupula-1.jpg", "fotos": ["assets/natal/vela-cupula-1.jpg", "assets/natal/vela-cupula-2.jpg", "assets/natal/vela-cupula-3.jpg"]},
  {"id": "natal-vela-presente", "cat": "Natal", "natal": true, "oculto": true, "limitado": true, "aroma": false, "nome": "Vela na Lata para Presente", "tamanho": "Embalada com laço", "preco": 55.0, "itens": ["Vela aromática na lata estampada", "Embalagem de presente com laço"], "img": "assets/natal/vela-presente-1.jpg", "fotos": ["assets/natal/vela-presente-1.jpg"]},

  // Edição limitada
  {"id": "caixa-misteriosa", "cat": "Edição limitada", "nome": "Caixa Misteriosa", "tamanho": "Blind box de produtos", "preco": 250.0, "aroma": false, "limitado": true, "img": null}
];

// Black Friday (ver blackfriday.js)
if (typeof bfAplicarProdutos === "function") bfAplicarProdutos(PRODUTOS);
