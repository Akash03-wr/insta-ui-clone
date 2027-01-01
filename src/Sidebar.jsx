import React from 'react';
// import instatext from './assets/insta-text.webp';
// import insta from './assets/instagram-text.png';
import insta10 from './assets/Instagram10.png';
import { useNavigate } from 'react-router-dom';



const Sidebar = () => {

  const navigate =  useNavigate()
  return (
    <>
      <div className="m-3 position-fixed">

        <div className="d-flex flex-column gap-3">

          <img src={insta10} alt="" className="logo-text" />
          <div className='cursor'onClick={()=>{navigate('/')}}><i className="bi bi-house-door"></i>Home</div>
          <div className='cursor'><i className="bi bi-search"></i>Search</div>
          <div className='cursor'><i className="bi bi-compass"></i>Explore</div>
          <div className='cursor'><i className="bi bi-play-btn"></i>Reels</div>
          <div className='cursor'><i className="bi bi-chat-dots"></i>Messages</div>
          <div className='cursor'><i className="bi bi-heart"></i>Notifications</div>
          <div className='cursor'><i className="bi bi-plus-square"></i>Create</div>
          <div className='cursor' onClick={()=>{navigate('/profile')}} ><i className="bi bi-person-circle"></i>Profile</div>

        </div>

        <div className="position-fixed bottom-0 d-flex flex-column gap-3 mb-4">

          <div><i className="bi bi-threads"></i>Threads</div>
          <div><i className="bi bi-list"></i>More</div>

        </div>

      </div>
    </>
  );
}

export default Sidebar;

