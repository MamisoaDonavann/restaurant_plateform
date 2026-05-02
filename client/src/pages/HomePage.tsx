// client/src/pages/HomePage.tsx
// Page d'accueil affichant le menu complet du restaurant.
import { useMenu } from '../hooks/useMenu';
import type { Category } from '../hooks/useMenu'; // si tu en as besoin
import MenuItemCard from '../components/MenuItemCard';

export default function HomePage() {
  const { categories, loading, error } = useMenu();

  // Callback temporaire pour le bouton "Ajouter"
  const handleAddToCart = (item: any) => {
    alert(`Ajouté au panier : ${item.name} (fonctionnalité à venir)`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-xl">Chargement du menu...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-500 text-xl">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">
        Notre Menu
      </h1>

      {/* Une section par catégorie */}
      {categories.map((category) => (
        <section key={category.id} className="mb-12">
          <h2 className="text-2xl font-bold text-green-800 mb-4 border-b-2 border-green-200 pb-2">
            {category.name}
          </h2>

          {/* Grille responsive : 1 colonne sur mobile, 2-3 sur écrans larges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.items.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          {/* Message si la catégorie est vide */}
          {category.items.length === 0 && (
            <p className="text-gray-500 italic">Aucun plat disponible dans cette catégorie pour le moment.</p>
          )}
        </section>
      ))}
    </div>
  );
}
