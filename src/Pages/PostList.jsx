import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllPosts } from '../Services/api';
import PostItem from '../Components/PostItem';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getAllPosts()
      .then(setPosts)
      .catch(() => alert('Failed to fetch posts'))
      .finally(() => setLoading(false));
  }, []);

  const handleClick = useCallback((id) => navigate(`/post/${id}`), [navigate]);

  return (
    <>
      <h1 className="app-title"> Posts </h1>

        <div className="container">

      {loading ? <p className="loader">Loading posts...</p> :
        posts.map((post) => (
          <PostItem key={post.id} post={post} onClick={handleClick} />
        ))
      }
    </div>
    </>
  );
};

export default PostList;