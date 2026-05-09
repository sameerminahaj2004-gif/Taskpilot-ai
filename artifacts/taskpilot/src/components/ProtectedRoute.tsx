import { ReactNode, useEffect } from "react";
import { useLocation } from "wouter";
import { getToken } from "@/lib/auth";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const [_, setLocation] = useLocation();
  const token = getToken();

  useEffect(() => {
    if (!token) {
      setLocation("/login");
    }
  }, [token, setLocation]);

  if (!token) {
    return null;
  }

  return <>{children}</>;
}