import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { defaultRegisterFormValues, registerSchema, type RegisterFormValues } from "../validations/register.schema"
import { useNavigate } from "react-router-dom"
import { useAuthMutation } from "../../hooks/useAuth.mutation"

export function useRegister() {
     const navigate = useNavigate()
     const {registerMutation: { mutateAsync, isPending, error }} = useAuthMutation();

    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: defaultRegisterFormValues,
    })

    const onSubmit = form.handleSubmit(async (values) => {
        await mutateAsync(values)
        navigate('/')
    })

    return { form, onSubmit, isPending, error }
}