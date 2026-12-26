import React, { useEffect, useState } from "react";
import { getAllPostsAPI } from "../services/allAPI";
import {
  getPostUpvotesAPI,
  addUpvoteAPI,
  removeUpvoteAPI,
} from "../services/allAPI";
import { getPostCommentsAPI } from "../services/allAPI";
import { addCommentAPI } from "../services/allAPI";
import { deleteCommentAPI } from "../services/allAPI";
import { toast } from "react-toastify";
function Home({ searchTerm }) {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [expandedComments, setExpandedComments] = useState({});
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const fetchPosts = async () => {
    try {
      const result = await getAllPostsAPI();
      const upvoteResults = await Promise.all(
        result.data.map((post) => getPostUpvotesAPI(post.id)),
      );
      const commentResults = await Promise.all(
        result.data.map((post) => getPostCommentsAPI(post.id)),
      );
      setPosts(
        result.data.map((post, index) => ({
          ...post,
          upvotes: upvoteResults[index].data.length,
          comments: commentResults[index].data,
        })),
      );
    } catch (error) {
      console.log(error);
    }
  };
  const handleUpvote = async (postId) => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!loggedInUser) {
      toast.info("Please login to upvote!");
      return;
    }

    try {
      const result = await getPostUpvotesAPI(postId);

      const existingUpvote = result.data.find(
        (vote) => vote.userId == loggedInUser.id,
      );

      if (existingUpvote) {
        await removeUpvoteAPI(existingUpvote.id);
        toast.info("Upvote removed!");
      } else {
        await addUpvoteAPI({
          postId,
          userId: loggedInUser.id,
        });
        toast.success("You upvoted this post!");
      }

      await fetchPosts();
    } catch (error) {
      console.log(error);
      toast.error("Unable to update upvote!");
    }
  };
  const handleAddComment = async (postId) => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!loggedInUser) {
      toast.info("Please login to comment!");
      return;
    }

    if (!commentText.trim()) {
      toast.warning("Please enter a comment!");
      return;
    }

    try {
      await addCommentAPI({
        postId,
        userId: loggedInUser.id,
        userName: loggedInUser.name,
        text: commentText,
        createdAt: new Date().toISOString(),
      });

      setCommentText("");
      await fetchPosts();
      toast.success("Comment added successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Unable to add comment!");
    }
  };
  const handleDeleteComment = async (commentId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this comment?",
    );

    if (!confirmDelete) return;

    try {
      await deleteCommentAPI(commentId);
      await fetchPosts();
      toast.success("Comment deleted successfully!");
    } catch (error) {
      console.log(error);
      toast.error("Unable to delete comment!");
    }
  };
  const toggleComments = (postId) => {
    setExpandedComments((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
  <div className="w-full px-4 py-5">

    {!loggedInUser && (
<div className="max-w-3xl mx-auto mb-6">
          <img
          src="/openshelf-banner.png"
          alt="Discover and share useful resources with OpenShelf"
          className="w-full aspect-[16/5] object-cover rounded-xl"
        />
      </div>
    )}

    <div className="max-w-3xl mx-auto">

     {[...posts].sort(
  (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
)
        .filter((post) =>
          post.title.toLowerCase().includes(searchTerm.toLowerCase()),
        )
        .map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-xl shadow-md p-4 mb-5 border border-gray-200"
          >
            <div className="flex justify-between items-center mb-3 p-2 rounded-xl border border-[#D99B62]/50 bg-[#FAFAF6]">
              <div className="flex flex-col items-center gap-0.5">
                <div className="w-8 h-8 rounded-full bg-[#F5F3EA] border border-[#D99B62]/50 flex items-center justify-center text-[#285943] font-bold text-sm">
                  {post.userName?.charAt(0).toUpperCase()}
                </div>

                <p className="font-semibold text-[#285943] text-xs">
                  {post.userName}
                </p>
              </div>

              <p className="text-xs text-gray-500">
                {new Date(post.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
            <h2 className="text-xl font-bold text-[#285943]">{post.title}</h2>
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-80 object-cover rounded-lg my-3"
            />
            <p className="text-gray-700">{post.description}</p>
            <div className="flex items-center gap-3 mt-3">
              <button
                onClick={() => handleUpvote(post.id)}
                className="px-4 py-2 bg-[#285943] text-white rounded-lg cursor-pointer"
              >
                ▲ {post.upvotes || 0} Upvotes
              </button>
            </div>{" "}
            <div className="mt-4 border-t pt-3">
              <button
                onClick={() => toggleComments(post.id)}
                className="font-semibold text-[#285943] hover:text-[#1f4533] transition cursor-pointer"
              >
                {expandedComments[post.id] ? "Hide Comments" : "View Comments"}(
                {post.comments?.length || 0})
                <span className="ml-2">
                  {expandedComments[post.id] ? "▲" : "▼"}
                </span>
              </button>

              {expandedComments[post.id] && (
                <div className="mt-4">
                  {post.comments?.length > 0 ? (
                    post.comments.map((comment) => (
                      <div
                        key={comment.id}
                        className="mb-3 flex justify-between items-center p-3 rounded-xl border border-[#D99B62]/50 bg-[#FAFAF6]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex flex-col items-center shrink-0">
                            <div className="w-8 h-8 rounded-full bg-[#F5F3EA] border border-[#D99B62]/50 flex items-center justify-center text-sm font-bold text-[#285943]">
                              {comment.userName?.charAt(0).toUpperCase()}
                            </div>

                            <p className="font-semibold text-[#285943] text-xs mt-1">
                              {comment.userName}
                            </p>
                          </div>

                          <p className="text-base text-gray-600 break-words">
                            {comment.text}
                          </p>
                        </div>

                        {JSON.parse(localStorage.getItem("loggedInUser"))?.id ==
                          comment.userId && (
                          <button
                            onClick={() => handleDeleteComment(comment.id)}
                            className="text-xs text-red-500 hover:text-red-700 font-medium ml-2 shrink-0 cursor-pointer"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 mb-3">
                      No comments yet. Be the first to comment!
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2 mt-3">
                    <input
                      type="text"
                      placeholder="Write a comment..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="w-full min-w-0 flex-1 border rounded-lg px-3 py-2 outline-none"
                    />

                    <button
                      onClick={() => handleAddComment(post.id)}
                      className="bg-[#285943] text-white px-5 py-2 rounded-lg cursor-pointer shrink-0"
                    >
                      Send
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
    
    </div>

  </div>
);
}

export default Home;
