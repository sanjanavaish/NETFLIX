import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { useAuthStore } from '@/features/auth/store/useAuthStore'
import Input from '@/components/Input'
import Button from '@/components/Button'

export default function Settings() {
  const navigate = useNavigate()
  const { user } = useAuthStore()

  // React Hook Form for Credentials
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: user?.email || '',
      currentPassword: '',
      newPassword: '',
    },
  })

  // Playback settings local storage state
  const handleSavePlayback = (e) => {
    e.preventDefault()
    toast.success('Playback preferences saved successfully!')
  }

  const onSubmitCredentials = async (data) => {
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 800))
    toast.success('Account credentials updated successfully!')
    reset({
      email: data.email,
      currentPassword: '',
      newPassword: '',
    })
  }

  return (
    <div className="bg-netflix-bg min-h-screen text-white select-none pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-10 text-left">
        
        {/* Page Header */}
        <div className="border-l-4 border-netflix-primary pl-3 md:pl-4">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase">
            Settings
          </h1>
          <p className="text-netflix-text-secondary text-xs md:text-sm font-light mt-1">
            Configure your playback playback, display language, and profile safety rules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* LEFT SIDEBAR GUIDE */}
          <div className="space-y-4">
            <div className="glass p-6 rounded-2xl space-y-4 border-netflix-border/50">
              <h3 className="font-bold text-sm text-white uppercase tracking-wider">Account Details</h3>
              <div className="text-xs text-netflix-text-secondary leading-relaxed font-light space-y-1.5">
                <p>Logged in: <strong>{user?.email}</strong></p>
                <p>Status: Active Plan</p>
                <p>Billing: Monthly</p>
              </div>
            </div>
            <Button variant="outline" className="w-full text-xs py-2" onClick={() => navigate('/profile')}>
              Back to Dashboard
            </Button>
          </div>

          {/* RIGHT SIDE DETAILS CONFIGURATIONS */}
          <div className="md:col-span-2 space-y-8">
            
            {/* 1. CREDENTIALS FORM */}
            <div className="glass p-6 md:p-8 rounded-2xl border border-netflix-border/50 space-y-6">
              <h3 className="text-lg font-bold border-b border-netflix-border/30 pb-2">
                Security & Authentication
              </h3>
              
              <form onSubmit={handleSubmit(onSubmitCredentials)} className="space-y-4">
                <Input
                  id="email"
                  label="Update Email Address"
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

                <Input
                  id="currentPassword"
                  label="Current Password"
                  type="password"
                  placeholder="••••••••"
                  error={errors.currentPassword?.message}
                  {...register('currentPassword', {
                    minLength: { value: 6, message: 'Minimum 6 characters required' }
                  })}
                />

                <Input
                  id="newPassword"
                  label="New Password"
                  type="password"
                  placeholder="••••••••"
                  error={errors.newPassword?.message}
                  {...register('newPassword', {
                    minLength: { value: 6, message: 'Minimum 6 characters required' }
                  })}
                />

                <Button type="submit" loading={isSubmitting}>
                  Save Credentials
                </Button>
              </form>
            </div>

            {/* 2. PLAYBACK SETTINGS FORM */}
            <div className="glass p-6 md:p-8 rounded-2xl border border-netflix-border/50 space-y-6">
              <h3 className="text-lg font-bold border-b border-netflix-border/30 pb-2">
                Playback preferences
              </h3>

              <form onSubmit={handleSavePlayback} className="space-y-4">
                <div className="space-y-3">
                  {/* Autoplay next */}
                  <label className="flex items-start space-x-3 cursor-pointer text-sm select-none py-1">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="rounded bg-netflix-card border-netflix-border text-netflix-primary focus:ring-0 w-4 h-4 cursor-pointer mt-0.5"
                    />
                    <div>
                      <p className="font-bold text-white leading-none">Autoplay next episode</p>
                      <span className="text-xs text-netflix-text-secondary font-light">Play the next episode of a series automatically.</span>
                    </div>
                  </label>

                  {/* Autoplay previews */}
                  <label className="flex items-start space-x-3 cursor-pointer text-sm select-none py-1">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="rounded bg-netflix-card border-netflix-border text-netflix-primary focus:ring-0 w-4 h-4 cursor-pointer mt-0.5"
                    />
                    <div>
                      <p className="font-bold text-white leading-none">Autoplay previews on hover</p>
                      <span className="text-xs text-netflix-text-secondary font-light">Autoplay trailers and preview reels while browsing cards.</span>
                    </div>
                  </label>

                  {/* High quality */}
                  <label className="flex items-start space-x-3 cursor-pointer text-sm select-none py-1">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="rounded bg-netflix-card border-netflix-border text-netflix-primary focus:ring-0 w-4 h-4 cursor-pointer mt-0.5"
                    />
                    <div>
                      <p className="font-bold text-white leading-none">Force HD / 4K Streaming Quality</p>
                      <span className="text-xs text-netflix-text-secondary font-light">Always request high bandwidth streams for optimal details.</span>
                    </div>
                  </label>
                </div>

                {/* Subtitle Font Size */}
                <div className="flex flex-col space-y-1.5 pt-2">
                  <label className="text-xs font-semibold text-netflix-text-secondary tracking-wide uppercase">
                    Subtitle Font Size
                  </label>
                  <select className="px-4 py-3 rounded-lg bg-netflix-card border border-netflix-border/50 text-white focus:outline-none focus:border-netflix-primary text-sm max-w-xs cursor-pointer">
                    <option>Small</option>
                    <option selected>Medium</option>
                    <option>Large</option>
                  </select>
                </div>

                {/* Language selection */}
                <div className="flex flex-col space-y-1.5 pt-2">
                  <label className="text-xs font-semibold text-netflix-text-secondary tracking-wide uppercase">
                    Default UI Language
                  </label>
                  <select className="px-4 py-3 rounded-lg bg-netflix-card border border-netflix-border/50 text-white focus:outline-none focus:border-netflix-primary text-sm max-w-xs cursor-pointer">
                    <option selected>English</option>
                    <option>Spanish (Español)</option>
                    <option>French (Français)</option>
                    <option>Japanese (日本語)</option>
                  </select>
                </div>

                <div className="pt-2">
                  <Button type="submit">
                    Save Preferences
                  </Button>
                </div>
              </form>
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}
