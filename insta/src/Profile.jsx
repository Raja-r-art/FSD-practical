import React, { useEffect, useState } from 'react'
import axios from 'axios'
export default function Profile() {

const [profile,setProfile]=useState(null)
useEffect(()=>{
    axios.get("http://localhost:3000/myProfile")
    .then((data)=>{setProfile(data.data);console.log(profile)})
},[])
  function change(e) {
    const { name, value } = e.target
    setProfile(prev => ({
      ...prev,
      [name]: value
    }))
  }
  const update=async()=>{
    axios.put('http://localhost:3000/myProfile',profile)

  }
  return (
    <div className='d-flex' >{profile?
      <>
    <div className='m-5'>
    <img src={profile.profile} className='myProfile '></img>
    <h4>{profile.userName}</h4>
    
    </div>
    <div className='my-5'>
      <h3 >UserName</h3><input type='text' name="userName" value={profile.userName} onChange={change}/>
    </div>
    <div>
      <button className='btn btn-primary' onClick={update}>Update</button>
    </div>
      </>:
    <div>Loading</div>
    }</div>
  )
}