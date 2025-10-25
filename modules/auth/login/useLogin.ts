import { usePostLogin } from "@/api/auth/login/query";
import { processApiError } from "@/utils/processApiError";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function useLogin() {
  const {
    control,
    formState: { isValid },
    handleSubmit,
    setError,
  } = useForm<LoginRequest>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const { mutate, isPending } = usePostLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [shoPassword, setShoPassword] = useState(false);

  const handleLogin = (payload: LoginRequest) => {
    mutate(payload, {
      onSuccess: (res) => {
        console.log("sukses", res);
      },
      onError: (error) => {
        processApiError<LoginRequest>(error, setError);
      },
    });
  };

  return {
    email,
    password,
    loading: isPending,
    setEmail,
    setPassword,
    handleLogin: handleSubmit(handleLogin),
    shoPassword,
    setShoPassword,
    form: {
      control,
      isValid,
    },
  };
}
