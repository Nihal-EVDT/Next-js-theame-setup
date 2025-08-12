import { createAsyncThunk } from '@reduxjs/toolkit'

import AxiosClient from '@/utils/axios'

// login User
export const userLoginAsync = createAsyncThunk('userLoginAsync', async (data: object, toolkit) =>
  AxiosClient({
    toolkit,
    url: '/auth/signin',
    method: 'post',
    data
  })
)
