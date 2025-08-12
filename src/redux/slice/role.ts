import { createSlice, isAnyOf } from '@reduxjs/toolkit'

import { createRoleAsync, getAllRoleAsync, getByIdRoleAsync, updateRoleAsync } from '../service/role';


export interface Role {
  _id?: string;
  name?: string;
  status?: boolean;
  createdBy?: string | null;
  createdAt?: string;
}

interface authProp {
  isLoading: boolean
  isSubmitting: boolean
 RoleList:Role[]
 roleGetById:any
 count:number
}

const initialState: authProp = {
  isLoading: false,
  isSubmitting: false,
  RoleList:[],
  count:0,
  roleGetById:{}
}

const RoleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
   
  },
  extraReducers: builder => {
     // Get role  ----------
    builder.addMatcher(isAnyOf(getAllRoleAsync.pending), state => {
      state.isLoading = true
    })
    builder.addMatcher(isAnyOf(getAllRoleAsync.fulfilled), (state, { payload }) => {
      state.isLoading = false
      state.RoleList = payload?.data
      state.count = payload?.count
    })
    builder.addMatcher(isAnyOf(getAllRoleAsync.rejected), state => {
      state.isLoading = false
      state.RoleList = []
    })

     // Get BY Id role  ----------
    builder.addMatcher(isAnyOf(getByIdRoleAsync.pending), state => {
      state.isLoading = true
    })
    builder.addMatcher(isAnyOf(getByIdRoleAsync.fulfilled), (state, { payload }) => {
      state.isLoading = false
      state.roleGetById = payload?.data

    //   state.count = payload?.count
    })
    builder.addMatcher(isAnyOf(getByIdRoleAsync.rejected), state => {
      state.isLoading = false
      state.roleGetById = []
    })

    // -----------/ create role /-----------
    builder.addMatcher(isAnyOf(createRoleAsync.pending), state => {
      state.isSubmitting = true
    })
    builder.addMatcher(isAnyOf(createRoleAsync.fulfilled), state => {
      state.isSubmitting = false
     
    })
    builder.addMatcher(isAnyOf(createRoleAsync.rejected), state => {
      state.isSubmitting = false
    })

     // -----------/ update role /-----------
    builder.addMatcher(isAnyOf(updateRoleAsync.pending), state => {
      state.isSubmitting = true
    })
    builder.addMatcher(isAnyOf(updateRoleAsync.fulfilled), state => {
      state.isSubmitting = false
     
    })
    builder.addMatcher(isAnyOf(updateRoleAsync.rejected), state => {
      state.isSubmitting = false
    })

   
  }
})

export default RoleSlice.reducer
