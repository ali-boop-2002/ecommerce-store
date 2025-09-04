// lib/actions/product.actions.ts
"use server";

import { LATEST_PRODUCTS_LIMIT } from "../constants";
import { Product } from "@/types";
import { prisma } from "@/db/prisma";

// Get latest products
export async function getLatestProducts(): Promise<Product[] | undefined> {
  try {
    const data = await prisma.product.findMany({
      take: LATEST_PRODUCTS_LIMIT,
      orderBy: { createdAt: "desc" },
    });

    // Manually convert Decimal fields to strings
    const convertedData = data.map((product) => ({
      ...product,
      price: product.price.toString(),
      rating: product.rating.toString(),
    }));

    return convertedData as Product[];
  } catch (error) {
    console.error("Error fetching latest products:", error);
  }
}

// GET single product by it's slug
export async function getProductBySlug(slug: string) {
  try {
    const product = await prisma.product.findFirst({
      where: { slug: slug },
    });

    if (!product) return null;

    // Convert Decimal fields to strings
    return {
      ...product,
      price: product.price.toString(),
      rating: product.rating.toString(),
    } as Product;
  } catch (error) {
    console.error(error);
  }
}
