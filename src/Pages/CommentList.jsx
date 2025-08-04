import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAllPosts, getPostComments, updateComment } from '../Services/api';
import CommentItem from '../Components/CommentItem';
import EditModal from '../Components/EditModal';
import { toast } from 'react-toastify';

const CommentList = () => {
  const { postId } = useParams();
  const [comments, setComments] = useState([]);
  const [postTitle, setPostTitle] = useState('');
  const [editingComment, setEditingComment] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    Promise.all([
      getPostComments(postId),
      getAllPosts()
    ])
      .then(([commentsData, postsData]) => {
        setComments(commentsData);
        const selectedPost = postsData.find((p) => p.id.toString() === postId);
        setPostTitle(selectedPost?.title || '');
      })
      .catch(() => toast.error('Failed to fetch data'))
      .finally(() => setLoading(false));
  }, [postId]);

  const memoizedComments = useMemo(() => comments, [comments]);
  

  const handleUpdate = async (updated) => {
    try {
      const res = await updateComment(updated.id, updated);
      setComments((prev) =>
        prev.map((c) => (c.id === res.id ? res : c))
      );
      setEditingComment(null);
    } catch {
      toast.error('Update failed');
    }
  };

  return (
    <>
      <h1 style={{marginLeft:'300px'}}>💬 Comments for: <span style={{ color: '#3f51b5' }}>{postTitle}</span></h1>

<button className="back-btn" onClick={() => navigate('/')}>← Back</button>

    <div className="container">
      {loading ? <p className="loader">Loading comments...</p> :
        memoizedComments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} onEdit={setEditingComment} />
        ))
      }
      {editingComment && (
        <EditModal
          comment={editingComment}
          onClose={() => setEditingComment(null)}
          onSubmit={handleUpdate}
        />
      )}
    </div>
    </>
  );
};

export default CommentList;