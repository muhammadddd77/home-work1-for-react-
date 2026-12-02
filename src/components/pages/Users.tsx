import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";

const api = "https://test-swagger-2ph6.onrender.com/users";

type User = {
  id: number
  name: string
  email: string
  role: string
  city: string
}

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("user")
  const [city, setCity] = useState("")

  const [editId, setEditId] = useState<number | null>(null);

  async function GetUsers() {
    try {
      const { data } = await axios.get(api, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token"),
        },
      });

      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  }

  async function AddUser() {
    try {
      let obj = {
        name: name,
        email: email,
        password: password,
        role: role,
        city: city,
      };

      await axios.post(api, obj, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token"),
        },
      })

      setName("");
      setEmail("");
      setPassword("");
      setRole("user");
      setCity("");

      GetUsers();
    } catch (error) {
      console.log(error);
    }
  }

  async function UpdateUser() {
    try {
      let obj = {
        name: name,
        email: email,
        role: role,
        city: city,
      };

      await axios.put(api + "/" + editId, obj, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token"),
        },
      })
      setEditId(null)
      setName("")
      setEmail("")
      setPassword("")
      setRole("user")
      setCity("")
      GetUsers()

    } catch (error) {
      console.log(error)
    }
  }

  async function DeleteUser(id: number) {
    try {
      await axios.delete(api + "/" + id, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("access_token"),
        },
      })
      GetUsers()
    } catch (error) {
      console.log(error)
    }
  }

  function EditUser(user: User) {
    setEditId(user.id)
    setName(user.name)
    setEmail(user.email)
    setRole(user.role)
    setCity(user.city)
  }

  function handleSubmit(e: any) {
    e.preventDefault();

    if (editId === null) {
      AddUser();
    } else {
      UpdateUser();
    }
  }

  useEffect(() => {
    GetUsers();
  }, []);

  return (
    <div className="p-5">

      <form onSubmit={handleSubmit} className="grid gap-3 max-w-sm border p-5 rounded-xl mb-8">
        <h2 className="font-bold">{editId === null ? "Add User" : "Edit User"}</h2>
        <input className="border p-2 rounded" type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="border p-2 rounded" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        {editId === null && (
          <input className="border p-2 rounded" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        )}

        <select className="border p-2 rounded" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <input className="border p-2 rounded" type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} required />
        <button type="submit" className="border p-2 rounded bg-black text-white">
          {editId === null ? "Add User" : "Update User"}
        </button>

        {editId !== null && (
          <button type="button" onClick={() => { setEditId(null); setName(""); setEmail(""); setPassword(""); setRole("user"); setCity("");}}
            className="border p-2 rounded">
            Cancel
          </button>)}
      </form>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-3">ID</th>
            <th className="border p-3">Name</th>
            <th className="border p-3">Email</th>
            <th className="border p-3">Role</th>
            <th className="border p-3">City</th>
            <th className="border p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((e) => {
            return (
              <tr key={e.id}>
                <td className="border p-3">{e.id}</td>
                <td className="border p-3">{e.name}</td>
                <td className="border p-3">{e.email}</td>
                <td className="border p-3">{e.role}</td>
                <td className="border p-3">{e.city}</td>
                <td className="border p-3">
                  <div className="flex gap-2">
                    <Link to={`/users/${e.id}`} className="border p-2 rounded">
                      More
                    </Link>
                    <button onClick={() => EditUser(e)} className="border p-2 rounded">Edit</button>

                    <button onClick={() => DeleteUser(e.id)} className="border border-red-500 text-red-500 p-2 rounded">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>)})}
        </tbody>
      </table>
    </div>
  )
}

export default Users