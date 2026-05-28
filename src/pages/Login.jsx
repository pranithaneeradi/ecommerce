import { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"

import { AuthContext } from "../context/AuthContext"

import { toast } from "react-toastify"

function Login() {

  const navigate = useNavigate()

  const { login } = useContext(AuthContext)

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  function handleLogin(e) {

    e.preventDefault()

    // Fixed Credentials
    const correctUsername = "rahul"
    const correctPassword = "rahul@2021"

    if (
      username === correctUsername &&
      password === correctPassword
    ) {

      login()

      toast.success("Login Successful ✅")

      navigate("/")

    } else {

      toast.error("Invalid Username or Password ❌")
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-black">

      <form
        onSubmit={handleLogin}
        className="bg-white dark:bg-gray-900 border p-10 rounded-2xl shadow-xl w-96"
      >

        <h1 className="text-4xl font-bold mb-8 text-center text-black dark:text-white">
          Login
        </h1>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-3 rounded-lg w-full mb-4 text-black"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-3 rounded-lg w-full mb-6 text-black"
        />

        <button
          type="submit"
          className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-lg w-full transition"
        >
          Login
        </button>

        

      </form>

    </div>
  )
}

export default Login