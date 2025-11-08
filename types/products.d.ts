type  ProductRequest = {
  page: number;
  size: number;
}

type Product = {
  id: number;
  name: string;
  description: string;
  image: string;
  price: string;
  stock: number;
  is_favorite: boolean;
}