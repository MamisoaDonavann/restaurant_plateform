// server/src/routes/menu.routes.ts
// Définition des routes pour le menu.
import { Router } from 'express';
import { menuController } from '../controllers/menu.controller';

const router = Router();

// Route pour obtenir tout le menu
router.get('/', menuController.getMenu.bind(menuController));

// Route pour obtenir un plat par son ID
router.get('/:id', menuController.getMenuItem.bind(menuController));

export default router;
