import React from 'react'
import { createRoot } from 'react-dom/client'

/* 1. Big blue container (whole card) */
const containerStyle = {
  backgroundColor: '#C2E6F4',
  padding: '80px 40px',
  borderRadius: '30px',
  textAlign: 'center',
  maxWidth: '1100px',
  margin: '40px auto',
  fontFamily: 'Helvetica Neue',
}

/* 2. Text below the title */
const subtitleStyle = {
  marginBottom: '40px',
}

/* 3. Row that holds inputs side-by-side */
const inputRowStyle = {
  display: 'flex',
  gap: '20px',
  justifyContent: 'center',
  marginBottom: '30px',
  flexWrap: 'wrap',
}

/* 4. Input look */
const inputStyle = {
  padding: '14px 18px',
  borderRadius: '10px',
  border: 'none',
  minWidth: '220px',
  outline: 'none',
}

/* 5. Button look */
const buttonStyle = {
  backgroundColor: '#f57c7c',
  color: 'white',
  border: 'none',
  padding: '14px 60px',
  borderRadius: '12px',
  cursor: 'pointer',
  fontSize: '16px',
}

/* 6. What gets rendered */
const app = (
  <div style={containerStyle}>
    <h1>SUBSCRIBE</h1>

    <p style={subtitleStyle}>
      Sign up with your email address to receive news and updates.
    </p>

    <div style={inputRowStyle}>
      <input type="text" placeholder="First Name" style={inputStyle} />
      <input type="text" placeholder="Last Name" style={inputStyle} />
      <input type="email" placeholder="Email" style={inputStyle} />
    </div>

    <button style={buttonStyle}>Subscribe</button>
  </div>
)

/* 7. Mount to DOM */
const root = createRoot(document.getElementById('root'))
root.render(app)
