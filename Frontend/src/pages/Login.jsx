import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/Slice/authSlice";
import { useNavigate } from "react-router-dom";
import api from "../api/axios"; 

import Input from "../Components/Input";
import Button from "../Components/Button";
import AuthCard from "../Components/AuthCard";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/auth/login", {
        email,
        password,
      });

      
      dispatch(
        loginSuccess({
          user: res.data.user,
          token: res.data.token,
        })
      );

      
      const role = res.data.user.role;

      if (role === "ADMIN") navigate("/admin/dashboard");
      else if (role === "OWNER") navigate("/owner/dashboard");
      else navigate("/user/home");

    } catch (error) {
      alert(error.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Welcome Back 👋">
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        
        <Input
          label="Email"
          type="email"
          placeholder="example@mail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>

        <p className="text-sm text-center text-gray-600 dark:text-gray-400">
          Don't have an account?{" "}
          <a href="/signup" className="text-blue-600 dark:text-blue-400 underline">
            Create one
          </a>
        </p>
      </form>
    </AuthCard>
  );
}
