import { Controller } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'
import { Button } from 'primereact/button'
import { useLogin } from './hooks/useLogin'
import { Message } from 'primereact/message'

export function LoginPage() {
  const { form, onSubmit, isPending, error } = useLogin()
  const { register, formState: { errors }, control } = form

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <form onSubmit={onSubmit} className="flex flex-col gap-5 w-full max-w-md bg-white p-10 rounded-xl border border-gray-200 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Iniciar sesión</h1>

        {error && <Message severity="error" text={error.message} />}

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
          <InputText
            id="email"
            type="email"
            className="w-full"
            {...register('email')}
            invalid={!!errors.email}
          />
          {errors.email && <small className="p-error">{errors.email.message}</small>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-sm font-medium text-gray-700">Contraseña</label>
          <Controller 
            name='password'
            control={control}
            render={({field, fieldState}) => (
              <>
                <Password
                  id={field.name}
                  {...field}
                  feedback={false}
                  toggleMask
                  invalid={!!errors.password}
                  pt={{
                    iconField: { root: { className: 'w-full' } }
                  }}
                />
                {fieldState.error && <small className="p-error">{fieldState.error.message}</small>}
              </>
            )}
          />
        </div>

        <Button type="submit" label="Ingresar" loading={isPending} className="w-full" />

        <p className="text-center text-sm text-gray-500">
          ¿No tenés cuenta?{' '}
          <Link to="/register" className="font-medium text-purple-700 hover:underline">
            Registrate
          </Link>
        </p>
      </form>
    </div>
  )
}
