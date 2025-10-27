import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const comidas = [
  {
    nome: "Pizza Margherita",
    tipo: "Italiana",
    preco: 35.0,
    descricao: "Clássica pizza italiana com molho de tomate, mussarela e manjericão fresco.",
  },
  {
    nome: "Sushi de Salmão",
    tipo: "Japonesa",
    preco: 42.0,
    descricao: "Fatias frescas de salmão sobre arroz temperado com vinagre japonês.",
  },
  {
    nome: "Hambúrguer Artesanal",
    tipo: "Americana",
    preco: 28.0,
    descricao: "Pão brioche, carne bovina 180g, queijo cheddar e molho especial da casa.",
  },
  {
    nome: "Feijoada Completa",
    tipo: "Brasileira",
    preco: 38.0,
    descricao: "Feijão preto com carnes salgadas, arroz, farofa, couve e laranja.",
  },
  {
    nome: "Tacos de Carne",
    tipo: "Mexicana",
    preco: 25.0,
    descricao: "Tortilhas crocantes recheadas com carne moída temperada e guacamole.",
  },
  {
    nome: "Pad Thai",
    tipo: "Tailandesa",
    preco: 30.0,
    descricao: "Macarrão de arroz salteado com camarão, broto de feijão, ovos e amendoim.",
  },
  {
    nome: "Lasanha Bolonhesa",
    tipo: "Italiana",
    preco: 34.0,
    descricao: "Camadas de massa, molho bolonhesa e queijo gratinado ao forno.",
  },
  {
    nome: "Moqueca Baiana",
    tipo: "Brasileira",
    preco: 40.0,
    descricao: "Peixe cozido no leite de coco, azeite de dendê e pimentões.",
  },
  {
    nome: "Curry de Frango",
    tipo: "Indiana",
    preco: 29.0,
    descricao: "Frango cozido com leite de coco, especiarias e curry suave.",
  },
  {
    nome: "Ramen Tradicional",
    tipo: "Japonesa",
    preco: 33.0,
    descricao: "Sopa de macarrão com caldo rico, carne de porco, ovo e cebolinha.",
  },
  {
    nome: "Ceviche Peruano",
    tipo: "Peruana",
    preco: 31.0,
    descricao: "Peixe branco marinado no limão com cebola roxa e pimenta dedo-de-moça.",
  },
  {
    nome: "Burrito",
    tipo: "Mexicana",
    preco: 26.0,
    descricao: "Tortilha de trigo recheada com arroz, feijão, carne e queijo.",
  },
  {
    nome: "Risoto de Cogumelos",
    tipo: "Italiana",
    preco: 32.0,
    descricao: "Arroz arbório cremoso com mix de cogumelos e parmesão.",
  },
  {
    nome: "Paella Valenciana",
    tipo: "Espanhola",
    preco: 39.0,
    descricao: "Arroz com frutos do mar, açafrão, pimentão e ervilhas.",
  },
  {
    nome: "Falafel",
    tipo: "Árabe",
    preco: 20.0,
    descricao: "Bolinhos fritos de grão-de-bico com especiarias e molho tahine.",
  },
  {
    nome: "Quiche Lorraine",
    tipo: "Francesa",
    preco: 27.0,
    descricao: "Torta salgada de creme, queijo e bacon em massa amanteigada.",
  },
  {
    nome: "Pão de Queijo",
    tipo: "Brasileira",
    preco: 8.0,
    descricao: "Bolinha de polvilho e queijo assada, crocante por fora e macia por dentro.",
  },
  {
    nome: "Acarajé",
    tipo: "Brasileira",
    preco: 22.0,
    descricao: "Bolinhos fritos de feijão-fradinho recheados com vatapá e camarão.",
  },
  {
    nome: "Shawarma de Frango",
    tipo: "Árabe",
    preco: 24.0,
    descricao: "Pão sírio recheado com frango, alface, tomate e molho de alho.",
  },
  {
    nome: "Goulash",
    tipo: "Húngara",
    preco: 30.0,
    descricao: "Ensopado de carne bovina com páprica, cebolas e batatas.",
  },
  {
    nome: "Waffle Belga",
    tipo: "Belga",
    preco: 15.0,
    descricao: "Waffle crocante servido com calda de chocolate e frutas.",
  },
  {
    nome: "Brigadeiro Gourmet",
    tipo: "Brasileira",
    preco: 6.0,
    descricao: "Doce de leite condensado e cacau com granulado belga.",
  },
  {
    nome: "Pudim de Leite",
    tipo: "Brasileira",
    preco: 10.0,
    descricao: "Sobremesa cremosa de leite condensado com calda de caramelo.",
  },
  {
    nome: "Crepe Francês",
    tipo: "Francesa",
    preco: 18.0,
    descricao: "Massa fina recheada com nutella e morangos frescos.",
  },
  {
    nome: "Empanada Argentina",
    tipo: "Argentina",
    preco: 17.0,
    descricao: "Massa recheada com carne temperada, cebola e azeitonas.",
  },
  {
    nome: "Tapioca Doce",
    tipo: "Brasileira",
    preco: 9.0,
    descricao: "Tapioca com coco ralado e leite condensado.",
  },
  {
    nome: "Arepa Venezolana",
    tipo: "Venezuelana",
    preco: 19.0,
    descricao: "Pão de milho recheado com carne mechada e queijo.",
  },
  {
    nome: "Coxinha de Frango",
    tipo: "Brasileira",
    preco: 8.0,
    descricao: "Salgado frito com recheio cremoso de frango e catupiry.",
  },
  {
    nome: "Mac and Cheese",
    tipo: "Americana",
    preco: 23.0,
    descricao: "Massa cremosa com molho de queijo cheddar e gratinada.",
  },
  {
    nome: "Hot Dog Clássico",
    tipo: "Americana",
    preco: 14.0,
    descricao: "Pão macio, salsicha e molho especial com batata palha.",
  },
  {
    nome: "Salada Caesar",
    tipo: "Internacional",
    preco: 20.0,
    descricao: "Alface, frango grelhado, croutons e molho caesar cremoso.",
  },
  {
    nome: "Churrasco",
    tipo: "Brasileira",
    preco: 45.0,
    descricao: "Cortes de carne grelhados com farofa e vinagrete.",
  },
  {
    nome: "Sopa de Cebola",
    tipo: "Francesa",
    preco: 18.0,
    descricao: "Sopa caramelizada de cebolas com queijo gratinado.",
  },
  {
    nome: "Pão Francês",
    tipo: "Francesa",
    preco: 3.0,
    descricao: "Pão crocante por fora e macio por dentro, ideal para o café da manhã.",
  },
  {
    nome: "Tiramisu",
    tipo: "Italiana",
    preco: 16.0,
    descricao: "Sobremesa com camadas de biscoito, café e creme mascarpone.",
  },
  {
    nome: "Yakissoba",
    tipo: "Chinesa",
    preco: 28.0,
    descricao: "Macarrão oriental com legumes e carne ao molho shoyu.",
  },
  {
    nome: "Frango Xadrez",
    tipo: "Chinesa",
    preco: 29.0,
    descricao: "Cubos de frango com legumes e amendoim em molho agridoce.",
  },
  {
    nome: "Pão de Mel",
    tipo: "Brasileira",
    preco: 7.0,
    descricao: "Bolo de mel com especiarias e cobertura de chocolate.",
  },
  {
    nome: "Sorvete Artesanal",
    tipo: "Internacional",
    preco: 12.0,
    descricao: "Sorvete cremoso de frutas frescas e ingredientes naturais.",
  },
  {
    nome: "Bacalhau à Brás",
    tipo: "Portuguesa",
    preco: 37.0,
    descricao: "Bacalhau desfiado com batata palha, ovos e azeitonas.",
  },
  {
    nome: "Poke Bowl",
    tipo: "Havaiana",
    preco: 34.0,
    descricao: "Tigela de arroz com peixe cru, abacate, pepino e molho shoyu.",
  },
  {
    nome: "Panqueca Americana",
    tipo: "Americana",
    preco: 15.0,
    descricao: "Panquecas fofinhas com mel e frutas vermelhas.",
  },
  {
    nome: "Kebab",
    tipo: "Turca",
    preco: 25.0,
    descricao: "Espetinho de carne grelhada servido com pão sírio e molho de iogurte.",
  },
  {
    nome: "Mousse de Chocolate",
    tipo: "Francesa",
    preco: 13.0,
    descricao: "Sobremesa leve e aerada de chocolate meio amargo.",
  },
  {
    nome: "Schnitzel",
    tipo: "Alemã",
    preco: 30.0,
    descricao: "Filé empanado e frito, acompanhado de batatas e limão.",
  },
  {
    nome: "Espaguete à Carbonara",
    tipo: "Italiana",
    preco: 33.0,
    descricao: "Massa com molho de ovos, bacon e queijo parmesão.",
  },
  {
    nome: "Chili com Carne",
    tipo: "Mexicana",
    preco: 28.0,
    descricao: "Feijão com carne moída e pimenta levemente picante.",
  },
  {
    nome: "Croissant",
    tipo: "Francesa",
    preco: 9.0,
    descricao: "Folhado amanteigado perfeito para o café da manhã.",
  },
  {
    nome: "Canelone de Ricota",
    tipo: "Italiana",
    preco: 32.0,
    descricao: "Massa recheada com ricota e espinafre, gratinada ao molho branco.",
  },
  {
    nome: "Pastel de Feira",
    tipo: "Brasileira",
    preco: 10.0,
    descricao: "Massa crocante frita com recheio de carne ou queijo.",
  },
  {
    nome: "Omelete de Queijo",
    tipo: "Internacional",
    preco: 14.0,
    descricao: "Ovos batidos com queijo derretido e temperos leves.",
  },
];

async function main() {
  console.log("🌱 Inserindo comidas...");
  
  await prisma.comidas.deleteMany();
  console.log('Registro deletado');

  const result = await prisma.comidas.createMany({
    data: comidas,
    slipDuplicates: true,
  })

  console.log('Seed concluido')

  main ()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })

  .finally(async () => {
    await prisma.$disconnect();
  });
}
