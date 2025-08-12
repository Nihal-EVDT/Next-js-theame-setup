// Next Imports
import { redirect } from 'next/navigation'

import type { Metadata } from 'next'

// Component Imports
import Login from '@views/Login'

// Server Action Imports
// import { getServerMode } from '@core/utils/serverHelpers'

export const metadata: Metadata = {
  title: 'Login',
  description: 'Login to your account'
}

const LoginPage = () => {
  // Vars
  // const mode = getServerMode()

  const session: string | null = '';

  if (session) {
    redirect('/dashboard/home');
  }


  return <Login />
}

export default LoginPage
