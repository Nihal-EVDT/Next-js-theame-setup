import { createAsyncThunk } from '@reduxjs/toolkit'

import AxiosClient from '@/utils/axios'

// get all 
export const getAllRoleAsync = createAsyncThunk('Role/getAllRoleAsync', async (data: object, toolkit) =>
  AxiosClient({
    toolkit,
    url: '/role',
    method: 'get',
    data
  })
)

// get by id all 
export const getByIdRoleAsync = createAsyncThunk('Role/getByIdRoleAsync', async (id:any, toolkit) =>
  AxiosClient({
    toolkit,
    url: `/role/${id}`,
    method: 'get',
  })
)

// create Role 
export const createRoleAsync = createAsyncThunk('Role/createRoleAsync', async (data: object, toolkit) =>
  AxiosClient({
    toolkit,
    url: '/role/create',
    method: 'post',
    data
  })
)

// update Role 
export const updateRoleAsync = createAsyncThunk('Role/updateRoleAsync', async ({id ,data}: {id:any,data:any}, toolkit) =>
  AxiosClient({
    toolkit,
    url: `/role/update/${id}`,
    method: 'patch',
    data
  })
)
