import { useEffect } from 'react'
import { Outlet, useNavigate, useRouteLoaderData } from 'react-router'

function ProtectedLayout() {
  const navigate = useNavigate()
  const { token } = useRouteLoaderData('root-user')

  useEffect(() => {
    if (!token) {
      navigate('/')
    }
  }, [token, navigate])

  return (
    <main>
      <Outlet />
    </main>
  )
}

export default ProtectedLayout
