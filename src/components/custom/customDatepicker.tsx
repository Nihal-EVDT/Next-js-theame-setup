'use client'

import { Controller, useFormContext } from 'react-hook-form'

import AppReactDatepicker from './AppReactDatepicker'
import CustomTextField from '@/@core/components/mui/TextField'

interface Props {
  personal: { dobCompulsory: boolean }
  label: string
  name: string
}

const CustomDatePicker = ({ name, personal, label }: Props) => {
  const {
    control,
    formState: { errors }
  } = useFormContext()

  return (
    <Controller
      name={name}
      control={control}
      rules={{ required: personal?.dobCompulsory ? 'This is required field.' : false }}
      render={({ field: { value, onChange } }) => (
        <AppReactDatepicker
          selected={value}
          showYearDropdown
          showMonthDropdown
          onChange={onChange}
          placeholderText='DD MMM YYYY'
          dateFormat='dd MMM yyyy'
          dropdownMode='select'
          customInput={
            <CustomTextField
              fullWidth
              label={`${label} ${personal?.dobCompulsory ? '' : ''}`}
              value={value}
              onChange={onChange}
              error={!!errors?.dob}
              helperText={typeof errors?.dob?.message === 'string' ? errors.dob.message : undefined}
            />
          }
        />
      )}
    />
  )
}

export default CustomDatePicker
