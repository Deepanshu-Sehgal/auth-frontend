"use client";

import { useDispatch } from "react-redux";
import { signup } from "@/redux/slices/authSlice";
import { useState } from "react";
import { AppDispatch } from "@/redux/store";

export default function SignupForm() {
  const dispatch = useDispatch<AppDispatch>();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    dispatch(signup(form) as any);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <br />
      <br />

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

      <button type="submit">Signup</button>
    </form>
  );
}
