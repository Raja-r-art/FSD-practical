import React, {  useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
function Stories() {
  const [story,setStory]=useState([])
  useEffect(()=>{
fetch("http://localhost:3000/stroies")
.then((data)=>data.json()) 
.then((data)=>setStory(data))
.catch((error)=>console.log(error))
},[])
const navigate=useNavigate()
let ret=0
  return (
   <>
      <div className='story'>
       <div className='d-none'> {ret=story.length}</div>
{story.length>0?(
  story.map((stories)=>(
    <>
       <div key={stories.id}  className="story-item mx-2" onClick={()=>{navigate(`/story/${stories.id}/${ret}`)}}>
            <div className='story-ring'>
              <img src={stories.profile} className='story-dp' /> 
            </div>
            <p className="story-name" style={{width:"50px"}}>{stories.userName}</p>
      
        </div>
        </>

       ))):(
<h1>Loading</h1>
        )
      }
      </div> 


 </>
  )
}

export default Stories