import { useRef, useState } from "react";
import { InputBox } from "../components/ui/InputBox";
import axios from "axios"
import { BACKEND_URL } from "../config";
import { Brain, Mail, Lock, User, Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Signup() {
    const usernameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const confirmPasswordRef = useRef<HTMLInputElement>(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    async function signup() {
        setError("");

        if(!usernameRef.current || !emailRef.current || !passwordRef.current || !confirmPasswordRef.current) {
            setError("All fields are required");
            return;
        }

        const username = usernameRef.current.value;
        const email = emailRef.current.value;
        const password = passwordRef.current.value;
        const confirmPassword = confirmPasswordRef.current.value;

        if(password !== confirmPassword) {
            setError("Passwords don't match");
            return;
        }

        setLoading(true);

        try {
            await axios.post(`${BACKEND_URL}/api/v1/signup`, {
                username: username,
                email: email,
                password: password,
                confirmPassword: confirmPassword
            })
            setSuccess(true);
            setTimeout(() => {
                navigate("/signin");
            }, 2000);
        } catch(err) {
            const errorMessage = (err as any)?.response?.data?.message || "An error occurred during signup";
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
    <div className="min-h-screen w-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex justify-center items-center px-4 relative overflow-hidden py-12">
      {/* Animated background blobs */}
      <motion.div
        className="absolute top-20 right-20 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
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
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <div className="p-2.5 bg-linear-to-br from-blue-600 to-purple-600 rounded-lg shadow-lg">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">SecondBrain</span>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="text-gray-600 text-sm font-medium"
          >
            Build Your Knowledge Management System
          </motion.p>
        </div>

        {/* Success Message */}
        {success && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3"
          >
            <Check className="w-5 h-5 text-green-600" />
            <div>
              <p className="text-green-700 font-semibold">Account created!</p>
              <p className="text-green-600 text-sm">Redirecting to sign in...</p>
            </div>
          </motion.div>
        )}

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
              Join SecondBrain
            </h2>
            <p className="text-center text-gray-600 text-sm">
              Start organizing your digital knowledge today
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
          <div className="space-y-4 mb-8">
            {/* Username Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <InputBox
                  className="pl-10" 
                  placeholder="your_username"
                  type="text"
                  ref={usernameRef}
                />
              </div>
            </motion.div>

            {/* Email Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <InputBox
                  className="pl-10" 
                  placeholder="you@example.com"
                  type="email"
                  ref={emailRef}
                />
              </div>
            </motion.div>

            {/* Password Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <InputBox
                  className="pl-10 mb-0"
                  placeholder="Password"
                  type="password"
                  ref={passwordRef}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Must contain uppercase, number, and special character
              </p>
            </motion.div>

            {/* Confirm Password Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45 }}
            >
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                <InputBox
                  className="pl-10" 
                  placeholder="Re-enter your password"
                  type="password"
                  ref={confirmPasswordRef}
                />
              </div>
            </motion.div>
          </div>

          {/* Sign Up Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={signup}
            disabled={loading || success}
            className="w-full py-3 px-4 bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? "Creating Account..." : success ? "Account Created!" : "Sign Up"}
            {!loading && !success && <ArrowRight className="w-5 h-5" />}
          </motion.button>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="px-3 text-xs text-gray-500 font-medium">ALREADY HAVE AN ACCOUNT?</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Sign In Link */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center text-gray-700"
          >
            <button
              onClick={() => navigate("/signin")}
              className="text-blue-600 font-semibold hover:text-blue-700 transition"
            >
              Sign in here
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
