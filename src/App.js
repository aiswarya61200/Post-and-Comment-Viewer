import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const PostList = lazy(() => import('./Pages/PostList.jsx'));
const CommentList = lazy(() => import('./Pages/CommentList.jsx'));

function App() {
  return (
    <Router>
      <div className="App">
        <ToastContainer />
        <Suspense fallback={<p className="loader">Loading...</p>}>
          <Routes>
            <Route path="/" element={<PostList />} />
            <Route path="/post/:postId" element={<CommentList />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;