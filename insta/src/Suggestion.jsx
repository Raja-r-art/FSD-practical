import React, { useEffect, useState } from 'react'

function Suggestion() {

  const [myProfile,setProfile]=useState([null])
  const [suggestion,setSuggestion]=useState([])
  useEffect(()=>{
    fetch("http://localhost:3000/myProfile")
    .then((data)=>data.json())
    .then((data)=>setProfile(data))
    .catch((error)=>console.log(error))
  })
   useEffect(()=>{
    fetch("http://localhost:3000/suggestions")
    .then((data)=>data.json())
    .then((data)=>setSuggestion(data))
    .catch((error)=>console.log(error))
  })
    if (!myProfile) return <h1>Loading...</h1>

  return (
    <div>
      <div className="wholeSuggestions">
        <div className="left">
          <img src={myProfile.profile} className="myProfile" />
          <h5 className="suggestionname">{myProfile.userName}</h5>
        </div>
        <h6 className="actionBtn">Switch</h6>
      </div>
      <div className="suggestHeader">
        <h5 >Suggested for you</h5>
        <h5 className="actionBtn">See All</h5>
      </div>
      {suggestion.map(user => (
        <div key={user.id} className="wholeSuggestions">
          <div className="left">
            <img src={user.profile} className="myProfile" />
            <h5 className="suggestionname">{user.userName}</h5>
          </div>
          <h6 className="actionBtn">Follow</h6>
        </div>
      ))}

    </div>
  )
}

export default Suggestion