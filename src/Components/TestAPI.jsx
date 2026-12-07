import { useEffect, useState } from "react";
import { getAllPostsAPI } from "../services/allAPI";
import React from "react";

function TestAPI() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchPosts = async () => {
    try {
      const response = await getAllPostsAPI();
      console.log(response.data);
      setPosts(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchPosts();
  }, []);
 return (
  <div>
    {loading ? (
      <h2>Loading posts...</h2>
    ) : posts.length > 0 ? (
      posts.map((post) => (
        <h2 key={post.id}>{post.title}</h2>
      ))
    ) : (
      <h2>No posts available yet!</h2>
    )}
  </div>
);
}

export default TestAPI;
