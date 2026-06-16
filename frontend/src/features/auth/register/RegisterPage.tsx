import { Link } from 'react-router-dom'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'
import { Button } from 'primereact/button'
import { Card } from 'primereact/card'
import { useRegister } from './hooks/useRegister'
import { Message } from 'primereact/message'
import { Controller } from 'react-hook-form'

export function RegisterPage() {
  const { form, onSubmit, isPending, error } = useRegister();

  const { register, formState: { errors }, control } = form;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md shadow-lg">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-gray-800">Crear cuenta</h1>
          <p className="text-gray-500 text-sm mt-1">Empezá a controlar tus finanzas</p>
        </div>

        {error && <Message severity="error" text={error.message} />}

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <InputText
              {...register('email')}
              placeholder="tu@email.com"
              className={`w-full ${errors.email ? 'p-invalid' : ''}`}
            />
            {errors.email && (
              <small className="text-red-500">{errors.email.message}</small>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Contraseña</label>
            <Controller 
              name="password"
              control={control}
              render={({field, fieldState}) => (
                <>
                  <Password
                    id={field.name}
                    {...field}
                    feedback={false}
                    toggleMask
                    inputClassName={`w-full ${fieldState.error ? 'p-invalid' : ''}`}
                    pt={{
                      iconField: { root: { className: 'w-full' } }
                    }}
                  />
                  {fieldState.error && <small className="text-red-500">{fieldState.error.message}</small>}
                </>
              )}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Confirmar contraseña</label>
            <Controller
              name="confirmPassword"
              control={control}
              render={({field, fieldState}) => (
                <>
                  <Password
                    id={field.name}
                    {...field}
                    feedback={false}
                    toggleMask
                    inputClassName={`w-full ${fieldState.error ? 'p-invalid' : ''}`}
                    pt={{
                      iconField: { root: { className: 'w-full' } }
                    }}
                  />
                  { fieldState.error && <small className="text-red-500">{fieldState.error.message}</small>}
                </>
              )}
            />
          </div>

          <Button
            type="submit"
            label="Crear cuenta"
            icon="pi pi-user-plus"
            loading={isPending}
            className="w-full mt-2"
          />
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          ¿Ya tenés cuenta?{' '}
          <Link to="/login" className="text-purple-600 font-medium hover:underline">
            Iniciá sesión
          </Link>
        </p>
      </Card>
    </div>
  )
}
