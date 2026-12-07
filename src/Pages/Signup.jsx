import React from "react";
import { useState } from "react";
import { getUserByEmailAPI } from "../services/allAPI";
import { registerAPI } from "../services/allAPI";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  console.log(name, email, password);
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      alert("Please fill in all fields");
      return;
    }
    const result = await getUserByEmailAPI(email);

    if (result.data.length > 0) {
      alert("Email already registered. Please sign in.");
      return;
    }
    const userDetails = {
      name,
      email,
      password,
    };

    const data = await registerAPI(userDetails);

    if (data.status === 201) {
      alert("Account created successfully!");

      setName("");
      setEmail("");
      setPassword("");
       navigate("/login");
    }
  };
  return (
    <div className="min-h-screen bg-[#F5F3EA] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-3xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left - Branding Section */}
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
                Explore useful resources shared by the community.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">Share</h3>
              <p className="text-green-100 text-sm">
                Share discoveries that others might find valuable.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">Connect</h3>
              <p className="text-green-100 text-sm">
                Learn and grow through shared knowledge.
              </p>
            </div>
          </div>
        </div>

        {/* Right - Signup Form */}
        <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          <div className="w-full max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-[#26352D] mb-2">
              Create your account
            </h2>

            <p className="text-gray-500 text-sm mb-8">
              Join the OpenShelf community today.
            </p>

            <form onSubmit={handleRegister} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#285943] focus:ring-1 focus:ring-[#285943]"
                />
              </div>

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
                Create Account
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-8">
              Already have an account?{" "}
               <Link to="/login" className="text-[#285943] font-semibold">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
