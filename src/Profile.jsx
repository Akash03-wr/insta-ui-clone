import axios from 'axios';
import React, { useEffect, useState } from 'react';

const Profile = () => {

    const [profile,setPorfile] = useState(null);
    const [formData,setFormData] = useState({username:"",profile_pic:""});
    const [followers,setFollowers] = useState([])

    useEffect(()=>{
        axios.get("http://localhost:3000/profile")
        .then((res)=>{
            setPorfile(res.data)
            setFormData(res.data)
        })
        .catch((err)=>console.log(err))

        axios.get("http://localhost:3000/followers")
        .then((res)=>setFollowers(res.data))
        .catch((err)=>console.log(err))

    },[]);

    const handleChange = (event)=>{
               
        setFormData((prev)=>({
            ...prev,
            [event.target.name]:event.target.value,
        }))
    }

    const handleUpdate = async()=>{
        axios.put('http://localhost:3000/profile',formData)
        .then((res)=>{
            setPorfile(res.data);
            console.log("updated");
        })
        .catch((err)=>console.log(err)
        )
    }

    const handleUnfollow = async (id) => {
      try {
        await axios.delete(`http://localhost:3000/followers/${id}`);
        setFollowers((prev) => prev.filter((follower) => follower.id !== id));
      } catch (err) {
        console.error(err);
      }
    };

    
  return (
    <div className="m-5">
      {profile && (
        <div>
          <img
            src={profile.profile_pic}
            alt=""
            className="rounded-circle profile"
          />
          <h5>{profile.username}</h5>

          <input
            type="text"
            value={formData.username}
            name="username"
            className="form-control my-5"
            onChange={handleChange}
          />
          <input
            type="text"
            value={formData.profile_pic}
            name="profile_pic"
            className="form-control my-5"
            onChange={handleChange}
          />

          <button className=" btn btn-secondary " onClick={handleUpdate}>
            Update
          </button>
        </div>
      )}

      <h3 className="text-primary my-3">Followers:</h3>
      {followers.length > 0 ? (
        followers.map((follower) => (
          <div key={follower.id} className="d-flex align-items-center di my-2" style={{ maxWidth: "320px" }}>
            <img
              src={follower.profile_pic}
              alt=""
              className="rounded-circle db"
            />
            <h5 className="ms-2 mb-0">{follower.username}</h5>
            <button
              className="btn btn-sm btn-outline-danger ms-auto"
              onClick={() => handleUnfollow(follower.id)}
            >
              Unfollow
            </button>
          </div>
        ))
      ) : (
        <div>No followers yet</div>
      )}
    </div>
  );
}

export default Profile