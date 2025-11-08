
import { api } from "@/api/endpoints";
import fetchApi from "@/api/fetch-api";

export const fetchProducts = async (params: ProductRequest): Promise<ApiResponse<Product[]>> => {
  return await fetchApi.get(api.product, { params });
};