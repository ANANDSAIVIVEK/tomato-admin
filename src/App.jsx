import React from 'react'
import NavBar from './components/NavBar/NavBar'
const App = () => {
  return (
    <div>
      <NavBar/>
      <hr />
      <div className="app-content">
        <sidebar/>
      </div>
    </div>
  )
}

export default App
