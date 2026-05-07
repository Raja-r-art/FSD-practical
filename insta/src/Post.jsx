import React, { useEffect, useState } from 'react'

function Post() {
    const[Posts,setPosts]=useState([])
    useEffect(()=>{
        fetch("http://localhost:3000/feed")
        .then((data)=>data.json())
        .then((data)=>setPosts(data))
        .catch((error)=>
        console.log(error))
    },[])
  return (
    <div className='w-100'>
        {Posts.length>0?
        (
        <div>{Posts.map((post)=>(
            
            <div key={post.id} className='feed'> 
                <div className="d-flex align-items-center" >
                   <img src={post.profile} className='profile'/>
                    <h5 className='profilename'>{post.userName}</h5>
                </div> 
                <div>
                    <img src={post.image} className='post'/>
                </div>
                <div className='posticon d-flex gap-3'>
                     <div ><i className="bi bi-suit-heart-fill"></i></div>
                     <div><i class="bi bi-chat-fill"></i></div>
                     <div><i class="bi bi-send"></i></div>
                </div>
                <div className='iconscount posticon d-flex'>
                    <div><b>{post.likes}</b></div>
                    <div><b>{post.comments}</b></div>
                </div>
                <div className='posticon d-flex'>
                    <div>{post.userName+":"}</div>
                    <div>{post.caption}</div>
                </div>
             </div>
           
        
        ))}</div>
    ):(
            <div>Loading</div>
        )
        }
    </div>
  )
}

export default Post