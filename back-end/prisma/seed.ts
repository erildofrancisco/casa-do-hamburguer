import { prisma } from "../src/db.js";

const products = [
  {
    id: "c35e1e8a-a9f8-4e31-bdb3-111111111111",
    name: "Clássico da Casa",
    description: "Hambúrguer artesanal, queijo cheddar, alface e molho especial.",
    price: 2500,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    category: "Hamburguers",
  },
  {
    id: "c35e1e8a-a9f8-4e31-bdb3-222222222222",
    name: "Bacon Supremo",
    description: "Hambúrguer grelhado, bacon crocante, queijo e cebola caramelizada.",
    price: 3200,
    image:
      "https://images.unsplash.com/photo-1553979459-d2229ba7433a?auto=format&fit=crop&w=800&q=80",
    category: "Hamburguers",
  },
  {
    id: "c35e1e8a-a9f8-4e31-bdb3-333333333333",
    name: "Duplo Cheddar",
    description: "Dois hambúrgueres suculentos com cheddar cremoso no pão brioche.",
    price: 3800,
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80",
    category: "Hamburguers",
  },
  {
    id: "c35e1e8a-a9f8-4e31-bdb3-444444444444",
    name: "Limonada Fresca",
    description: "Limonada natural, feita na hora e servida bem gelada.",
    price: 800,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=800&q=80",
    category: "Bebidas",
  },
  {
    id: "c35e1e8a-a9f8-4e31-bdb3-555555555555",
    name: "Milkshake de Chocolate",
    description: "Milkshake cremoso de chocolate com cobertura especial.",
    price: 1500,
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80",
    category: "Bebidas",
  },
  {
    id: "c35e1e8a-a9f8-4e31-bdb3-666666666666",
    name: "Refrigerante",
    description: "Refrigerante gelado, perfeito para acompanhar o seu pedido.",
    price: 600,
    image:
      "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=800&q=80",
    category: "Bebidas",
  },
  {
    id: "c35e1e8a-a9f8-4e31-bdb3-777777777777",
    name: "Batata Frita",
    description: "Batatas douradas e crocantes, temperadas na medida certa.",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1573088416128-1a0b7f3b39a9?auto=format&fit=crop&w=800&q=80",
    category: "Porções",
  },
  {
    id: "c35e1e8a-a9f8-4e31-bdb3-888888888888",
    name: "Onion Rings",
    description: "Anéis de cebola empanados, crocantes por fora e macios por dentro.",
    price: 1400,
    image:
      "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=800&q=80",
    category: "Porções",
  },
  {
    id: "c35e1e8a-a9f8-4e31-bdb3-999999999999",
    name: "Nuggets de Frango",
    description: "Nuggets dourados servidos com molho da casa.",
    price: 1600,
    image:
      "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    category: "Porções",
  },
];

try {
  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      create: product,
      update: product,
    });
  }

  console.log(`${products.length} produtos de exemplo inseridos ou atualizados.`);
} finally {
  await prisma.$disconnect();
}
