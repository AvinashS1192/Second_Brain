"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { useState } from "react";

export function SignOutButton() {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleSignOut = async () => {
    setIsLoggingOut(true);

    await signOut({
      callbackUrl: "/",
    });
  };

  return (
    <button
      onClick={handleSignOut}
      disabled={isLoggingOut}
      className="flex items-center gap-4 w-full px-4 py-3 cursor-pointer rounded-xl font-medium text-sm transition-all text-left text-red-600 hover:text-red-700 hover:bg-red-50/60 disabled:opacity-50"
    >
      <div className={isLoggingOut ? "animate-pulse" : ""}>
        <LogOut size={20} />
      </div>
    </button>
  );
}
