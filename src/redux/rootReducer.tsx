import { combineReducers } from 'redux'
import storage from 'redux-persist/lib/storage'

import AuthSlice from './slice/login'
import StaffSlice from './slice/staff'
import roleSlice from './slice/role'

import hostelCategorySlice from './slice/hostelCategory'

export const rootPersistConfig = {
  key: 'root',
  storage,
  keyPrefix: 'redux-',
  whitelist: []
}

export const productPersistConfig = {
  key: 'product',
  storage,
  keyPrefix: 'redux-',
  whitelist: ['sortBy', 'checkout']
}

const rootReducer = combineReducers({
  auth: AuthSlice,
  staff: StaffSlice,
  role: roleSlice,
  hostelCategory: hostelCategorySlice
})

export default rootReducer
