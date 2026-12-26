import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  getAllPostsAPI,
  getPostCommentsAPI,
  getPostUpvotesAPI,
  deleteCommentAPI,
  removeUpvoteAPI,
  deletePostAPI,
} from "../services/allAPI";
import { FaRegEnvelope, FaRegFileAlt } from "react-icons/fa";
import { toast} from "react-toastify";
function Profile() {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const [myPosts, setMyPosts] = useState([]);

  const fetchMyPosts = async () => {
    try {
      const result = await getAllPostsAPI();

      const filteredPosts = result.data.filter(
        (post) => post.userId == loggedInUser.id,
      );

      setMyPosts(filteredPosts);
    } catch (error) {
      console.log(error);
    }
  };
  const handleDeletePost = async (postId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this post? Its comments and upvotes will also be deleted.",
  );

  if (!confirmDelete) return;

  try {
    const comments = await getPostCommentsAPI(postId);
    const upvotes = await getPostUpvotesAPI(postId);

    await Promise.all(
      comments.data.map((comment) => deleteCommentAPI(comment.id)),
    );

    await Promise.all(upvotes.data.map((vote) => removeUpvoteAPI(vote.id)));

    await deletePostAPI(postId);

    await fetchMyPosts();
    toast.success("Post deleted successfully!");
  } catch (error) {
    console.log(error);
    toast.error("Unable to delete post. Please try again.");
  }
};
useEffect(() => {
  if (loggedInUser) {
    fetchMyPosts();
  }
}, []);
if (!loggedInUser) {
  return <Navigate to="/login" replace />;
}
  return (
    <div className="min-h-screen bg-[#FAFAF6] px-4 py-10">
      <div className="max-w-4xl mx-auto">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-[#285943] text-white flex items-center justify-center text-4xl font-bold shadow-md">
              {loggedInUser.name.charAt(0).toUpperCase()}
            </div>

            {/* User Details */}
            <div className="text-center sm:text-left">
              <p className="text-sm font-semibold text-[#D99B62] mb-1">
                YOUR PROFILE
              </p>

              <h1 className="text-3xl font-bold text-[#285943]">
                {loggedInUser.name}
              </h1>

              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2 text-gray-500">
                <FaRegEnvelope />
                <p className="text-sm">{loggedInUser.email}</p>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="mt-8 border-t border-gray-200 pt-6">
            <div className="bg-[#FAFAF6] rounded-xl p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F5F3EA] flex items-center justify-center text-[#285943]">
                <FaRegFileAlt size={22} />
              </div>

              <div>
                <p className="text-2xl font-bold text-[#285943]">
                  {myPosts.length}
                </p>
                <p className="text-sm text-gray-500">Resources Shared</p>
              </div>
            </div>
          </div>
        </div>

        {/* My Posts */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-[#285943]">
            My Contributions<span className="text-[#D99B62]">.</span>
          </h2>

          <p className="text-gray-500 text-sm mt-1 mb-5">
            Resources you've shared with the community.
          </p>

          {myPosts.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
              <h3 className="text-lg font-semibold text-[#285943]">
                Nothing shared yet!
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Start sharing useful resources with the OpenShelf community.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-5">
              {myPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />

                  <div className="p-4">
                    <h3 className="text-lg font-bold text-[#285943]">
                      {post.title}
                    </h3>

                    <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                      {post.description}
                    </p>

                    <button
                      onClick={() => handleDeletePost(post.id)}
                      className="mt-4 text-sm font-semibold text-red-500 hover:text-red-700"
                    >
                      Delete Post
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
