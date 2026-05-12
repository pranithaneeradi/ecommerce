import { useState, useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

import { toast } from "react-toastify"

function Login() {

  const [username, setUsername] = useState("")

  const { login } = useContext(AuthContext)

  const navigate = useNavigate()

  function handleLogin() {

    login(username)

    toast.success("Login Successful 🎉")

    navigate("/")
  }

  return (
    <div className="p-10">

      <h1 className="text-4xl font-bold mb-6">
        Login Page
      </h1>

      <input
        type="text"
        placeholder="Enter username"
        className="border p-3 rounded-lg w-full mb-4 text-black"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button
        onClick={handleLogin}
        className="bg-black text-white px-6 py-3 rounded-lg"
      >
        Login
      </button>

    </div>
  )
}

export default Login