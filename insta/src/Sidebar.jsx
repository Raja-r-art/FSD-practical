import React from 'react'
 import { useNavigate } from 'react-router-dom'
function Sidebar() {
  
  const navigate =useNavigate()
  return (

    <>
    <div className='position-fixed'>
      <img src='src/assets/text.png' className='itext' />
    <div className='m-3'>
       <div className='features1'>
      <div onClick={()=>navigate("/")}><i className="bi bi-house-fill"></i>Home</div>
      <div><i className="bi bi-search"></i>Search</div>
      <div><i className="bi bi-compass-fill"></i>Explore</div>
      <div><i className="bi bi-file-play"></i>Reels</div>
      <div><i className="bi bi-heart-fill"></i>Notifications</div>
      <div><i className="bi bi-send-fill"></i>Messages</div>
      <div><i className="bi bi-plus-square-fill"></i>Create</div>
      <div onClick={()=>navigate("/profile")}><i className="bi bi-person-fill"></i>Profile</div>
    </div>
     <div className='features2'>
       <div><i className="bi bi-list"></i>More</div>
       <div onClick={()=>navigate("/login")}><i className="bi bi-box-arrow-right"></i>Logout</div>
     </div>
    </div>
    </div>
   
    </>
  )
}
export default Sidebar