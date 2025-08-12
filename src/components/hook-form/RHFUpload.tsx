'use client'

import { useCallback } from 'react'

import { useDropzone } from 'react-dropzone'
import { Box, Typography, Stack, IconButton } from '@mui/material'
import { Controller, useFormContext } from 'react-hook-form'
import { Icon } from '@iconify/react/dist/iconify.js'

// import UploadIcon from '@mui/icons-material/UploadFile'
// import DeleteIcon from '@mui/icons-material/Delete'

interface RHFUploadProps {
  name: string
  label?: string
  multiple?: boolean
}

export default function RHFUpload({ name, label, multiple = true }: RHFUploadProps) {
  const { control, setValue, watch } = useFormContext()
  const files = watch(name) || []

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setValue(name, multiple ? [...files, ...acceptedFiles] : acceptedFiles, { shouldValidate: true })
    },
    [files, multiple, name, setValue]
  )

  const handleRemove = (index: number) => {
    const updatedFiles = [...files]

    updatedFiles.splice(index, 1)
    setValue(name, updatedFiles)
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple
  })

  return (
    <Controller
      name={name}
      control={control}
      render={() => (
        <Box>
          {label && (
            <Typography variant='subtitle2' sx={{ mb: 1 }}>
              {label}
            </Typography>
          )}

          <Box
            {...getRootProps()}
            sx={{
              border: '2px dashed #ccc',
              borderRadius: 2,
              p: 3,
              textAlign: 'center',
              cursor: 'pointer',
              backgroundColor: isDragActive ? '#f5f5f5' : 'transparent'
            }}
          >
            <input {...getInputProps()} />
            <Stack spacing={1} alignItems='center'>
              {/* <UploadIcon /> */}
              <Icon icon='uim:upload-alt' width='50' height='50' />
              <Typography variant='body2'>
                {isDragActive ? 'Drop the files here ...' : 'Drag & drop files here, or click to select'}
              </Typography>
            </Stack>
          </Box>

          {/* Preview selected files */}
          {files?.length > 0 && (
            <Box mt={2}>
              {files.map((file: File, index: number) => (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    p: 1,
                    border: '1px solid #e0e0e0',
                    borderRadius: 1,
                    mb: 1
                  }}
                >
                  <Typography variant='body2' noWrap>
                    {file.name}
                  </Typography>
                  <IconButton onClick={() => handleRemove(index)} size='small'>
                    <Icon icon='icon-park-twotone:delete' width='24' height='24' />
                  </IconButton>
                </Box>
              ))}
            </Box>
          )}
        </Box>
      )}
    />
  )
}
