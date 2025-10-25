import { useMutation } from "@tanstack/react-query"
import { postLogin } from "./api"

export const usePostLogin = () => {
  return useMutation({
    mutationFn: postLogin,
  })
}