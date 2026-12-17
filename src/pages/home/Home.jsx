import { useLoaderData, useRouteLoaderData } from 'react-router'

const Home = () => {
  const { currentUser } = useRouteLoaderData('root-user')
  const data = useLoaderData()

  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center">
      <h1 className="text-2xl font-semibold">Hello, {currentUser?.name}</h1>
      <div>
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
                  <button className="btn btn-secondary">HAPUS</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Home
