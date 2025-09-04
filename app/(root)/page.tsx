import type { Metadata } from "next";
import { getLatestProducts } from "@/lib/actions/product.actions";
import ProductList from "@/components/shared/product/product-list";

export const metadata: Metadata = {
  title: `Homepage`,
};

const HomePage = async () => {
  const latestProducts = await getLatestProducts();
  if (!latestProducts) return <p>No data to show</p>;
  console.log(getLatestProducts);
  return (
    <>
      <ProductList data={latestProducts || []} title="Newest Arrivals" />
    </>
  );
};

export default HomePage;
