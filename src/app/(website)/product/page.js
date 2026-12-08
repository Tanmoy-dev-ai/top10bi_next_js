import Product from "./product";
import { products } from "../Data/Products";

export default async function ProductPage({ searchParams }) {
  const { item } = await searchParams;
  const selectedProduct = products.find(
    (product) => product.name.toLowerCase() === String(item).toLowerCase(),
  );

  const product = selectedProduct ?? products[0];

  return <Product key={product.name} initialProduct={product} />;
}
