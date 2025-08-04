const CommentItem = ({ comment, onEdit }) => (
  <div className="card comment-card">
    <h4>{comment.name}</h4>
    <p><strong>Email:</strong> {comment.email}</p>
    <p>{comment.body}</p>
    <button className="edit-btn" onClick={() => onEdit(comment)}>Edit</button>
  </div>
);
export default CommentItem;