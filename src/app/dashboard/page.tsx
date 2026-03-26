"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { useDispatch } from "react-redux";
import { logout } from "@/redux/slices/authSlice";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    router.push("/");
  };

  return (
    <ProtectedRoute>
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h1>Dashboard 🔐</h1>
        <p>You are logged in successfully 🎉</p>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </ProtectedRoute>
  );
}