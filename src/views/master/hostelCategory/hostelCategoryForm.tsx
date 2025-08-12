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
import CustomLoadingButton from '@/@core/components/mui/CustomLoadingButton'
import {
  createHostelCategoryAsync,
  getByIdHostelCategoryAsync,
  updateHostelCategoryAsync
} from '@/redux/service/hostelCategory'

// -------------------------
// Types
// -------------------------

interface HostelCategoryFormValues {
  hostelCategory: string
  name?: string
}

// -------------------------
// Constants
// -------------------------

// -------------------------
// Validation Schema (Compatible)
// -------------------------

const RoleSchema = yup.object().shape({
  hostelCategory: yup.string().required('Hostel Category is required')
})

const HostelCategoryForm = () => {
  const { isSubmitting, hostelCategoryGetById } = useSelector((state: RootState) => state.hostelCategory)

  console.log('hostelCategoryGetById :>> ', hostelCategoryGetById)
  const searchParams = useSearchParams()

  const id = searchParams.get('id')
  const type = searchParams?.get('type')

  const dispatch = useDispatch<AppDispatch>()
  const router = useRouter()

  const methods = useForm<HostelCategoryFormValues>({
    resolver: yupResolver(RoleSchema) as any,
    defaultValues: {
      name: id ? hostelCategoryGetById?.name : ''
    }
  })

  const { handleSubmit } = methods

  const onSubmit: SubmitHandler<HostelCategoryFormValues> = async data => {
    const payload = {
      name: data?.hostelCategory
    }

    try {
      let res

      if (id) {
        res = await dispatch(updateHostelCategoryAsync({ id, data: payload }))
      } else {
        res = await dispatch(createHostelCategoryAsync(payload))
      }

      console.log('res :>> ', res)

      if (res?.payload?.statusCode === 200) {
        toast.success(res?.payload?.message)
        router.push('/dashboard/master/hostel-category')
      }
    } catch (error) {}
  }

  useEffect(() => {
    if (hostelCategoryGetById && id) {
      methods.reset({
        hostelCategory: hostelCategoryGetById.name || ''
      })
    }
  }, [hostelCategoryGetById, id])

  useEffect(() => {
    dispatch(getByIdHostelCategoryAsync(id))
  }, [])

  return (
    <Box>
      <CustomBreadcrumbs
        heading='Add Hostel Category'
        links={[
          { name: 'Dashboard', href: '/' },
          { name: 'Hostel Category', href: '/dashboard/master/hostel-category' },
          { name: 'Hostel Category Create' }
        ]}
      />

      <Card sx={{ p: 4, mx: 'auto', mt: 4 }}>
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <RHFTextField name='hostelCategory' placeholder='Hostel Category' label='Hostel Category' />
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

export default HostelCategoryForm
