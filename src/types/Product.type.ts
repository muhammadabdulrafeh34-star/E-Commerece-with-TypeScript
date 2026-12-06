export type Product = {
    id : number;
    title : string;
    price : number;
    description : string;
    stock : number;
    thumbnail : string;
    images : string[];
    category : string;
};

export type ProductResponse = {
  products: Product[];
  total: number,
  skip: number,
  limit: number
};

export type CartItem = Product & {
    quantity : number;
}