import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from './assets/logo.png'
import './Login.css'

function Signup() {
  const [email, setEmail] = useState('')
  const [fullName, setFullName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email && fullName && username && password) {
      navigate('/login')
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <img src={logo} alt="Instagram" className="login-logo" />
        <p style={{color: '#8e8e8e', fontSize: '17px', fontWeight: '600', margin: '0 40px 20px'}}>
          Sign up to see photos and videos from your friends.
        </p>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Username"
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
          <button type="submit">Sign up</button>
        </form>
      </div>
      <div className="signup-box">
        Have an account? <a href="/login">Log in</a>
      </div>
    </div>
  )
}

export default Signup
