import React, { useState,useEffect } from "react";
import { useNavigate, useLocation,useSearchParams } from "react-router-dom";
import { loginUser, registerUser } from "../services/authApi";


const Auth = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState("");

  const roleFromUrl = searchParams.get("role"); // DRIVER or CUSTOMER

  const isLogin = location.pathname === "/login";

  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState(roleFromUrl || "CUSTOMER");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    if (isLogin) {
      const res = await loginUser({
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("user", JSON.stringify(res.user));
      navigate("/dashboard");
    } else {
      await registerUser({
        ...formData,
        role,
      });
      navigate("/login");
    }
  } catch (err) {
  const message = err.message.toLowerCase();

  if (!isLogin) {
    // REGISTER PAGE
    setError("Account already exists. Please login instead.");
    setTimeout(() => navigate("/login"), 2000);
  } else {
    // LOGIN PAGE
    setError("Login credentials not found or your password is wrong");
  }
}
  


   finally {
    setLoading(false); // 🔥 THIS IS THE KEY
  }
};

useEffect(() => {
  if (roleFromUrl) {
    setRole(roleFromUrl);
  }
}, [roleFromUrl]);


  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="bg-blue-600 p-8 text-white text-center">
          <h1 className="text-2xl font-bold">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-blue-100 mt-1">
            {isLogin
              ? "Login to manage your loads"
              : "Join the most efficient logistics platform"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {!isLogin && (
            <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => setRole("CUSTOMER")}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                  role === "CUSTOMER"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500"
                }`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setRole("DRIVER")}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                  role === "DRIVER"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500"
                }`}
              >
                Driver
              </button>
            </div>
          )}

          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase">
                Full Name
              </label>
              <input
                required
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-xl border border-slate-300"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-600 uppercase">
              Email Address
            </label>
            <input
              required
              type="email"
              placeholder="name@company.com"
              className="w-full px-4 py-3 rounded-xl border border-slate-300"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>

          {!isLogin && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600 uppercase">
                Phone Number
              </label>
              <input
                required
                type="tel"
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 rounded-xl border border-slate-300"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-600 uppercase">
              Password
            </label>
            <input
              required
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-slate-300"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>
              {error && (
  <div className="bg-red-100 border border-red-300 text-red-700 p-3 rounded-lg text-sm">
    {error}
    {error.includes("login") && (
      <button
        type="button"
        onClick={() => navigate("/login")}
        className="ml-2 underline font-semibold"
      >
        Login
      </button>
    )}
  </div>
)}


          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold mt-4 disabled:opacity-50"
          >
            {loading
              ? "Processing..."
              : isLogin
              ? "Sign In"
              : "Create Account"}
          </button>

          <p className="text-center text-sm text-slate-500 mt-4">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => navigate(isLogin ? "/register" : "/login")}
              className="text-blue-600 font-bold hover:underline"
            >
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Auth;
