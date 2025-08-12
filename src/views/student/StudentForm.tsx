'use client'

import React, { useEffect } from 'react'

import { useRouter, useSearchParams } from 'next/navigation'

import { Box, Card, Grid } from '@mui/material'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux'

import CustomBreadcrumbs from '@/components/custom/breadcrumbs/CustomBreadcrumbs'
import RHFTextField from '@/components/hook-form/RHFTextField'
import RHFAutocomplete from '@/components/hook-form/RHFAutocomplete'
import CustomLoadingButton from '@/@core/components/mui/CustomLoadingButton'
import CustomDatePicker from '@/components/custom/customDatepicker'
import { createStaffAsync } from '@/redux/service/staff'
import type { AppDispatch } from '@/redux/store'
import RHFUpload from '@/components/hook-form/RHFUpload'

// ---------- TYPES ----------
type Option = {
  label: string
  value: string
}

interface StudentFormValues {
  studentName: string
  fatherName: string
  motherName: string
  category: Option | null
  cast: string
  aadhaarNo: string
  address: string
  parentsOccupation: string
  parentsMobileNo: string
  parentsAnnualIncome: string
  schoolName: string
  className: string
  admissionDate: Date | null
  distanceFromHostelToSchool: string
  studentPhoto: File | string | null
}

// ---------- SCHEMA ----------
const StudentSchema = yup.object().shape({
  studentName: yup.string().required('Student name is required'),
  fatherName: yup.string(),
  motherName: yup.string(),
  category: yup.object().nullable(),
  cast: yup.string(),
  aadhaarNo: yup.string(),
  address: yup.string(),
  parentsOccupation: yup.string(),
  parentsMobileNo: yup.string(),
  parentsAnnualIncome: yup.string(),
  schoolName: yup.string(),
  className: yup.string(),
  admissionDate: yup.date().nullable(),
  distanceFromHostelToSchool: yup.string(),
  studentPhoto: yup.mixed()
})

// ---------- COMPONENT ----------
const StudentForm = () => {
  const router = useRouter()
  const dispatch = useDispatch<AppDispatch>()
  const searchParams = useSearchParams()
  const id = searchParams.get('id')
  const type = searchParams?.get('type')

  const methods = useForm<StudentFormValues>({
    resolver: yupResolver(StudentSchema) as any,
    defaultValues: {
      studentName: '',
      fatherName: '',
      motherName: '',
      category: null,
      cast: '',
      aadhaarNo: '',
      address: '',
      parentsOccupation: '',
      parentsMobileNo: '',
      parentsAnnualIncome: '',
      schoolName: '',
      className: '',
      admissionDate: null,
      distanceFromHostelToSchool: '',
      studentPhoto: null
    }
  })

  const { handleSubmit } = methods

  const onSubmit = async (data: StudentFormValues) => {
    const payload = {
      studentName: data.studentName,
      fatherName: data.fatherName,
      motherName: data.motherName,
      category: data.category?.value || '',
      cast: data.cast,
      aadhaarNo: data.aadhaarNo,
      address: data.address,
      parentsOccupation: data.parentsOccupation,
      parentsMobileNo: data.parentsMobileNo,
      parentsAnnualIncome: data.parentsAnnualIncome,
      schoolName: data.schoolName,
      className: data.className,
      admissionDate: data.admissionDate,
      distanceFromHostelToSchool: data.distanceFromHostelToSchool,
      studentPhoto: data.studentPhoto
    }

    console.log('Payload:', payload)

    try {
      let res

      if (id) {
        console.log('Editing student with ID:', id)

        // You can call an update API here
      } else {
        res = await dispatch(createStaffAsync(payload as any)) // Replace with actual action
      }

      if (res?.payload?.statusCode === 200) {
        toast.success(res?.payload?.message)
        router.push('/dashboard/master/student')
      }
    } catch (error) {
      console.error('Submission error:', error)
    }
  }

  return (
    <Box>
      <CustomBreadcrumbs
        heading='Student create'
        links={[
          { name: 'Dashboard', href: '/' },
          { name: 'Student', href: '/dashboard/master/student' },
          { name: 'Student Create' }
        ]}
      />

      <Card sx={{ p: 4, mx: 'auto', mt: 4 }}>
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={4}>
                <RHFTextField name='studentName' label='Student Name' />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFTextField name='fatherName' label="Father's Name" />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFTextField name='motherName' label="Mother's Name" />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFAutocomplete
                  name='category'
                  label='Category'
                  options={[
                    { label: 'SC', value: 'SC' },
                    { label: 'ST', value: 'ST' },
                    { label: 'OBC', value: 'OBC' },
                    { label: 'GEN', value: 'GEN' }
                  ]}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFTextField name='cast' label='Cast' />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFTextField name='aadhaarNo' label='Aadhaar No' />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFTextField name='address' label='Address' />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFTextField name='parentsOccupation' label='Parents Occupation' />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFTextField name='parentsMobileNo' label='Parents Mobile No' />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFTextField name='parentsAnnualIncome' label='Parents Annual Income' />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFTextField name='schoolName' label='School Name' />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFTextField name='className' label='Class' />
              </Grid>
              <Grid item xs={12} md={4}>
                <CustomDatePicker name='admissionDate' label='Admission Date' personal={{ dobCompulsory: true }} />
              </Grid>
              <Grid item xs={12} md={4}>
                <RHFTextField name='distanceFromHostelToSchool' label='Distance from Hostel to School' />
              </Grid>
              <Grid item xs={12} md={12}>
                <RHFUpload name='studentPhoto' label='Student Photo' />
              </Grid>

              {type !== 'view' && (
                <Grid item xs={12}>
                  <CustomLoadingButton fullWidth type='submit' variant='contained'>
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

export default StudentForm
