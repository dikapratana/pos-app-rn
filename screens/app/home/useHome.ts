import { usefetchProducts } from "@/api/app/home/query";

export default function useHome() {
  const { data: dataProduct, error, isError, isLoading } = usefetchProducts({ page: 1, size: 20 }); // <-- Destructuring data saja
  
  return {
    product: {
      data: dataProduct?.data,
    }
  }
};