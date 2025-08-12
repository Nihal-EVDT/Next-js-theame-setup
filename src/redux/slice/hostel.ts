import { createSlice, isAnyOf } from '@reduxjs/toolkit'

import { createHostelAsync, getAllHostelAsync, getByIdHostelAsync, updateHostelAsync } from '../service/hostel';


export interface Hostel {
  _id?: string;
  name?: string;
  status?: boolean;
  createdBy?: string | null;
  createdAt?: string;
}

interface HostelProp {
  isLoading: boolean
  isSubmitting: boolean
 hostelList:Hostel[]
 hostelGetById:any
 count:number
}

const initialState: HostelProp = {
  isLoading: false,
  isSubmitting: false,
  hostelList:[],
  count:0,
  hostelGetById:{}
}

const hostelSlice = createSlice({
  name: 'hostelSlice',
  initialState,
  reducers: {
   
  },
  extraReducers: builder => {
     // Get Hostel  ----------
    builder.addMatcher(isAnyOf(getAllHostelAsync.pending), state => {
      state.isLoading = true
    })
    builder.addMatcher(isAnyOf(getAllHostelAsync.fulfilled), (state, { payload }) => {
      state.isLoading = false
      state.hostelList = payload?.data
      state.count = payload?.count
    })
    builder.addMatcher(isAnyOf(getAllHostelAsync.rejected), state => {
      state.isLoading = false
      state.hostelList = []
    })

     // Get BY Id Hostel  ----------
    builder.addMatcher(isAnyOf(getByIdHostelAsync.pending), state => {
      state.isLoading = true
    })
    builder.addMatcher(isAnyOf(getByIdHostelAsync.fulfilled), (state, { payload }) => {
      state.isLoading = false
      state.hostelGetById = payload?.data

    //   state.count = payload?.count
    })
    builder.addMatcher(isAnyOf(getByIdHostelAsync.rejected), state => {
      state.isLoading = false
      state.hostelGetById = []
    })

    // -----------/ create Hostel /-----------
    builder.addMatcher(isAnyOf(createHostelAsync.pending), state => {
      state.isSubmitting = true
    })
    builder.addMatcher(isAnyOf(createHostelAsync.fulfilled), state => {
      state.isSubmitting = false
     
    })
    builder.addMatcher(isAnyOf(createHostelAsync.rejected), state => {
      state.isSubmitting = false
    })

        // -----------/ update Hostel /-----------
    builder.addMatcher(isAnyOf(updateHostelAsync.pending), state => {
      state.isSubmitting = true
    })
    builder.addMatcher(isAnyOf(updateHostelAsync.fulfilled), state => {
      state.isSubmitting = false
     
    })
    builder.addMatcher(isAnyOf(updateHostelAsync.rejected), state => {
      state.isSubmitting = false
    })

   
  }
})

export default hostelSlice.reducer
