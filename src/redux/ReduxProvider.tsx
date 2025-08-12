// src/redux/ReduxProvider.tsx
'use client'
import type { ReactNode } from 'react'

import { Provider } from 'react-redux'

import { PersistGate } from 'redux-persist/integration/react'

import { Toaster } from 'react-hot-toast'

import { store, persistor } from './store'

interface ReduxProviderProps {
  children: ReactNode
}

const ReduxProvider = ({ children }: ReduxProviderProps) => {
  return (
    <Provider store={store}>
      <Toaster position='top-right' />
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  )
}

export default ReduxProvider
