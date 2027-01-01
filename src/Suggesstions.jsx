import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Suggesstions = () => {

  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [follow,setFollow] = useState({})


  useEffect(()=>{

    fetch("http://localhost:3000/profile")
      .then((data) => data.json())
      .then((data) => setProfile(data))
      .catch((err) => console.log(err));

    fetch("http://localhost:3000/suggestions")
      .then((data) => data.json())
      .then((data) => setSuggestions(data))
      .catch((err) => console.log(err));

      axios.get("http://localhost:3000/followers")
      .then((res) => {
        const followMap = {};
        res.data.forEach((f) => {
          followMap[f.username] = f.id;
        });
        setFollow(followMap);
      })
      .catch((err) => console.log(err));
  },[]);

const handleFollow = async (username, profile_pic) => {
  const existingId = follow[username];

  try {
    if (existingId) {
      await axios.delete(`http://localhost:3000/followers/${existingId}`);
      setFollow((prev) => {
        const updated = { ...prev };
        delete updated[username];
        return updated;
      });
      alert("Unfollowed");
    } else {
      const res = await axios.post("http://localhost:3000/followers", {
        username,
        profile_pic,
      });
      setFollow((prev) => ({
        ...prev,
        [username]: res.data.id,
      }));
      alert("Followed");
    }
  } catch (error) {
    console.error(error);
  }
};

  return (
    
      <div className="suggestions  m-4 ">
        {profile ? (
          <div className="d-flex di">
            <img
              src={profile.profile_pic}
              alt="profile-img"
              className="db rounded-circle "
            />
            <h5>{profile.username}</h5>
            <small className="ms-auto text-primary">switch</small>
          </div>
        ) : (
          <p>Loading</p>
        )}

        <div className="d-flex">
          <p>suggested for you</p>
          <b className="ms-auto">see all</b>
        </div>

        {suggestions.length > 0 ? (
          <div>
            {suggestions.map((suggestion) => (
              <div key={suggestion.id}>
                <div className="d-flex di">
                  <img
                    src={suggestion.profile_pic}
                    alt="profile-img"
                    className="db rounded-circle "
                  />
                  <h5>{suggestion.username}</h5>
                 
                  <p
                    className={`ms-auto button ${follow[suggestion.username] ? "text-secondary" : "text-primary"}`}
                    onClick={() => handleFollow(suggestion.username,suggestion.profile_pic)}>
                    {follow[suggestion.username] ? "Unfollow" : "Follow"}
                  </p>

                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>Loading</div>
        )}
      </div>
  );
}  

export default Suggesstions