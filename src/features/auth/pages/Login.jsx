import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import Input from '@/components/Input'
import Button from '@/components/Button'
import ThreePosters from '@/features/auth/components/ThreePosters'
import Logo from '@/components/Logo'

export default function Login() {
  const { login, isLoading } = useAuthStore()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (data) => {
    try {
      await login(data.email)
      toast.success('Signed in successfully!')
      navigate('/profiles')
    } catch (error) {
      toast.error(error.message || 'Login failed. Please check credentials.')
    }
  }

  return (
    <div className="relative min-h-screen bg-netflix-bg text-white flex justify-center items-center p-4">
      {/* 3D WebGL Scroll Gallery Background */}
      <ThreePosters />
      <div className="absolute inset-0 bg-gradient-to-t from-netflix-bg via-netflix-bg/75 to-netflix-bg z-0" />

      {/* HEADER LOGO */}
      <div className="absolute top-6 left-6 md:left-12 z-10">
        <Link to="/" className="hover:opacity-90 transition-opacity">
          <Logo className="h-6 md:h-8 w-auto text-white select-none" />
        </Link>
      </div>

      {/* LOGIN CARD */}
      <div className="relative z-10 w-full max-w-[450px] glass p-8 md:p-12 rounded-2xl shadow-premium space-y-8 animate-carousel-right">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Sign In</h2>
          <p className="text-netflix-text-secondary text-xs font-light">
            Welcome back! Stream unlimited cinematic entertainment.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email */}
          <Input
            id="email"
            label="Email Address"
            placeholder="Enter your email"
            type="email"
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
          />

          {/* Password */}
          <Input
            id="password"
            label="Password"
            placeholder="Enter password"
            type="password"
            error={errors.password?.message}
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
          />

          {/* Sign In CTA */}
          <Button
            type="submit"
            loading={isLoading}
            className="w-full py-3.5 font-bold tracking-wide mt-2"
          >
            Sign In
          </Button>
        </form>

        <div className="flex justify-between items-center text-xs text-netflix-text-secondary">
          <label className="flex items-center space-x-2 cursor-pointer select-none">
            <input
              type="checkbox"
              className="rounded bg-netflix-card border-netflix-border text-netflix-primary focus:ring-0 w-4 h-4 cursor-pointer"
            />
            <span>Remember me</span>
          </label>
          <a href="#help" className="hover:underline">Need help?</a>
        </div>

        {/* SIGNUP REDIRECT */}
        <div className="text-sm font-light text-netflix-text-secondary pt-2">
          <span>New to Netflx? </span>
          <Link to="/signup" className="text-white font-semibold hover:underline">
            Sign up now.
          </Link>
        </div>
      </div>
    </div>
  )
}
