import React from 'react'
import { RiVerifiedBadgeFill } from 'react-icons/ri';
import { RiUserFill } from 'react-icons/ri';
import { RiChatCheckFill } from 'react-icons/ri';

const Card = ({user}) => {
  return (
      <div className='parent'>

     <div className='card'>
      <div className = 'top'>
        <img src = {user.image} />
      </div>

      <div className='mid'>
      <div className='name'>
       <h4>{user.name}</h4>
        <RiVerifiedBadgeFill size={24} color= '#20ff51' />
      </div>
      <p>{user.profession} , {user.bio} </p>
      </div>

      <div className='bottom'>
        <div className = "icon">
          <div className='icon1'>
          <RiUserFill />
          <p>{user.followers}</p>
          </div>
          <div className='icon2'>
            <RiChatCheckFill /> 
            <p>{user.posts}</p>
        </div>

        <div className='follow'>
          <button>Follow</button>
        </div>
        </div>
      

      </div>
     </div>
    </div>
  )
}

export default Card