import axios from "axios";
import { Button } from "../components/ui/Button";
import { InputBox } from "../components/ui/InputBox";
import { BACKEND_URL } from "../config";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Signin() {

    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate()

    async function signin() {

        if(!usernameRef.current) {
            return;
        }
        if(!passwordRef.current) {
            return;
        }

        const username = usernameRef.current.value;
        const password = passwordRef.current.value;

        const response = await axios.post(`${BACKEND_URL}/api/v1/signin`, {
            username: username,
            password: password
        })
        const jwt = response.data.token;
        localStorage.setItem("token", jwt);
        
        navigate('/dashboard')
    }

  return (
    <div className="h-screen w-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Sign In to Your Account
        </h2>
        <div className="space-y-4 mb-6">
          <InputBox ref={usernameRef} placeholder="Email" type="email" />
          <InputBox ref={passwordRef} placeholder="Password" type="password" />
        </div>
        <div className="flex justify-center">
            <Button
            variant="primary"
            text="Sign In"
            size="md"
            onClick={signin}
            />
        </div>
      </div>
    </div>
  );
}
