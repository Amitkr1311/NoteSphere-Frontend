import { useRef } from "react";
import { Button } from "../components/ui/Button";
import { InputBox } from "../components/ui/InputBox";
import axios from "axios"
import { BACKEND_URL } from "../config";

export default function Signup() {
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    async function signup() {

        if(!usernameRef.current) {
            return;
        }
        if(!passwordRef.current) {
            return;
        }

        const username = usernameRef.current.value;
        const password = passwordRef.current.value;

        await axios.post(`${BACKEND_URL}/api/v1/signup`, {
            username: username,
            password: password
        })
        alert("You have signed up")
    }

  return (
    <div className="h-screen w-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white rounded-xl shadow-lg p-8 w-96 flex flex-col gap-6">
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-gray-800 text-center">Sign Up</h2>
          <p className="text-gray-500 text-center mt-2">
            Create your account to get started
          </p>
        </div>
        <InputBox placeholder="Email" type="email" ref={usernameRef}/>
        <InputBox placeholder="Password" type="password" ref={passwordRef}/>
        <Button
          variant="primary"
          text="Submit"
          size="md"
          onClick={signup}
        />
        <div className="text-center mt-4 text-sm text-gray-500">
          Already have an account? <a href="/signin" className="text-blue-600 hover:underline">Log in</a>
        </div>
      </div>
    </div>
  );
}
