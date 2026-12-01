import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

const Auth = ({children}) => {
    const token = localStorage.getItem("access_token")
    const navigate = useNavigate()

    useEffect(()=>{
        if(!token){
            navigate("/login")
        }
    },[navigate, token])

    return (
        <div>
            {children}
        </div>
    )
}

export default Auth