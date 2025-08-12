'use client'

import React, { useEffect } from 'react'

import { useRouter, useSearchParams } from 'next/navigation'

import { Box, Card, Grid } from '@mui/material'
import type { SubmitHandler } from 'react-hook-form'
import { FormProvider, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

import { useDispatch, useSelector } from 'react-redux'

import toast from 'react-hot-toast'

import CustomBreadcrumbs from '@/components/custom/breadcrumbs/CustomBreadcrumbs'
import RHFTextField from '@/components/hook-form/RHFTextField'
import type { AppDispatch, RootState } from '@/redux/store'
import { createRoleAsync, getByIdRoleAsync, updateRoleAsync } from '@/redux/service/role'
import CustomLoadingButton from '@/@core/components/mui/CustomLoadingButton'

// -------------------------
// Types
// -------------------------

type RoleOption = {
  label: string
  value: string
}

interface RoleFormValues {
  name: string
  email: string
  phone: string
  password: string
  role: RoleOption | null
}

// -------------------------
// Constants
// -------------------------

// -------------------------
// Validation Schema (Compatible)
// -------------------------

const RoleSchema = yup.object().shape({
  name: yup.string().required('Name is required')
})

const RoleForm = () => {
  const { isSubmitting, roleGetById } = useSelector((state: RootState) => state.role)
  const searchParams = useSearchParams()

  const id = searchParams.get('id')
  const type = searchParams?.get('type')

  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()

  const methods = useForm<RoleFormValues>({
    resolver: yupResolver(RoleSchema) as any,
    defaultValues: {
      name: id ? roleGetById?.name : ''
    }
  })

  const { handleSubmit } = methods

  const onSubmit: SubmitHandler<RoleFormValues> = async data => {
    const payload = {
      name: data?.name
    }

    try {
      let res

      if (id) {
        res = await dispatch(updateRoleAsync({ id, data: payload }))
      } else {
        res = await dispatch(createRoleAsync(payload))
      }

      console.log('res :>> ', res)

      if (res?.payload?.statusCode === 200) {
        toast.success(res?.payload?.message)
        router.push('/dashboard/master/role')
      }
    } catch (error) {}
  }

  useEffect(() => {
    if (id) {
      dispatch(getByIdRoleAsync(id))
    }
  }, [dispatch])

  useEffect(() => {
    if (roleGetById && id) {
      methods.reset({
        name: roleGetById.name || ''
      })
    }
  }, [roleGetById, id])

  return (
    <Box>
      <CustomBreadcrumbs
        heading='Add Role '
        links={[
          { name: 'Dashboard', href: '/' },
          { name: 'Role', href: '/dashboard/master/role' },
          { name: 'Role Create' }
        ]}
      />

      <Card sx={{ p: 4, mx: 'auto', mt: 4 }}>
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <RHFTextField name='name' placeholder='Name' label='Name' />
              </Grid>
              {type !== 'view' && (
                <Grid item xs={12}>
                  <CustomLoadingButton loading={isSubmitting} fullWidth type='submit' variant='contained'>
                    Submit
                  </CustomLoadingButton>
                </Grid>
              )}
            </Grid>
          </form>
        </FormProvider>
      </Card>
    </Box>
  )
}

export default RoleForm
