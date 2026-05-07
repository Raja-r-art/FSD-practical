import React from 'react'
import { useParams } from 'react-router-dom'
import { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
function ViewStory() {
const navigate =useNavigate()
  const {id,ret}=useParams()
const [story,setStory]=useState([])
  useEffect(()=>{
fetch(`http://localhost:3000/stroies/${id}`)
.then((data)=>data.json()) 
.then((data)=>setStory(data))
.catch((error)=>console.log(error))
},[id])
if (id >ret ||id<=0){
  navigate('/')
}
  return (
    <div>{story?
    <div className='d-flex justify-content-center align-items-center'>
      <Link to={`http://localhost:5173/story/${Number(id)-1}/${ret}`}><i className="bi bi-arrow-left-circle-fill"></i></Link>
      <img className="vh-100" src={story.storyimage}/>
      <Link to={`http://localhost:5173/story/${Number(id)+1}/${ret}`}><i className="bi bi-arrow-right-circle-fill"></i></Link>
    </div>
    
    // http://localhost:5173/story/1
    
    :<h1>Loading</h1>}</div>
  )
}

export default ViewStory 