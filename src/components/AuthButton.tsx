"use client";

import Link from "next/link";
import { FC } from "react";
import { useRouter } from "next/navigation";

interface AuthButtonProps {
  isAuthenticated: boolean;
  onLogout: () => void;
  mobile?: boolean; // optional flag for mobile menu styling
}

const AuthButton: FC<AuthButtonProps> = ({ isAuthenticated, onLogout, mobile }) => {
  const router = useRouter();
  const linkClass = "text-[#e5e5e5] hover:underline";
  const buttonClass = "text-[#e5e5e5] hover:underline";

  const handleLogin = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("auth", "true");
    }
    router.push("/admin/add-item");
  };

  if (isAuthenticated) {
    return (
      <button onClick={onLogout} className={buttonClass}>
        Logout{mobile ? "" : ""}
      </button>
    );
  }

  return (
    <button onClick={handleLogin} className={linkClass}>
      Login{mobile ? "" : ""}
    </button>
  );
};

export default AuthButton;
