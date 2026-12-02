import type { Product } from "../types/Product.type";

export async function getProducts() {
  const response = await fetch("/api/products");

//   console.log("Response:", response.status);

  const data = await response.json();

//   console.log("Products:", data);

  return data;
}

export async function getProductById(id: number):Promise<Product> {
try {
    const data = await fetch(`/api/products/${id}`);
    if (!data.ok) {
        throw new Error(`http error, ${data.status}`)
    }
    const response = await data.json();
    return response;
} catch (error) {
    throw error
}
}