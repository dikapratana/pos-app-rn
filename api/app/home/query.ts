
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "./api";

export const usefetchProducts = (params: ProductRequest) => {
  return useQuery({
    queryKey: ['home/product', params],
    queryFn: () => fetchProducts(params),
  });

}