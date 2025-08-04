# 📬 React Posts & Comments Viewer

A responsive React application that fetches posts and comments from an API, allows editing comments in a stylish modal, and uses modern UI design with loading indicators and toasts.

---

## 🚀 Features

- ✅ Fetch and display posts from API  
- ✅ Navigate to comment page by post  
- ✅ View and edit comments using a modal  
- ✅ Update comment content via API (mock PUT)  
- ✅ Responsive UI with grid layout  
- ✅ Toast notifications for updates  

---

## 📦 Installation

```
# Clone the repo
git clone <your-repo-url>
cd react-posts-comments

# Install dependencies
npm install

# Start the development server
npm start
📁 Folder Structure
react-post-comment-viewer/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── CommentItem.jsx      # Displays a single comment with edit button
│   │   ├── EditModal.jsx        # Modal to edit comment content
│   │   └── PostItem.jsx         # Displays a single post
│   ├── pages/
│   │   ├── PostList.jsx         # Page to show all posts
│   │   └── CommentList.jsx      # Page to show comments for selected post
│   ├── services/
│   │   └── api.js               # API service calls (GET/PUT)
│   ├── App.js                  # Main app with routing
│   ├── App.css                  # Full application styling
│   └── index.js                 # ReactDOM entry point
└── package.json



🧠 Technologies Used
React (with hooks)
React Router DOM
Axios
React Toastify
CSS3 (with keyframe animations)

