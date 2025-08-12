import { createAsyncThunk } from '@reduxjs/toolkit'

import AxiosClient from '@/utils/axios'

// get all 
export const getAllHostelAsync = createAsyncThunk('Hostel/getAllHostelAsync', async (data: object, toolkit) =>
  AxiosClient({
    toolkit,
    url: '/hostel',
    method: 'get',
    data
  })
)

// get by id all 
export const getByIdHostelAsync = createAsyncThunk('Hostel/getByIdHostelAsync', async (id:any, toolkit) =>
  AxiosClient({
    toolkit,
    url: `/hostel/${id}`,
    method: 'get',
  })
)

// create Hostel 
export const createHostelAsync = createAsyncThunk('Hostel/createHostelAsync', async (data: object, toolkit) =>
  AxiosClient({
    toolkit,
    url: '/hostel/create',
    method: 'post',
    data
  })
)

// update Hostel 
export const updateHostelAsync = createAsyncThunk('Hostel/updateHostelAsync', async ({id ,data}: {id:any,data:any}, toolkit) =>
  AxiosClient({
    toolkit,
    url: `/hostel/update/${id}`,
    method: 'patch',
    data
  })
)


// delete Hostel 
// export const updateHostelAsync = createAsyncThunk('Hostel/updateHostelAsync', async ({id ,data}: {id:any,data:any}, toolkit) =>
//   AxiosClient({
//     toolkit,
//     url: `/hostel-/update/${id}`,
//     method: 'delete',
//     data
//   })
// )
