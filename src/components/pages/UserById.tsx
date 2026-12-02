import axios from "axios"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"

const api = "https://test-swagger-2ph6.onrender.com/users"

type User = {
  id: number
  name: string
  email: string
  role: string
  city: string
}

const UserById = () => {
  const { id } = useParams()

  const [user, setUser] = useState<User>({
    id: 0,
    name: "",
    email: "",
    role: "",
    city: "",
  })

  async function GetUserById() {
    const { data } = await axios.get(api + "/" + id, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("access_token"),
      },
    })
    setUser(data)
  }

  useEffect(() => {
    GetUserById()
  }, [id])

  return (
    <div className="p-5">
      <div className="border p-5 rounded-xl max-w-sm grid gap-3">
        <h2>ID: {user.id}</h2>
        <h2>Name: {user.name}</h2>
        <p>Email: {user.email}</p>
        <p>Role: {user.role}</p>
        <p>City: {user.city}</p>
        <Link to="/users" className="border p-3 rounded text-center">
          Back
        </Link>
      </div>
    </div>
  )
}

export default UserById