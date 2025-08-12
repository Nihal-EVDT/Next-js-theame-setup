'use client'

import React, { useEffect } from 'react'

import { useRouter, useSearchParams } from 'next/navigation'

import { Box, Card, CircularProgress, Grid } from '@mui/material'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

import { useDispatch, useSelector } from 'react-redux'

import toast from 'react-hot-toast'

import CustomBreadcrumbs from '@/components/custom/breadcrumbs/CustomBreadcrumbs'
import RHFTextField from '@/components/hook-form/RHFTextField'
import RHFAutocomplete from '@/components/hook-form/RHFAutocomplete'
import type { AppDispatch, RootState } from '@/redux/store'
import { getAllRoleAsync } from '@/redux/service/role'
import { createStaffAsync, getByIdStaffAsync, updateStaffAsync } from '@/redux/service/staff'
import CustomLoadingButton from '@/@core/components/mui/CustomLoadingButton'
import { genderOptions, grandOptions } from '@/utils/ENUM'

// -------------------------
// Types
// -------------------------

type RoleOption = {
  label: string
  value: string
}

interface StaffFormValues {
  name: string
  email: string
  phone: string
  password: string
  role: RoleOption | null
  gender: string
  grade: any
}

// -------------------------
// Constants
// -------------------------

const StaffSchema = yup.object().shape({
  role: yup
    .object({
      label: yup.string().required('Role label is required'),
      value: yup.string().required('Role value is required')
    })
    .nullable() // Allow null
    .required('Role is required'),
  name: yup.string().required('Name is required'),
  email: yup.string().email().required('Email is required'),
  phone: yup.string().required('Phone number is required')

  // password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required')
})

const StaffForm = () => {
  const router = useRouter()
  const { RoleList } = useSelector((state: RootState) => state.role)
  const { isSubmitting, isLoading, staffGetById } = useSelector((state: RootState) => state.staff)

  console.log('staffGetById :>> ', staffGetById)
  const searchParams = useSearchParams()

  const id = searchParams.get('id')
  const type = searchParams?.get('type')

  const roleOptions: RoleOption[] = RoleList.map((role: any) => ({
    label: role.name,
    value: role._id
  }))

  const dispatch = useDispatch<AppDispatch>()

  const methods = useForm<StaffFormValues>({
    resolver: yupResolver(StaffSchema) as any,
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      role: null
    }
  })

  const { handleSubmit } = methods

  const onSubmit: SubmitHandler<StaffFormValues> = async data => {
    console.log('data :>> ', data)

    const payload = {
      name: data?.name,
      email: data?.email,
      phone: data?.phone,
      gender: data?.gender,
      roleId: data?.role?.value,
      password: data?.password,
      grade: data?.grade?.label
    }

    try {
      let res

      if (id) {
        res = await dispatch(updateStaffAsync({ id, data: payload }))
      } else {
        res = await dispatch(createStaffAsync(payload))
      }

      if (res?.payload?.statusCode === 200) {
        toast.success(res?.payload?.message)
        router.push('/dashboard/master/staff')
      }
    } catch (error) {
      console.log('error :>> ', error)
    }
  }

  useEffect(() => {
    dispatch(getAllRoleAsync({}))

    if (id) {
      dispatch(getByIdStaffAsync(id))
    }
  }, [])

  useEffect(() => {
    if (staffGetById && id) {
      const matchedRole = RoleList.find(role => role._id === staffGetById.roleId)

      methods.reset({
        name: staffGetById.name || '',
        email: staffGetById.email || '',
        phone: staffGetById.phone?.toString() || '',
        gender: staffGetById.gender || '',
        role: matchedRole ? { label: matchedRole.name, value: matchedRole._id } : null,
        grade: { label: staffGetById.grade, value: staffGetById.grade }
      })
    }
  }, [staffGetById, id, RoleList])

  return (
    <Box>
      <CustomBreadcrumbs
        heading='Staff Lists'
        links={[
          { name: 'Dashboard', href: '/' },
          { name: 'Staff', href: '/dashboard/master/staff' },
          { name: 'Staff Create' }
        ]}
      />

      <Card sx={{ p: 4, mx: 'auto', mt: 4 }}>
        {isLoading ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              height: '50vh'
            }}
          >
            <CircularProgress />
          </Box>
        ) : (
          <FormProvider {...methods}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <RHFTextField name='name' placeholder='Name' label='Name' />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFTextField name='email' placeholder='Email' label='Email' />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFTextField name='phone' placeholder='Phone' label='Phone' />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFAutocomplete name='gender' label='Gender' placeholder='Select Gender' options={genderOptions} />
                </Grid>
                {type !== 'edit' && type !== 'view' && (
                  <Grid item xs={12} md={6}>
                    <RHFTextField name='password' placeholder='Password' label='Password' type='password' />
                  </Grid>
                )}

                <Grid item xs={12} md={6}>
                  <RHFAutocomplete name='role' label='Role' placeholder='Select Role' options={roleOptions} />
                </Grid>
                <Grid item xs={12} md={6}>
                  <RHFAutocomplete name='grade' label='Grade' placeholder='Select Grade' options={grandOptions} />
                </Grid>
                {type !== ' view' && (
                  <Grid item xs={12}>
                    <CustomLoadingButton loading={isSubmitting} fullWidth type='submit' variant='contained'>
                      Submit
                    </CustomLoadingButton>
                  </Grid>
                )}
              </Grid>
            </form>
          </FormProvider>
        )}
      </Card>
    </Box>
  )
}

export default StaffForm
