"use client";

import { useDispatch } from "react-redux";
import { login } from "@/redux/slices/authSlice";
import { useState } from "react";
import { useRouter } from "next/navigation";
import App from "next/app";
import { AppDispatch } from "@/redux/store";

export default function LoginForm() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res: any = await dispatch(login(form));

    if (res.payload?.token) {
      router.push("/dashboard");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <br />
      <br />

      <button type="submit">Login</button>
    </form>
  );
}
