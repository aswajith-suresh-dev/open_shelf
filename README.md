# OpenShelf 📚

### Discover. Share. Learn.

OpenShelf is a community-driven resource-sharing platform where users can discover, share, and explore useful resources. Users can publish resources, upvote helpful posts, and interact with the community through comments.

## ✨ Features

- **User Authentication** – Sign up, log in, and log out.
- **Explore Resources** – Browse resources shared by the community.
- **Create Posts** – Share resources with a title, image, and description.
- **Upvote System** – Upvote useful resources and remove your upvote whenever you want.
- **Comments** – Share thoughts and discuss resources with other users.
- **Search** – Find resources by their titles.
- **User Profiles** – View user information, their posts, and post statistics.
- **Post Management** – Users can delete their own posts and comments.
- **Responsive Design** – A clean interface that works across different screen sizes.

## 🛠️ Tech Stack

**Frontend**
- React
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Redux Toolkit
- Axios
- React Icons
- React Toastify

**Backend**
- JSON Server

**Image Upload**
- Cloudinary

**Deployment**
- Vercel – Frontend
- Render – Backend

## 📁 Project Structure

```text
open_shelf/
│
├── openshelf/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── store/
│   │   └── ...
│   ├── .env
│   └── package.json
│
├── backend/                   # JSON Server backend
│   ├── public/
│   ├── db.json
│   └── package.json
│
└── .gitignore
```



## ☁️ Image Upload

OpenShelf uses Cloudinary to upload and store resource images.

To enable image uploads, configure your own Cloudinary account and unsigned upload preset in the project.

## 🔒 Important Notes

- This project uses JSON Server for backend functionality and is intended as a learning and demonstration project.
- The authentication implementation is not suitable for production use.
- Never expose private API credentials or secrets in frontend code.
- The deployed JSON Server instance may not provide permanent data storage depending on the hosting configuration.

## 🎯 Project Goal

The goal of OpenShelf is to create a simple platform where people can share useful resources, discover new content, and learn from one another through community interaction.

---
✍️ , Signed Aswajith
