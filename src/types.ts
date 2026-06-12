export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  tags: string[];
  category: 'bakery' | 'breakfast' | 'lunch' | 'evening-preview';
  isVegan?: boolean;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
}

export interface Beer {
  id: string;
  name: string;
  type: string;
  abv: number;
  description: string;
  color: string; // Tailwind hex or class-friendly representation
  notes: string[];
}

export interface DogVisitor {
  id: string;
  name: string;
  breed: string;
  favoriteSpot: string;
  photoUrl: string;
}

export interface OpeningHour {
  day: string;
  open: number; // Hour in 24h format, e.g. 8 for 8:00
  close: number; // Hour in 24h format, e.g. 16 for 16:00
  closed: boolean;
}
