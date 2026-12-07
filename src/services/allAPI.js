import commonAPI from "./commonAPI";

export const getAllPostsAPI = async () => {
  return await commonAPI.get("/posts");
};
export const registerAPI =  (users) =>{
  return commonAPI.post("/users",users)
}
export const getUserByEmailAPI = (email)=>
{
  return commonAPI.get("/users",{
  params: {
    email: email
  }
})
}
export const getPostUpvotesAPI = (postId) => {
  return commonAPI.get(`/upvotes?postId=${postId}`);
};

export const addUpvoteAPI = (upvoteData) => {
  return commonAPI.post("/upvotes", upvoteData);
};

export const removeUpvoteAPI = (id) => {
  return commonAPI.delete(`/upvotes/${id}`);
};
// Get comments for a particular post
export const getPostCommentsAPI = (postId) => {
  return commonAPI.get(`/comments?postId=${postId}`);
};

// Add a comment
export const addCommentAPI = (commentData) => {
  return commonAPI.post("/comments", commentData);
};

// Delete a comment
export const deleteCommentAPI = (id) => {
  return commonAPI.delete(`/comments/${id}`);
};

export const createPostAPI = (postData) => {
  return commonAPI.post("/posts", postData);
};
export const deletePostAPI = (id) => {
  return commonAPI.delete(`/posts/${id}`);
};