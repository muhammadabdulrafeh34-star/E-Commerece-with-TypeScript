
import type { Product } from "../types/Product.type";

export async function getProducts() {
  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log("Products:", data);

    return data;
  } catch (error) {
    console.error("getProducts Error:", error);
    throw error;
  }
}

export async function getProductById(id: number): Promise<Product> {
  try {
    const data = await fetch(`/api/products/${id}`);

    if (!data.ok) {
      throw new Error(`HTTP Error: ${data.status}`);
    }

    const response = await data.json();

    return response;
  } catch (error) {
    console.error("getProductById Error:", error);
    throw error;
  }
}
