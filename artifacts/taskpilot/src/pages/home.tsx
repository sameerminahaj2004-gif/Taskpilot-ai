import { useEffect } from "react";
import { useLocation } from "wouter";
import { getToken } from "@/lib/auth";

export default function Home() {
  const [_, setLocation] = useLocation();

  useEffect(() => {
    const token = getToken();
    if (token) {
      setLocation("/dashboard");
    } else {
      setLocation("/login");
    }
  }, [setLocation]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}