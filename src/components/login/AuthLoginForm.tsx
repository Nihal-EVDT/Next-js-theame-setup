'use client'
import React, { useMemo, useState } from 'react'

import { useRouter } from 'next/navigation'

import { Box, Typography } from '@mui/material'
import * as Yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

import { useDispatch } from 'react-redux'

// import toast from 'react-hot-toast'

import RHFTextField from '../hook-form/RHFTextField'
import FormProvider from '../hook-form/FormProvider'
import type { AppDispatch } from '@/redux/store'

// import { userLoginAsync } from '@/redux/service/login'
import CustomLoadingButton from '@/@core/components/mui/CustomLoadingButton'

// Validation schema using Yup
const NewUserSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email format').required('Email is required'),
  password: Yup.string().required('Password is required').min(4, 'Password must be at least 4 characters')
})

const AuthLoginForm = () => {
  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()
  const [email] = useState('')
  const [password] = useState('')
  const [loading, setLoading] = useState(false)

  // Memoize default values
  const defaultValues = useMemo(
    () => ({
      email,
      password
    }),
    [email, password]
  )

  // Initialize useForm with validation resolver and default values
  const methods = useForm({
    resolver: yupResolver(NewUserSchema),
    defaultValues
  })

  // Destructure methods to get handleSubmit
  const {
    handleSubmit,
    formState: { errors }
  } = methods

  // Submit function
  const onSubmit = async (values: { email: string; password: string }) => {
    setLoading(true)

    const payload = {
      email: values.email,
      password: values.password
    }

    console.log('Form submitted:', payload)

    router.push('/dashboard/home')

    // try {
    //   const res = await dispatch(userLoginAsync(payload))

    //   console.log('res :>> ', res)

    //   if (res?.payload?.statusCode === 200) {
    //     setLoading(false)
    //     localStorage.setItem('token', res?.payload?.auth)
    //     localStorage.setItem('userData', JSON.stringify(res?.payload?.data))
    //     toast.success(res?.payload?.message)

    //     router.push('/dashboard/home')
    //   }
    // } catch (error) {
    //   setLoading(false)

    //   console.log('error :>> ', error)
    // } finally {
    //   setLoading(false)
    // }
  }

  return (
    <FormProvider methods={methods} onSubmit={handleSubmit(onSubmit)}>
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Box sx={{ padding: '30px', maxWidth: '450px', width: '100%' }}>
          <Typography variant='h4' gutterBottom>
            Sign In
          </Typography>

          {/* Email Input */}
          <RHFTextField
            fullWidth
            name='email'
            label='Email address'
            variant='outlined'
            margin='normal'
            error={!!errors.email}
            helperText={errors.email?.message}
            sx={{ marginTop: '24px' }}
          />

          {/* Password Input */}
          <RHFTextField
            fullWidth
            name='password'
            label='Password'
            type='password'
            variant='outlined'
            margin='normal'
            error={!!errors.password}
            helperText={errors.password?.message}
            sx={{ marginTop: '24px' }}
          />

          {/* Login Button */}
          <CustomLoadingButton loading={loading} type='submit' variant='contained' fullWidth sx={{ mt: 3 }}>
            Sign In
          </CustomLoadingButton>
        </Box>
      </Box>
    </FormProvider>
  )
}

export default AuthLoginForm
