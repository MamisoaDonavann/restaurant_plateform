// client/src/hooks/useMenu.ts
import { useState, useEffect } from 'react';

// Types correspondant à ce que renvoie l'API
export interface Category {
  id: number;
  name: string;
  items: MenuItem[];
}

export interface MenuItem {
  id: number;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  available: boolean;
  optionGroups: OptionGroup[];
}

export interface OptionGroup {
  id: number;
  name: string;
  type: string; // "single" ou "multiple"
  required: boolean;
  options: Option[];
}

export interface Option {
  id: number;
  name: string;
  extraPrice: number;
}

// Hook personnalisé qui récupère le menu depuis l'API
export function useMenu() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/menu')
      .then((res) => {
        if (!res.ok) throw new Error('Erreur réseau');
        return res.json();
      })
      .then((data) => {
        setCategories(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Impossible de charger le menu.');
        setLoading(false);
      });
  }, []);

  return { categories, loading, error };
}
