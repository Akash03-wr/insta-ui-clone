import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

const ViewStory = () => {

  const {id} =useParams();
  const  navigate = useNavigate()

  const [story,setStory] = useState(null);
  const [error,setError] =useState(false);
  const [totalStories,setTotalStories] = useState(0);


  useEffect(()=>{
    fetch("http://localhost:3000/story")
    .then(res=>res.json())
    .then(data=>setTotalStories(data.length))
    .catch(err=>console.log(err)
    )
  })

  useEffect(()=>{

     setError(false);

    fetch(`http://localhost:3000/story/${id}`)
    .then((res)=>{
      if(!res.ok){
        throw new Error("story not found")
      }
      return res.json()
    })
    .then(data=>setStory(data))
    .catch((err)=>{
      console.log(err);
      setStory(null)
      setError(true)
    })
  },[id]);

  if(error){
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100  mt-5 gap-3">
      <h3>Story Not Found</h3>
      <Link to="/">
        <button className="Home btn btn-primary">return to home</button>
      </Link>
    </div>
  );
  }

  


  return (
    <div>
      {story ? (
        <div className="d-flex justify-content-center align-items-center gap-3">
          <Link to={ Number(id) <= 1 ? '/':`/story/${Number(id)- 1}`}>
            <i className="bi bi-arrow-left-circle-fill fs-1"></i>
          </Link>
          <img
            src={story.user.profile_pic}
            alt="story img"
            className="vh-100"
          />
          <Link to={totalStories>0 && Number(id)>=totalStories ?'/':`/story/${Number(id) + 1}`}>
            <i className="bi bi-arrow-right-circle-fill fs-1 "></i>
          </Link>
        </div>
      ) : (
        <div className="d-flex justify-content-center mt-5">Loading</div>
      )}
    </div>
  );
}

export default ViewStory