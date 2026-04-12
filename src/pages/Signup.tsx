import { useRef, useState } from "react";
import { InputBox } from "../components/ui/InputBox";
import { UserIcon } from "../Icon/userIcon";
import { MailIcon } from "../Icon/mailIcon";
import { LockIcon } from "../Icon/lockIcon";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const usernameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmPasswordRef = useRef<HTMLInputElement>(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function signup() {
    setError("");

    const username = usernameRef.current?.value?.trim();
    const email = emailRef.current?.value?.trim();
    const password = passwordRef.current?.value;
    const confirmPassword = confirmPasswordRef.current?.value;

    if (!username || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }
    if (!agreedToTerms) {
      setError("You must agree to the Terms of Service and Privacy Policy");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${BACKEND_URL}/api/v1/signup`, { username, email, password, confirmPassword });
      setSuccess(true);
      setTimeout(() => navigate("/signin"), 2000);
    } catch (err) {
      const errorMessage =
        (err as unknown as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        "An error occurred during signup";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen w-screen flex font-body">
      {/* ─── LEFT PANEL ─── */}
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-10"
        style={{ background: "linear-gradient(160deg, #0d1554 0%, #101a77 35%, #1a237e 65%, #0a0f4a 100%)" }}
      >
        {/* Neural network SVG */}
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.35 }}>
          <defs>
            <radialGradient id="ng1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7986cb" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#7986cb" stopOpacity="0" />
            </radialGradient>
          </defs>
          {([
            [80,120,260,300],[260,300,480,180],[480,180,680,350],[680,350,820,200],
            [160,420,350,280],[350,280,560,460],[560,460,730,310],[730,310,900,480],
            [100,580,300,440],[300,440,520,620],[520,620,700,480],[700,480,880,630],
            [200,720,410,580],[410,580,600,740],[600,740,780,600],[780,600,950,750],
            [50,320,230,190],[230,190,430,390],[430,390,620,250],[620,250,800,420],
            [120,650,310,510],[310,510,510,680],[510,680,700,540],[700,540,870,700],
            [180,860,370,730],[370,730,560,880],[560,880,760,760],[260,140,450,70],
            [450,70,640,190],[640,190,820,90],[820,90,960,260],[40,200,200,80],
          ] as [number,number,number,number][]).map(([x1,y1,x2,y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5c6bc0" strokeWidth="0.7" />
          ))}
          {([
            [80,120],[260,300],[480,180],[680,350],[820,200],[160,420],[350,280],
            [560,460],[730,310],[900,480],[100,580],[300,440],[520,620],[700,480],
            [880,630],[200,720],[410,580],[600,740],[780,600],[950,750],[230,190],
            [430,390],[620,250],[800,420],[310,510],[510,680],[700,540],[370,730],
            [560,880],[760,760],[450,70],[640,190],[820,90],[200,80],
          ] as [number,number][]).map(([cx,cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="22" fill="url(#ng1)" />
              <circle cx={cx} cy={cy} r="3.5" fill="#9fa8da" fillOpacity="0.95" />
            </g>
          ))}
        </svg>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, transparent 30%, rgba(5,8,40,0.55) 100%)" }} />

        {/* Brand */}
        <div className="relative z-10">
          <button onClick={() => navigate("/")} className="cursor-pointer flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.18)" }}>
              <span className="material-symbols-outlined text-white" style={{ fontSize: "16px" }}>psychology</span>
            </div>
            <span className="text-white font-headline font-semibold text-sm tracking-wide group-hover:text-indigo-200 transition-colors">
              The Cognitive Architect
            </span>
          </button>
        </div>

        {/* Bottom copy */}
        <div className="relative z-10">
          <h2 className="text-4xl font-headline font-extrabold text-white leading-[1.15] mb-4">
            Architecture for<br />the evolving mind.
          </h2>
          <p className="text-indigo-300 text-base leading-relaxed max-w-sm">
            Experience the next generation of knowledge synthesis with organic, high-tech cognitive tools.
          </p>
        </div>
      </div>

      {/* ─── RIGHT PANEL ─── */}
      <div className="w-full lg:w-1/2 flex flex-col bg-white">
        <div className="flex-1 flex flex-col justify-center px-8 sm:px-14 py-12 max-w-lg mx-auto w-full">

          {/* App Icon */}
          <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-7"
            style={{ background: "linear-gradient(135deg, #101a77 0%, #2E3192 100%)" }}>
            <span className="material-symbols-outlined text-white" style={{ fontSize: "20px" }}>psychology</span>
          </div>

          <h1 className="text-3xl font-headline font-extrabold text-gray-900 mb-1.5">Build Your Second Brain</h1>
          <p className="text-slate-500 text-sm mb-6">Join the ecosystem of organic sophistication.</p>

          {/* Success */}
          {success && (
            <div className="mb-5 px-4 py-3 rounded-lg bg-green-50 border border-green-200 flex items-center gap-3">
              <span className="material-symbols-outlined text-green-600" style={{ fontSize: "18px" }}>check_circle</span>
              <div>
                <p className="text-green-700 font-semibold text-sm">Account created!</p>
                <p className="text-green-600 text-xs">Redirecting to sign in...</p>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mb-4 px-4 py-3 rounded-lg bg-red-50 border border-red-200">
              <p className="text-red-600 text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={(e) => { e.preventDefault(); signup(); }}>

            {/* Username */}
            <label className="block text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-1.5">Full Name</label>
            <InputBox
              ref={usernameRef}
              placeholder="Leonardo da Vinci"
              type="text"
              icon={<UserIcon size="md" />}
            />

            {/* Email */}
            <label className="block text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-1.5">Email Address</label>
            <InputBox
              ref={emailRef}
              placeholder="curator@cognitive.arch"
              type="email"
              icon={<MailIcon size="md" />}
            />

            {/* Password */}
            <label className="block text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-1.5">Secure Password</label>
            <InputBox
              ref={passwordRef}
              placeholder="Create a strong password"
              type="password"
              icon={<LockIcon size="md" />}
            />

            {/* Confirm Password */}
            <label className="block text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-1.5">Confirm Password</label>
            <InputBox
              ref={confirmPasswordRef}
              placeholder="Re-enter your password"
              type="password"
              icon={<LockIcon size="md" />}
            />

            {/* Terms checkbox */}
            <label className="flex items-start gap-2.5 cursor-pointer group mb-5">
              <div className="relative mt-0.5 shrink-0">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${agreedToTerms ? "border-indigo-600 bg-indigo-600" : "border-slate-300 bg-white group-hover:border-indigo-400"}`}>
                  {agreedToTerms && (
                    <span className="material-symbols-outlined text-white" style={{ fontSize: "11px" }}>check</span>
                  )}
                </div>
              </div>
              <span className="text-xs text-slate-500 leading-relaxed">
                I agree to the{" "}
                <a href="#" className="text-indigo-700 hover:underline font-medium">Terms of Service</a>
                {" "}and acknowledge the{" "}
                <a href="#" className="text-indigo-700 hover:underline font-medium">Privacy Policy</a>
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || success}
              className="cursor-pointer w-full py-3.5 text-white font-bold text-sm rounded-lg flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
              style={{ background: "linear-gradient(135deg, #101a77 0%, #2E3192 100%)" }}
            >
              {loading ? "Creating Account..." : success ? "Account Created!" : (
                <>
                  Create Account
                  <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_forward</span>
                </>
              )}
            </button>
          </form>

          {/* Sign In link */}
          <p className="text-center text-sm text-slate-500 mt-5">
            Already have an account?{" "}
            <button onClick={() => navigate("/signin")} className="cursor-pointer text-indigo-700 font-semibold hover:underline">
              Sign In
            </button>
          </p>
        </div>

        {/* Bottom bar */}
        <div className="px-8 sm:px-14 py-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-slate-400" style={{ fontSize: "14px" }}>lock</span>
              <span className="text-xs text-slate-400 font-medium">End-to-end encryption</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-slate-400" style={{ fontSize: "14px" }}>storage</span>
              <span className="text-xs text-slate-400 font-medium">Local-first storage</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">Security</a>
            <a href="#" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">Privacy</a>
            <a href="#" className="text-xs text-slate-400 hover:text-slate-600 transition-colors">Terms</a>
            <span className="text-xs text-slate-300">© {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
