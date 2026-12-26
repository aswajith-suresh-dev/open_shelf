import "./App.css";
import { Routes, Route } from "react-router-dom";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import Header from "./Components/Header";
import Home from "./Pages/Home";
import CreatePost from "./Pages/CreatePost";
import {useState} from "react"
import Profile from "./Pages/Profile";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  const [searchTerm, setSearchTerm] = useState("");
const [loggedInUser, setLoggedInUser] = useState(() =>
  JSON.parse(localStorage.getItem("loggedInUser"))
);
  return (
    <>
<Header
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  loggedInUser={loggedInUser}
  setLoggedInUser={setLoggedInUser}
/>      <Routes>
           <Route
          path="/"
          element={<Home searchTerm={searchTerm} />}
        />
        <Route path="/signup" element={<Signup />} />
<Route
  path="/login"
  element={<Login setLoggedInUser={setLoggedInUser} />}
/>        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/profile" element={<Profile />} />
    
      </Routes>
          <ToastContainer
  position="top-right"
  autoClose={1800}
  hideProgressBar={false}
  theme="light"
  newestOnTop
  closeOnClick
  pauseOnHover
  closeButton={false}
/>
    </>
  );
}

export default App;
