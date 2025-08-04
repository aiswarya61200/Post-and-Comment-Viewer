import React, { useState } from 'react';
import { updateComment } from '../Services/api';
import { toast } from 'react-toastify';

const EditModal = ({ comment, onClose, onSubmit }) => {
  const [text, setText] = useState(comment.body);
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    try {
      setLoading(true);
      const updated = await updateComment(comment.id, { ...comment, body: text });
      toast.success('Comment updated successfully!');
      onSubmit(updated);
      onClose();
    } catch {
      toast.error('Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Edit Comment</h3>
        <textarea value={text} onChange={(e) => setText(e.target.value)} />
        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleUpdate} disabled={loading}>
            {loading ? 'Updating...' : 'Update'}
          </button>
        </div>
      </div>
    </div>
  );
};
export default EditModal;