import { createSlice, isAnyOf } from '@reduxjs/toolkit'

import { createHostelCategoryAsync, getAllHostelCategoryAsync, getByIdHostelCategoryAsync, updateHostelCategoryAsync } from '../service/hostelCategory';


export interface HostelCategory {
  _id?: string;
  name?: string;
  status?: boolean;
  createdBy?: string | null;
  createdAt?: string;
}

interface HostelCategoryProp {
  isLoading: boolean
  isSubmitting: boolean
 hostelCategoryList:HostelCategory[]
 hostelCategoryGetById:any
 count:number
}

const initialState: HostelCategoryProp = {
  isLoading: false,
  isSubmitting: false,
  hostelCategoryList:[],
  count:0,
  hostelCategoryGetById:{}
}

const hostelCategorySlice = createSlice({
  name: 'hostelCategorySlice',
  initialState,
  reducers: {
   
  },
  extraReducers: builder => {
     // Get Hostel category ----------
    builder.addMatcher(isAnyOf(getAllHostelCategoryAsync.pending), state => {
      state.isLoading = true
    })
    builder.addMatcher(isAnyOf(getAllHostelCategoryAsync.fulfilled), (state, { payload }) => {
      state.isLoading = false
      state.hostelCategoryList = payload?.data
      state.count = payload?.count
    })
    builder.addMatcher(isAnyOf(getAllHostelCategoryAsync.rejected), state => {
      state.isLoading = false
      state.hostelCategoryList = []
    })

     // Get BY Id Hostel category ----------
    builder.addMatcher(isAnyOf(getByIdHostelCategoryAsync.pending), state => {
      state.isLoading = true
    })
    builder.addMatcher(isAnyOf(getByIdHostelCategoryAsync.fulfilled), (state, { payload }) => {
      state.isLoading = false
      state.hostelCategoryGetById = payload?.data

    //   state.count = payload?.count
    })
    builder.addMatcher(isAnyOf(getByIdHostelCategoryAsync.rejected), state => {
      state.isLoading = false
      state.hostelCategoryGetById = []
    })

    // -----------/ create Hostel category/-----------
    builder.addMatcher(isAnyOf(createHostelCategoryAsync.pending), state => {
      state.isSubmitting = true
    })
    builder.addMatcher(isAnyOf(createHostelCategoryAsync.fulfilled), state => {
      state.isSubmitting = false
     
    })
    builder.addMatcher(isAnyOf(createHostelCategoryAsync.rejected), state => {
      state.isSubmitting = false
    })

        // -----------/ update Hostel category/-----------
    builder.addMatcher(isAnyOf(updateHostelCategoryAsync.pending), state => {
      state.isSubmitting = true
    })
    builder.addMatcher(isAnyOf(updateHostelCategoryAsync.fulfilled), state => {
      state.isSubmitting = false
     
    })
    builder.addMatcher(isAnyOf(updateHostelCategoryAsync.rejected), state => {
      state.isSubmitting = false
    })

   
  }
})

export default hostelCategorySlice.reducer
