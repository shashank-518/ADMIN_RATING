import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

import Input from "../Components/Input";
import Button from "../Components/Button";
import AuthCard from "../Components/AuthCard";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/auth/signup", form);

      alert("Signup successful!");

      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.error || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Create Account ✨">
      <form onSubmit={handleSignup} className="flex flex-col gap-4">
        
        <Input
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your full name"
        />

        <Input
          label="Email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="example@mail.com"
        />

        <Input
          label="Address"
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="City, State"
        />

        <Input
          label="Password"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Create a strong password"
        />

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Creating Account..." : "Sign Up"}
        </Button>

        <p className="text-sm text-center text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 dark:text-blue-400 underline">
            Login here
          </a>
        </p>
      </form>
    </AuthCard>
  );
}
