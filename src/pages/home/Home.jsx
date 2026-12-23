import { useState } from 'react'
import { useLoaderData, useRevalidator, useRouteLoaderData } from 'react-router'

import http from '../../utils/http'

const Home = () => {
  const { currentUser } = useRouteLoaderData('root-user')
  const data = useLoaderData()
  const revalidator = useRevalidator()

  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const removeData = async (fakultas) => {
    setMessage('')
    setIsDeleting(true)

    try {
      const response = await http.delete(`/fakultas/${fakultas._id}`)

      if (response.status === 200) {
        setIsError(false)
        setMessage(
          response.data?.meta?.message ||
            `Fakultas ${fakultas.name} berhasil dihapus.`
        )
        revalidator.revalidate()
      }
    } catch (error) {
      setIsError(true)
      setMessage(
        error.response?.data?.meta?.message || 'Gagal menghapus data fakultas.'
      )
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-semibold">Hello, {currentUser?.name}</h1>

      {message && (
        <div
          role="alert"
          className={`alert ${isError ? 'alert-error' : 'alert-success'}`}
        >
          <span>{message}</span>
        </div>
      )}

      <table className="table-zebra table">
        <thead>
          <tr>
            <th>No</th>
            <th>Name</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {data?.items.map((fakultas, index) => (
            <tr key={fakultas._id}>
              <td>{index + 1}</td>
              <td>{fakultas.name}</td>
              <td className="space-x-2">
                <button className="btn btn-primary">EDIT</button>
                <button
                  className="btn btn-secondary"
                  onClick={() => removeData(fakultas)}
                  disabled={isDeleting}
                >
                  {isDeleting ? 'MENGHAPUS...' : 'HAPUS'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Home
