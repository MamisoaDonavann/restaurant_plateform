// server/src/controllers/menu.controller.ts
// Contrôleur pour les routes liées au menu.
import { Request, Response } from 'express';
import { menuService } from '../services/menu.service';

export class MenuController {
  /**
   * GET /api/menu
   * Renvoie tout le menu (catégories + plats disponibles).
   */
  async getMenu(req: Request, res: Response) {
    try {
      const menu = await menuService.getFullMenu();
      res.json(menu);
    } catch (error) {
      console.error('Erreur lors de la récupération du menu :', error);
      res.status(500).json({ error: 'Impossible de récupérer le menu.' });
    }
  }

  /**
   * GET /api/menu/:id
   * Renvoie un plat spécifique avec ses options (pour une fiche produit détaillée).
   */
  async getMenuItem(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ error: 'ID invalide.' });
      }
      const item = await menuService.getMenuItemById(id);
      if (!item) {
        return res.status(404).json({ error: 'Plat non trouvé.' });
      }
      res.json(item);
    } catch (error) {
      console.error('Erreur récupération plat :', error);
      res.status(500).json({ error: 'Erreur serveur.' });
    }
  }
}

export const menuController = new MenuController();
