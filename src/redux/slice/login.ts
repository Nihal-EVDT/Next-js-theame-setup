import { createSlice, isAnyOf } from '@reduxjs/toolkit'

import { userLoginAsync } from '../service/login'


interface authProp {
  isLoading: boolean
  isSubmitting: boolean
  token: string
  otpInfo: {
    otp: number
    phone: number
  }

  verified: {
    _id: string
    name: string
    phone: number
    token: string
    accountType: string
    expiryTime: string
  }

  alert: {
    type: string
    message: string
  }
}

const initialState: authProp = {
  isLoading: false,
  isSubmitting: false,
  token: '',
  otpInfo: {
    otp: 0,
    phone: 0
  },

  verified: {
    _id: '',
    name: '',
    phone: 0,
    token: '',
    accountType: '',
    expiryTime: ''
  },

  alert: {
    type: '',
    message: ''
  }
}

const AuthSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAlert(state) {
      state.alert = { type: '', message: '' }
    },
    clearOtpInfo(state) {
      state.otpInfo = {
        otp: 0,
        phone: 0
      }
    },
    logout(state) {
      state.token = ''
    }
  },
  extraReducers: builder => {
    // -----------/ Register /-----------
    builder.addMatcher(isAnyOf(userLoginAsync.pending), state => {
      state.isSubmitting = true
    })
    builder.addMatcher(isAnyOf(userLoginAsync.fulfilled), state => {
      state.isSubmitting = false
      state.alert = { type: 'success', message: 'Registration successful.' }
    })
    builder.addMatcher(isAnyOf(userLoginAsync.rejected), state => {
      state.isSubmitting = false
      state.alert = { type: 'error', message: 'Registration failed.' }
    })

   
  }
})

export const { clearAlert, logout } = AuthSlice.actions
export default AuthSlice.reducer
