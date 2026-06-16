import { useForm } from "react-hook-form";
import { defaultLoginFormValues, loginSchema, type LoginFormValues } from "../validations/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useAuthMutation } from "../../hooks/useAuth.mutation";

export function useLogin() {
    const navigate = useNavigate()
    const {loginMutation: { mutateAsync, isPending, error }} = useAuthMutation();
  
    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: defaultLoginFormValues,
    })

    const onSubmit = form.handleSubmit(async (values) => {
        await mutateAsync(values)
        navigate('/')
    })

    return { form, onSubmit, isPending, error }
}