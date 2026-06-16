import { useMutation } from "@tanstack/react-query";
import { useAuthStore } from "../store/authStore";
import type { LoginFormValues } from "../login/validations/login.schema";
import { loginUser, registerUser } from "../services/auth.service";
import { ApiError, HTTP_STATUS } from "../../../shared/types/api.types";

export function useAuthMutation() {
  const login = useAuthStore((s) => s.login);

    const loginMutation = useMutation({
        mutationFn: async (values: LoginFormValues) => {
            try {
                const response = await loginUser(values.email, values.password);
                login(response.token, response.email)
                return response;
            } catch (err) {
                if (err instanceof ApiError && err.status === HTTP_STATUS.UNAUTHORIZED)
                    throw new ApiError('Credenciales inválidas.', 401)
                throw err
            }
        },
    })

    const registerMutation = useMutation({
        mutationFn: async (values: LoginFormValues) => {
            try {
                const response = await registerUser(values.email, values.password);
                login(response.token, response.email)
                return response;
            } catch (err) {
                if (err instanceof ApiError && err.status === HTTP_STATUS.UNAUTHORIZED)
                    throw new ApiError('Credenciales inválidas.', 401)
                throw err
            }
        },
    })

  return {
    loginMutation,
    registerMutation
  }
}