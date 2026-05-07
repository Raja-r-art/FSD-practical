import React from 'react'
import Sidebar from './Sidebar'
import Feed from './Feed'
import Suggestion from './Suggestion'
import Stories from './Stories.jsx'
function App() {
  return (
    <>
      <div className='d-flex  vh-100 '>
          <div className='sidebar'><Sidebar/></div>
          <div className='bfeed'><Feed/></div>
          <div className='suggestion'><Suggestion/></div>      
      </div>

    </>
    
  )
}

export default App

