import React from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import Input from '@/components/Input'
import Button from '@/components/Button'
import ThreePosters from '@/features/auth/components/ThreePosters'
import Logo from '@/components/Logo'

export default function Signup() {
  const { signup, isLoading } = useAuthStore()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const initialEmail = searchParams.get('email') || ''

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: initialEmail,
      password: '',
      confirmPassword: '',
    },
  })

  const password = watch('password')

  const onSubmit = async (data) => {
    try {
      await signup(data.email)
      toast.success('Account created successfully!')
      navigate('/profiles')
    } catch (error) {
      toast.error(error.message || 'Registration failed.')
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

      {/* SIGNUP CARD */}
      <div className="relative z-10 w-full max-w-[450px] glass p-8 md:p-12 rounded-2xl shadow-premium space-y-8 animate-carousel-left">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Create Account</h2>
          <p className="text-netflix-text-secondary text-xs font-light">
            Create an account to start your free cinematic experience.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

          {/* Confirm Password */}
          <Input
            id="confirmPassword"
            label="Confirm Password"
            placeholder="Re-enter password"
            type="password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (val) => val === password || 'Passwords do not match',
            })}
          />

          {/* Signup CTA */}
          <Button
            type="submit"
            loading={isLoading}
            className="w-full py-3.5 font-bold tracking-wide mt-2"
          >
            Register
          </Button>
        </form>

        {/* LOGIN REDIRECT */}
        <div className="text-sm font-light text-netflix-text-secondary pt-2">
          <span>Already have an account? </span>
          <Link to="/login" className="text-white font-semibold hover:underline">
            Sign in here.
          </Link>
        </div>
      </div>
    </div>
  )
}
