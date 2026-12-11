import type { JSX } from "react/jsx-runtime";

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
 map(arg0: (item: { title: string; }) => JSX.Element): import("react").ReactNode;
 orderId: number;
 customer: customer;
 items: CartItem[];
 total: number;
 date: string;
}

export type customer = {
  fullName: string;
  email:string;
  phone : string;
  country:string;
  city:string;
  address:string;
}