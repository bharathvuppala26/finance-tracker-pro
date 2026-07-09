import React from 'react'

function Header({darkMode, setDarkMode}) {
  return (
    <header className='header'>
        <h1>Finance Tracker</h1>
        <p className='subtitle'>
            Track your income and expenses.
        </p>
        <button className='theme-btn' onClick={()=>setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
    </header>
  )
}

export default Header;