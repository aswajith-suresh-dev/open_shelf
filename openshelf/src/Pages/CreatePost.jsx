import React, { useState } from "react";
import axios from "axios";
import { createPostAPI } from "../services/allAPI";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
function CreatePost() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCreatePost = async (e) => {
    e.preventDefault();

    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!loggedInUser) {
      alert("Please login first!");
      return;
    }

    if (!title.trim() || !description.trim() || !image) {
      alert("Please fill all fields and select an image!");
      return;
    }

    try {
      setLoading(true);
      // upload image to Cloudinary
      const formData = new FormData();

      formData.append("file", image);
      formData.append("upload_preset", "openshelf");

      const cloudinaryResult = await axios.post(
        "https://api.cloudinary.com/v1_1/sxtk7tzy/image/upload",
        formData,
      );
      // Create post in JSON Server
      const postData = {
        title,
        description,
        image: cloudinaryResult.data.secure_url,
        userId: loggedInUser.id,
        userName: loggedInUser.name,
        createdAt: new Date().toISOString(),
      };

      await createPostAPI(postData);

      toast.success("Resource published successfully!");
      setTitle("");
      setDescription("");
      setImage(null);

      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while publishing!");
    }
    finally {
  setLoading(false);
}
  };
  return (
    <div className="min-h-screen bg-[#FAFAF6] px-4 py-10">
      <div className="max-w-2xl mx-auto">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#D99B62] mb-2">
            SHARE SOMETHING USEFUL
          </p>

          <h1 className="text-3xl font-bold text-[#285943]">
            Share a Resource<span className="text-[#D99B62]">.</span>
          </h1>

          <p className="text-gray-500 mt-2">
            Found something valuable? Let others discover it too.
          </p>
        </div>

        <form
          onSubmit={handleCreatePost}
          className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 sm:p-8 space-y-6"
        >
       
          <div>
            <label className="block text-sm font-semibold text-[#26352D] mb-2">
              Resource Title <span className="text-[#D99B62]">*</span>
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your resource a meaningful title"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#285943] focus:ring-2 focus:ring-[#285943]/10 transition"
            />
          </div>

        
          <div>
            <label className="block text-sm font-semibold text-[#26352D] mb-2">
              Description <span className="text-[#D99B62]">*</span>
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell the community why this resource is useful..."
              rows="5"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none resize-none focus:border-[#285943] focus:ring-2 focus:ring-[#285943]/10 transition"
            />
          </div>

        
          <div>
            <label className="block text-sm font-semibold text-[#26352D] mb-2">
              Cover Image <span className="text-[#D99B62]">*</span>
            </label>

            <label
              htmlFor="imageUpload"
              className="flex flex-col items-center justify-center w-full min-h-52 border-2 border-dashed border-[#D6DDD5] rounded-xl bg-[#FAFAF6] hover:border-[#D99B62] hover:bg-[#F5F3EA] transition cursor-pointer overflow-hidden"
            >
              {image ? (
                <img
                  src={URL.createObjectURL(image)}
                  alt="Selected preview"
                  className="w-full h-56 object-cover"
                />
              ) : (
                <div className="flex flex-col items-center py-8">
                  <div className="w-12 h-12 rounded-full bg-[#F5F3EA] flex items-center justify-center mb-3">
                    <span className="text-2xl text-[#D99B62]">+</span>
                  </div>

                  <p className="font-semibold text-[#285943]">
                    Click to upload an image
                  </p>

                  <p className="text-sm text-gray-500 mt-1">PNG, JPG or JPEG</p>
                </div>
              )}
            </label>

            <input
              id="imageUpload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => setImage(e.target.files[0])}
            />

            {image && (
              <p className="text-xs text-gray-500 mt-2">
                Selected: {image.name}
              </p>
            )}
          </div>

          
          <button
  type="submit"
  disabled={loading}
  className="w-full bg-[#285943] text-white font-semibold py-3 rounded-xl hover:bg-[#204735] transition duration-200 shadow-sm flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
>
  {loading ? (
    <>
      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
      Publishing...
    </>
  ) : (
    <>
      Publish Resource
      <span className="text-[#D99B62]">→</span>
    </>
  )}
</button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6">
          Good discoveries deserve to be shared.
        </p>
      </div>
    </div>
  );
}

export default CreatePost;
