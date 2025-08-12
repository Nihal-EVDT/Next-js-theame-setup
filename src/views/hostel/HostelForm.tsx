'use client'

import React, { useEffect } from 'react'

import { useRouter, useSearchParams } from 'next/navigation'

import { Box, Card, Grid } from '@mui/material'
import { FormProvider, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

import toast from 'react-hot-toast'

import { useDispatch, useSelector } from 'react-redux'

import CustomBreadcrumbs from '@/components/custom/breadcrumbs/CustomBreadcrumbs'
import RHFTextField from '@/components/hook-form/RHFTextField'
import RHFAutocomplete from '@/components/hook-form/RHFAutocomplete'
import CustomLoadingButton from '@/@core/components/mui/CustomLoadingButton'
import RHFUpload from '@/components/hook-form/RHFUpload'
import { HostelGender, HostelType, Sector } from '@/utils/ENUM'
import type { AppDispatch, RootState } from '@/redux/store'
import { getAllHostelCategoryAsync } from '@/redux/service/hostelCategory'
import { createHostelAsync } from '@/redux/service/hostel'

type ObjectType = {
  label: string
  value: string
}
interface HostelFormValues {
  hostelCategory: ObjectType | null
  hostelGender: ObjectType | null
  hostelType: ObjectType | null
  hostelSector: ObjectType | null
  superintendentName: ObjectType | null
  hostelGrade: string
  mapLocation: string
  hostelName: string
  hostelAddress: string
  districtCodeLGD: string
  district: string
  blockCodeLGD: string
  blockLGD: string
  latitude: string
  longitude: string
  originalSanctionedSeat: string
  sanctionedSeatCurrentSession: string
  admittedSeatCurrentSession: string
  photos: any
}

type HostelCategoryOption = {
  label: string
  value: string
}

const HostelSchema = yup.object().shape({})

const HostelForm = () => {
  // const router = useRouter()
  const searchParams = useSearchParams()

  const id = searchParams.get('id')
  const type = searchParams?.get('type')

  const { hostelCategoryList } = useSelector((state: RootState) => state.hostelCategory)

  const HostelCategoryOptions: HostelCategoryOption[] = hostelCategoryList.map((role: any) => ({
    label: role.name,
    value: role._id
  }))

  const dispatch = useDispatch<AppDispatch>()

  const methods = useForm<HostelFormValues>({
    resolver: yupResolver(HostelSchema) as any,
    defaultValues: {
      hostelCategory: null,
      hostelGender: null,
      hostelType: null,
      hostelSector: null,
      superintendentName: null,
      hostelGrade: '',
      mapLocation: '',
      hostelName: '',
      hostelAddress: '',
      districtCodeLGD: '',
      district: '',
      blockCodeLGD: '',
      blockLGD: '',
      latitude: '',
      longitude: '',
      originalSanctionedSeat: '',
      sanctionedSeatCurrentSession: '',
      admittedSeatCurrentSession: ''
    }
  })

  const { handleSubmit } = methods

  const onSubmit = async (data: HostelFormValues) => {
    console.log('Submitted data:', data)

    const payload = {
      name: data.hostelName,
      approvedSeats: Number(data.originalSanctionedSeat),
      location: {
        mapLocation: data.mapLocation,
        latitude: Number(data.latitude),
        longitude: Number(data.longitude),
        photo: data.photos?.[0] || '', // handle file URL separately if needed
        address: data.hostelAddress,
        district: data.district,
        districtCode: data.districtCodeLGD,
        block: data.blockLGD,
        blockCode: data.blockCodeLGD
      },
      hostelType: data.hostelType?.value || '',
      hostelGender: data.hostelGender?.value || '',
      sector: data.hostelSector?.value || '',
      currentSanctionedSeat: Number(data.sanctionedSeatCurrentSession),
      admittedCurrentSanctionedSeat: Number(data.admittedSeatCurrentSession),
      hostelCategory: data.hostelCategory?.value || '',
      staff: data.superintendentName?.value ? [data.superintendentName.value] : []
    }

    try {
      let res

      if (id) {
        console.log('id :>> ', id)
      } else {
        res = await dispatch(createHostelAsync(payload))
      }

      if (res?.payload?.statusCode === 200) {
        console.log('res :>> ', res)
        toast.success(res?.payload?.message)
      }
    } catch (error) {
      console.log('error :>> ', error)
    }
  }

  useEffect(() => {
    dispatch(getAllHostelCategoryAsync({}))
  }, [])

  return (
    <Box>
      <CustomBreadcrumbs
        heading='Hostel Create'
        links={[
          { name: 'Dashboard', href: '/' },
          { name: 'Hostel', href: '/dashboard/master/hostel' },
          { name: 'Create Hostel' }
        ]}
      />

      <Card sx={{ p: 4, mx: 'auto', mt: 4 }}>
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={4}>
              {/* Dropdowns */}
              <Grid item xs={12} md={4}>
                <RHFAutocomplete
                  name='hostelCategory'
                  label='Hostel Category'
                  placeholder='Select Hostel Category'
                  options={HostelCategoryOptions}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFAutocomplete
                  name='hostelGender'
                  label='Hostel Gender'
                  placeholder='Select Hostel Gender'
                  options={HostelGender}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFAutocomplete name='hostelType' label='Hostel Type' placeholder='Hostel Type' options={HostelType} />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFAutocomplete
                  name='hostelSector'
                  label='Hostel Sector'
                  placeholder='Select Hostel Sector'
                  options={Sector}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFAutocomplete
                  name='superintendentName'
                  label='Superintendent Name'
                  placeholder='Select Name'
                  options={[
                    { label: 'Soma', value: 'soma' },
                    { label: 'Nihal', value: 'nihal' },
                    { label: 'John Doe', value: 'john' }
                  ]}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFAutocomplete
                  name='hostelGrade'
                  label='Sanctioned Seat of Hostel Grade'
                  placeholder='Select Grade'
                  options={[
                    { label: 'A', value: 'a' },
                    { label: 'B', value: 'b' },
                    { label: 'C', value: 'c' },
                    { label: 'D', value: 'd' }
                  ]}
                />
              </Grid>

              {/* Text Fields */}
              <Grid item xs={12} md={4}>
                <RHFTextField name='mapLocation' label='Map Location' placeholder='Enter Map Location' />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFTextField name='hostelName' label='Hostel Name' placeholder='Enter Hostel Name' />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFTextField name='hostelAddress' label='Hostel Address' placeholder='Enter Address' />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFTextField name='districtCodeLGD' label='District Code LGD' placeholder='Enter District Code' />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFTextField name='district' label='District' placeholder='Enter District' />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFTextField name='blockCodeLGD' label='Block Code LGD' placeholder='Enter Block Code' />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFTextField name='blockLGD' label='Block LGD' placeholder='Enter Block LGD' />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFTextField name='latitude' label='Latitude' placeholder='Enter Latitude' />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFTextField name='longitude' label='Longitude' placeholder='Enter Longitude' />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFTextField
                  name='originalSanctionedSeat'
                  label='Original Sanctioned Seat'
                  placeholder='Enter Seat Count'
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFTextField
                  name='sanctionedSeatCurrentSession'
                  label='Sanctioned Seat (Current Session)'
                  placeholder='Enter Value'
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <RHFTextField
                  name='admittedSeatCurrentSession'
                  label='Admitted Seat (Current Session)'
                  placeholder='Enter Value'
                />
              </Grid>

              <Grid item xs={12} md={12}>
                <RHFUpload name='photos' label='Upload Photos' />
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

export default HostelForm
