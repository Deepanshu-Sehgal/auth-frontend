"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function ProtectedRoute({ children }: any) {
  const router = useRouter();
  const tokenFromRedux = useSelector((state: RootState) => state.auth.token);

  useEffect(() => {
    const token = tokenFromRedux || localStorage.getItem("token");

    if (!token) {
      router.push("/");
    }
  }, [tokenFromRedux]);

  return children;
}