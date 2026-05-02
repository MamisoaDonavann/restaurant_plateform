// server/prisma/seed.ts
// Ce script insère des données de test dans la base de données.
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Nettoyage des tables dans l'ordre inverse des dépendances pour éviter les erreurs de clés étrangères
  await prisma.orderItemOption.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.option.deleteMany();
  await prisma.optionGroup.deleteMany();
  await prisma.menuItem.deleteMany();
  await prisma.category.deleteMany();

  // Création des catégories
  const entrees = await prisma.category.create({
    data: { name: 'Entrées' },
  });
  const plats = await prisma.category.create({
    data: { name: 'Plats' },
  });
  const desserts = await prisma.category.create({
    data: { name: 'Desserts' },
  });
  const boissons = await prisma.category.create({
    data: { name: 'Boissons' },
  });

  // Création d'un plat "Burger Gourmet" avec options
  const burger = await prisma.menuItem.create({
    data: {
      name: 'Burger Gourmet',
      description: 'Pain brioché, steak 180g, cheddar, salade, tomate, sauce maison.',
      price: 12.5,
      imageUrl: 'https://placehold.co/400x300?text=Burger+Gourmet',
      available: true,
      categoryId: plats.id,
    },
  });

  // Groupe d'options "Suppléments" pour le burger
  const supplements = await prisma.optionGroup.create({
    data: {
      name: 'Suppléments',
      type: 'multiple', // Plusieurs choix possibles
      required: false,
      menuItemId: burger.id,
    },
  });

  // Options pour ce groupe
  await prisma.option.createMany({
    data: [
      { name: 'Fromage supplémentaire', extraPrice: 1.0, optionGroupId: supplements.id },
      { name: 'Bacon', extraPrice: 1.5, optionGroupId: supplements.id },
      { name: 'Avocat', extraPrice: 2.0, optionGroupId: supplements.id },
    ],
  });

  // Groupe d'options "Cuisson" (exemple single choice)
  const cuisson = await prisma.optionGroup.create({
    data: {
      name: 'Cuisson de la viande',
      type: 'single', // Un seul choix
      required: true,
      menuItemId: burger.id,
    },
  });

  await prisma.option.createMany({
    data: [
      { name: 'Saignant', extraPrice: 0, optionGroupId: cuisson.id },
      { name: 'À point', extraPrice: 0, optionGroupId: cuisson.id },
      { name: 'Bien cuit', extraPrice: 0, optionGroupId: cuisson.id },
    ],
  });

  // Autres plats sans options (pour simplifier)
  await prisma.menuItem.createMany({
    data: [
      {
        name: 'Salade César',
        description: 'Salade romaine, poulet grillé, parmesan, croûtons, sauce César.',
        price: 9.5,
        imageUrl: 'https://placehold.co/400x300?text=Salade+Cesar',
        available: true,
        categoryId: entrees.id,
      },
      {
        name: 'Pizza Margherita',
        description: 'Tomate, mozzarella, basilic.',
        price: 10.0,
        imageUrl: 'https://placehold.co/400x300?text=Pizza+Margherita',
        available: true,
        categoryId: plats.id,
      },
      {
        name: 'Tiramisu',
        description: 'Le classique italien au mascarpone et café.',
        price: 6.5,
        imageUrl: 'https://placehold.co/400x300?text=Tiramisu',
        available: true,
        categoryId: desserts.id,
      },
      {
        name: 'Limonade artisanale',
        description: 'Citron, menthe, eau pétillante.',
        price: 3.5,
        imageUrl: null,
        available: true,
        categoryId: boissons.id,
      },
    ],
  });

  console.log('✅ Données de seed insérées avec succès !');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
