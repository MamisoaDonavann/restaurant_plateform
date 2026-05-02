// server/src/services/menu.service.ts
// Service métier pour la gestion du menu.
// Il isole l'accès aux données via Prisma.
import prisma from '../lib/prisma';

export class MenuService {
  /**
   * Récupère l'intégralité du menu avec les catégories, les plats,
   * les groupes d'options et leurs options.
   * On ne garde que les plats disponibles (available = true) pour le client.
   */
  async getFullMenu() {
    const categories = await prisma.category.findMany({
      include: {
        items: {
          where: { available: true }, // le client ne voit que les plats disponibles
          include: {
            optionGroups: {
              include: {
                options: true,
              },
            },
          },
        },
      },
      orderBy: { id: 'asc' },
    });
    return categories;
  }

  /**
   * Récupère un plat par son ID (utile plus tard pour les détails).
   */
  async getMenuItemById(id: number) {
    return prisma.menuItem.findUnique({
      where: { id },
      include: {
        category: true,
        optionGroups: {
          include: { options: true },
        },
      },
    });
  }
}

// Exporte une instance unique du service (pattern singleton simple)
export const menuService = new MenuService();
