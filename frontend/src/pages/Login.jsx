import { useState } from "react";

import { useNavigate }
from "react-router-dom";

import {
  loginUser,
  signupUser
} from "../services/authService";

const Login = () => {

  const navigate =
    useNavigate();

  const [isSignup,
    setIsSignup] =
      useState(false);

  const [loading,
    setLoading] =
      useState(false);

  const [formData,
    setFormData] =
      useState({

        email: "",

        password: ""
      });

  // ============================================
  // HANDLE CHANGE
  // ============================================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value
    });
  };

  // ============================================
  // HANDLE AUTH
  // ============================================

  const handleAuth = async () => {

    try {

      setLoading(true);

      if (isSignup) {

        await signupUser(

          formData.email,

          formData.password
        );

        alert(
          "Signup successful!"
        );

      } else {

        await loginUser(

          formData.email,

          formData.password
        );

        navigate("/");
      }

    } catch (error) {

      console.error(error);

      alert(error.message);

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 via-white to-green-200 p-6">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-full max-w-md">

        <div className="text-center mb-8">

          <h1 className="text-5xl font-extrabold text-green-700">

            GreenGauge

          </h1>

          <p className="text-gray-500 mt-2">

            AI Sustainability Platform

          </p>

        </div>

        <div className="space-y-5">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-4 border rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-4 border rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            onClick={handleAuth}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl text-lg font-bold transition-all"
          >

            {
              loading

                ? "Processing..."

                : isSignup

                  ? "Create Account"

                  : "Login"
            }

          </button>

        </div>

        <div className="mt-6 text-center">

          <button
            onClick={() =>
              setIsSignup(!isSignup)
            }
            className="text-green-600 font-medium hover:underline"
          >

            {
              isSignup

                ? "Already have an account? Login"

                : "Don't have an account? Sign Up"
            }

          </button>

        </div>

      </div>

    </div>
  );
};

export default Login;