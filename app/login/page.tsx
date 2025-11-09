"use client"
import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { signIn } from 'next-auth/react'
import { useState } from 'react'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})
type LoginForm = z.infer<typeof loginSchema>

export default function LoginPage() {
  const router = useRouter()
  const params = useSearchParams()
  const callbackUrl = params.get('callbackUrl') || '/dashboard'
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) })
  const [serverError, setServerError] = useState<string | null>(null)

  const onSubmit = async (data: LoginForm) => {
    setServerError(null)
    const res = await signIn('credentials', { email: data.email, password: data.password, redirect: false })
    if (res?.error) {
      setServerError('Invalid credentials')
    } else {
      router.push(callbackUrl)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-white dark:bg-gray-800 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
          />
          {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            {...register('password')}
            className="w-full border rounded px-3 py-2 dark:bg-gray-700 dark:border-gray-600"
          />
          {errors.password && <p className="text-sm text-red-600 mt-1">{errors.password.message}</p>}
        </div>
        {serverError && <p className="text-sm text-red-600">{serverError}</p>}
        <button
          type="submit"
          className="w-full py-2 px-4 rounded bg-primary text-white hover:bg-primary-dark"
        >
          Login
        </button>
        <button
          type="button"
          onClick={() => signIn('google')}
          className="w-full py-2 px-4 rounded bg-red-500 text-white hover:bg-red-600"
        >
          Sign in with Google
        </button>
      </form>
    </div>
  )
}