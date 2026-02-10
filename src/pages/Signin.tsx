import axios from "axios";
import { InputBox } from "../components/ui/InputBox";
import { BACKEND_URL } from "../config";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Brain, Lock, Mail, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Signin() {

    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function signin() {
        setError("");
        setLoading(true);

        if(!emailRef.current) {
            return;
        }
        if(!passwordRef.current) {
            return;
        }

        const email = emailRef.current.value;
        const password = passwordRef.current.value;

        try {
            const response = await axios.post(`${BACKEND_URL}/api/v1/signin`, {
                username: email,
                password: password
            })
            const jwt = response.data.token;
            localStorage.setItem("token", jwt);
            navigate('/dashboard')
        } catch(err) {
            const errorMessage = (err as any)?.response?.data?.message || "An error occurred during signin";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    }

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen w-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex justify-center items-center px-4 relative overflow-hidden">
      {/* Animated background blobs */}
      <motion.div
        className="absolute top-10 right-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 left-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-md"
      >
        {/* Product Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <div className="p-2 bg-linear-to-br from-blue-600 to-purple-600 rounded-lg">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">SecondBrain</span>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="text-gray-600 text-sm font-medium"
          >
            Organize Your Digital Knowledge
          </motion.p>
        </div>

        {/* Main Card */}
        <motion.div
          variants={itemVariants}
          className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20"
        >
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-2">
              Welcome Back
            </h2>
            <p className="text-center text-gray-600 text-sm">
              Sign in to access your brain
            </p>
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg"
            >
              <p className="text-red-600 text-sm font-medium">{error}</p>
            </motion.div>
          )}

          {/* Form */}
          <div className="space-y-5 mb-8">
            {/* Email Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <InputBox
                  className="pl-10" 
                  ref={emailRef}
                  placeholder="you@example.com"
                  type="email"
                />
              </div>
            </motion.div>

            {/* Password Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <InputBox
                  className="pl-10" 
                  ref={passwordRef}
                  placeholder="••••••••"
                  type="password"
                />
              </div>
            </motion.div>
          </div>

          {/* Sign In Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <button
              onClick={signin}
              disabled={loading}
              className="w-full py-3 px-4 bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? "Signing in..." : "Sign In"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="px-3 text-xs text-gray-500 font-medium">OR</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Sign Up Link */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center text-gray-700"
          >
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/signup")}
              className="text-blue-600 font-semibold hover:text-blue-700 transition"
            >
              Create one
            </button>
          </motion.p>
        </motion.div>

        {/* Product Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-600 text-xs">
            <span className="font-semibold">SecondBrain</span> • Your digital knowledge companion
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
