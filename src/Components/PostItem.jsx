import React from 'react';
const PostItem = React.memo(({ post, onClick }) => (
  <div className="card post-card" onClick={() => onClick(post.id)}>
    <h3>{post.title}</h3>
    <p>{post.body}</p>
  </div>
));
export default PostItem;