import { ProductType } from '../types/productType';

export const productData: ProductType[] = [
  {
    id: 1,
    title: 'Smartphone',
    description: 'Latest Android smartphone',
    price: 15000,
    category: 'Electronics',
    brand: 'Samsung',
    thumbnail: 'https://placehold.co/300x200',
    rating: 4.5,
    discountPercentage: 10
  },
  {
    id: 2,
    title: 'Laptop',
    description: 'High performance laptop',
    price: 55000,
    category: 'Electronics',
    brand: 'HP',
    thumbnail: 'https://placehold.co/300x200',
    rating: 4.2,
    discountPercentage: 15
  },
  {
    id: 3,
    title: 'Headphones',
    description: 'Wireless Bluetooth headphones',
    price: 2000,
    category: 'Accessories',
    brand: 'Boat',
    thumbnail: 'https://placehold.co/300x200',
    rating: 4.0,
    discountPercentage: 5
  }
];
