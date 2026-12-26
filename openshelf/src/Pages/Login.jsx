import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getUserByEmailAPI } from "../services/allAPI";
import { useNavigate } from "react-router-dom";

function Login({ setLoggedInUser }) {  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    const result = await getUserByEmailAPI(email);
    if (result.data.length === 0) {
      alert("Account not found. Please sign up.");
      return;
    }
    const user = result.data[0];

    if (user.password !== password) {
      alert("Incorrect password!");
      return;
    }
localStorage.setItem("loggedInUser", JSON.stringify(user));
setLoggedInUser(user);    setEmail("");
setPassword("");
navigate("/");
  };
  return (
    <div className="min-h-screen bg-[#F5F3EA] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-3xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
        
        <div className="bg-[#285943] text-white p-8 sm:p-12 flex flex-col justify-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-6">
            OpenShelf<span className="text-[#D99B62]">.</span>
          </h1>

          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight mb-5">
            Discover something.
            <br />
            Share something.
            <br />
            Grow together.
          </h2>

          <p className="text-green-100 leading-relaxed mb-8 max-w-md">
            A community where people discover useful resources, share
            interesting finds and learn from one another.
          </p>

          <div className="hidden md:block space-y-5">
            <div>
              <h3 className="font-semibold text-lg">Discover</h3>
              <p className="text-green-100 text-sm">
                Browse useful resources, websites, tools, and recommendations shared by other users.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">Share</h3>
              <p className="text-green-100 text-sm">
                Post resources you find helpful so others can discover and benefit from them.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">Connect</h3>
              <p className="text-green-100 text-sm">
                Upvote useful posts and share your thoughts through comments.
              </p>
            </div>
          </div>
        </div>

    
        <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-[#26352D] mb-2">
              Welcome Back
            </h2>

            <p className="text-gray-500 text-sm mb-8">
              Sign in to continue exploring OpenShelf.
            </p>
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="example@gmail.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#285943] focus:ring-1 focus:ring-[#285943]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Create a password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#285943] focus:ring-1 focus:ring-[#285943]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#285943] text-white py-3 rounded-lg font-semibold hover:bg-[#204735] transition"
              >
                Login
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-8">
              Don't have an account?{" "}
              <Link to="/signup" className="text-[#285943] font-semibold">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Login;
