import { createAsyncThunk } from '@reduxjs/toolkit'

import AxiosClient from '@/utils/axios'

// get all 
export const getAllStaffAsync = createAsyncThunk('staff/getAllStaffAsync', async (data: object, toolkit) =>
  AxiosClient({
    toolkit,
    url: '/staff',
    method: 'get',
    data
  })
)

// get by id all 
export const getByIdStaffAsync = createAsyncThunk('staff/getByIdStaffAsync', async (id:any, toolkit) =>
  AxiosClient({
    toolkit,
    url: `/staff/${id}`,
    method: 'get',
  })
)

// create staff 
export const createStaffAsync = createAsyncThunk('staff/createStaffAsync', async (data: object, toolkit) =>
  AxiosClient({
    toolkit,
    url: '/staff/create',
    method: 'post',
    data
  })
)

// update staff 
export const updateStaffAsync = createAsyncThunk('staff/updateStaffAsync', async ({id,data}:{id:any,data: object}, toolkit) =>
  AxiosClient({
    toolkit,
    url: `/staff/update/${id}`,
    method: 'patch',
    data
  })
)
