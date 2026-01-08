import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { mockProducts } from "@/lib/mock-data";

// GET /api/products
export function useProducts() {
  return useQuery({
    queryKey: [api.products.list.path],
    queryFn: async () => {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockProducts;
    },
  });
}

// GET /api/products/:id
export function useProduct(id: number) {
  return useQuery({
    queryKey: [api.products.get.path, id],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const product = mockProducts.find(p => p.id === id);
      if (!product) throw new Error('Product not found');
      return product;
    },
    enabled: !!id,
  });
}

