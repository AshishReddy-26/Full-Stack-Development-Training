import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav style={{ display: 'flex', gap: '10px', padding: '10px', background: '#eee' }}>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/user">User</Link>
    </nav>
  )
}

export default NavBar;
