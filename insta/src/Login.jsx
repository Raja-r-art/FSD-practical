import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from './assets/logo.png'
import './Login.css'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (username && password) {
      navigate('/')
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <img src={logo} alt="Instagram" className="login-logo" />
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Phone number, username, or email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Log in</button>
        </form>
        <div className="divider">
          <span>OR</span>
        </div>
        <a href="#" className="forgot-password">Forgot password?</a>
      </div>
      <div className="signup-box">
        Don't have an account? <a href="/signup">Sign up</a>
      </div>
    </div>
  )
}

export default Login
