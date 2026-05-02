// client/src/components/MenuItemCard.tsx
// Carte représentant un plat dans le menu.
import type { MenuItem } from '../hooks/useMenu';

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void; // callback pour le futur panier
}

export default function MenuItemCard({ item, onAddToCart }: MenuItemCardProps) {
  // Gestion d'une image par défaut si imageUrl est null
  const imageSrc = item.imageUrl || 'https://placehold.co/400x300?text=Pas+d%27image';

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col transition-transform hover:scale-105">
      {/* Image du plat avec un ratio fixe */}
      <div className="w-full h-48 bg-gray-200">
        <img
          src={imageSrc}
          alt={item.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Contenu textuel */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
        <p className="text-sm text-gray-600 flex-grow">
          {item.description || 'Aucune description'}
        </p>

        {/* Prix et bouton */}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-semibold text-green-700">
            {item.price.toFixed(2)} €
          </span>
          <button
            onClick={() => onAddToCart(item)}
            className="px-4 py-2 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 active:bg-green-800 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
            aria-label={`Ajouter ${item.name} au panier`}
          >
            + Ajouter
          </button>
        </div>
      </div>
    </div>
  );
}
