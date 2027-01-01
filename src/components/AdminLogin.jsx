import { useState } from 'react'
import './AdminLogin.css'

// Public demo passphrase. This is not a secret and is shown on the login screen.
const DEMO_PASSWORD = 'demo'

function AdminLogin({ onAuthenticate }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (password === DEMO_PASSWORD) {
      setError('')
      onAuthenticate()
      return
    }

    setError('Incorrect demo password. Please try again.')
    setPassword('')
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h1>Admin Login</h1>
        <p>
          This is a demo-only client-side check. It is not real security.
          Anyone can open the admin tools in this frontend app.
        </p>
        <p className="admin-login-demo-hint">
          Demo password: <strong>{DEMO_PASSWORD}</strong>
        </p>
        <form onSubmit={handleSubmit}>
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            placeholder="Enter demo password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoFocus
          />
          <button type="submit">Enter Portal</button>
          {error && <p className="error-message">{error}</p>}
        </form>
      </div>
    </div>
  )
}

export default AdminLogin
