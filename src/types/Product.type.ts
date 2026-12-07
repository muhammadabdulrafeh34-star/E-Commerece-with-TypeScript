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

export type orderItem = {
  id: number;
  title: string;
  price: number;
  quantity: number;
};

export type Order = {
 orderId: string;
 items: orderItem[];
 totalAmount: number;
 orderDate: string;
 costumerName: string; 
}