import React from "react";
import { FaRobot } from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { auth, provider } from "../utils/firebase";
import { signInWithPopup } from "firebase/auth";
import { ServerURL } from "../App";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../features/userSlice";

function Auth() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

const handleGoogleSignIn = async () => {
  try {
    const response = await signInWithPopup(auth, provider);
    let user = response.user;
    let name = user.displayName;
    let email = user.email;
    const result  = await axios.post(`${ServerURL}/api/auth/google`, { name, email }, { withCredentials: true });
    console.log('Login successful:', result.data);
    dispatch(setUser(result.data));
    navigate('/');
  } catch (error) {
    if (error.response) {
      console.error('Server error:', error.response.data);
    } else if (error.request) {
      console.error('Network error:', error.request);
    } else {
      console.error('Error:', error.message);
    }
  }
}


  return (
    <div className="w-full min-h-screen bg-[#111111] flex items-center justify-center px-6 py-20">
      
      <div className="w-full max-w-md p-8 rounded-3xl bg-white shadow-2xl border border-gray-200 text-center">
        
        
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="bg-black text-white p-3 rounded-lg">
            <FaRobot size={20} />
          </div>
          <h2 className="font-semibold text-lg">AI Interview</h2>
        </div>

        
        <h1 className="text-xl font-semibold mb-4">
          Continue with 
        </h1>

        
        <button className="bg-green-100 text-green-600 px-4 py-2 rounded-full inline-flex items-center gap-2 font-medium hover:bg-green-200 transition">
          <HiOutlineSparkles size={16} />
          AI Smart Interview
        </button>

        <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto mt-4">
  AI Interview is an intelligent platform that helps users practice job interviews using artificial intelligence. It analyzes answers and provides instant feedback to improve interview performance.
         </p>

         <motion.button 
         onClick={handleGoogleSignIn}
         whileHover={{opacity: 0.9,scale: 1.05}}
         whileTap={{opacity: 1,scale: 0.98}}
         className="w-full flex items-center justify-center gap-3 py-3 bg-black text-white rounded-full shadow-md">
                      <FcGoogle size={20} />
                              Continue with Google
         </motion.button>

      </div>

    </div>
  );
}

export default Auth;