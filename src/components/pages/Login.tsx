import { saveToken } from "../../lib/token"
import axios from "axios"
import { useNavigate } from "react-router"

const api = "https://test-swagger-2ph6.onrender.com"

const Login = () => {
  const navigate = useNavigate()

  async function LoginFn(obj: any) {
    try {
      const { data } = await axios.post(api + "/auth/login", obj);

      if (data.token) {
        saveToken(data.token);
        navigate(-1)
      }
    } catch (error) {
      console.log(error)
    }
  }

  function handleSubmit(e: any) {
    e.preventDefault()

    let obj = {
      email: e.target.email.value,
      password: e.target.password.value,
    }
    LoginFn(obj)
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="grid w-[250px] mx-auto gap-5">
        <input className="p-2 border-2 rounded-2xl" type="text" name="email" placeholder="email" />
        <input className="p-2 border-2 rounded-2xl" type="text" name="password" placeholder="Password" />
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default Login