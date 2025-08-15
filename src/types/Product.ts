export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'men' | 'women' | 'kids' | 'accessories';
  description: string;
  sizes: string[];
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: string;
}