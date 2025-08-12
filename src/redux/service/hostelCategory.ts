import { createAsyncThunk } from '@reduxjs/toolkit'

import AxiosClient from '@/utils/axios'

// get all 
export const getAllHostelCategoryAsync = createAsyncThunk('HostelCategory/getAllHostelCategoryAsync', async (data: object, toolkit) =>
  AxiosClient({
    toolkit,
    url: '/hostel-category',
    method: 'get',
    data
  })
)

// get by id all 
export const getByIdHostelCategoryAsync = createAsyncThunk('HostelCategory/getByIdHostelCategoryAsync', async (id:any, toolkit) =>
  AxiosClient({
    toolkit,
    url: `/hostel-category/${id}`,
    method: 'get',
  })
)

// create HostelCategory 
export const createHostelCategoryAsync = createAsyncThunk('HostelCategory/createHostelCategoryAsync', async (data: object, toolkit) =>
  AxiosClient({
    toolkit,
    url: '/hostel-category/create',
    method: 'post',
    data
  })
)

// update HostelCategory 
export const updateHostelCategoryAsync = createAsyncThunk('HostelCategory/updateHostelCategoryAsync', async ({id ,data}: {id:any,data:any}, toolkit) =>
  AxiosClient({
    toolkit,
    url: `/hostel-category/update/${id}`,
    method: 'patch',
    data
  })
)


// delete HostelCategory 
// export const updateHostelCategoryAsync = createAsyncThunk('HostelCategory/updateHostelCategoryAsync', async ({id ,data}: {id:any,data:any}, toolkit) =>
//   AxiosClient({
//     toolkit,
//     url: `/hostel-category/update/${id}`,
//     method: 'delete',
//     data
//   })
// )
