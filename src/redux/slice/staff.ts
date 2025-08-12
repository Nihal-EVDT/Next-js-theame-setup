import { createSlice, isAnyOf } from '@reduxjs/toolkit'

import { createStaffAsync, getAllStaffAsync, getByIdStaffAsync, updateStaffAsync } from '../service/staff'


export interface Staff {
  _id?: string;
  name?: string;
  email?: string;
  phone?: number;
  gender?: 'male' | 'female' | 'other';
  userName?: string | number;
  role?: 'superadmin' | 'admin' | 'staff' | string;
  status?: boolean;
  createdBy?: string | null;
  createdAt?: string;
  grade?:object | any| null
}

interface authProp {
  isLoading: boolean
  isSubmitting: boolean
 staffList:Staff[]
 staffGetById:any
 count:number
}

const initialState: authProp = {
  isLoading: false,
  isSubmitting: false,
  staffList:[],
  count:0,
  staffGetById:{}


}

const StaffSlice = createSlice({
  name: 'staff',
  initialState,
  reducers: {
   
  },
  extraReducers: builder => {
     // Get Staff  ----------
    builder.addMatcher(isAnyOf(getAllStaffAsync.pending), state => {
      state.isLoading = true
    })
    builder.addMatcher(isAnyOf(getAllStaffAsync.fulfilled), (state, { payload }) => {
      state.isLoading = false
      state.staffList = payload?.data
      state.count = payload?.count
    })
    builder.addMatcher(isAnyOf(getAllStaffAsync.rejected), state => {
      state.isLoading = false
      state.staffList = []
    })

     // Get BY Id Staff  ----------
    builder.addMatcher(isAnyOf(getByIdStaffAsync.pending), state => {
      state.isLoading = true
    })
    builder.addMatcher(isAnyOf(getByIdStaffAsync.fulfilled), (state, { payload }) => {
      state.isLoading = false
      state.staffGetById = payload?.data

    //   state.count = payload?.count
    })
    builder.addMatcher(isAnyOf(getByIdStaffAsync.rejected), state => {
      state.isLoading = false
      state.staffGetById = []
    })

    // -----------/ create staff /-----------
    builder.addMatcher(isAnyOf(createStaffAsync.pending), state => {
      state.isSubmitting = true
    })
    builder.addMatcher(isAnyOf(createStaffAsync.fulfilled), state => {
      state.isSubmitting = false
     
    })
    builder.addMatcher(isAnyOf(createStaffAsync.rejected), state => {
      state.isSubmitting = false
    })

      // -----------/ update staff /-----------
    builder.addMatcher(isAnyOf(updateStaffAsync.pending), state => {
      state.isSubmitting = true
    })
    builder.addMatcher(isAnyOf(updateStaffAsync.fulfilled), state => {
      state.isSubmitting = false
     
    })
    builder.addMatcher(isAnyOf(updateStaffAsync.rejected), state => {
      state.isSubmitting = false
    })


   
  }
})

export default StaffSlice.reducer
