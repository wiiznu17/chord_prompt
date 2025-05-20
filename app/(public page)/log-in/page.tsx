"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();

  const res = await signIn("credentials", {
    email,
    password,
    redirect: false, // ใช้ false เพื่อจัดการ redirect เอง
  });

  if (res?.ok) {
    router.push("/");
  } else {
    alert("Login failed. Please check your credentials.");
  }
};

  return (
    <div className="flex items-center justify-center bg-background text-foreground">
      <div className="w-full max-w-xl p-6 bg-card rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login Dummy</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="form-group">
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email:
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
          </div>
          <div className="form-group">
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-1"
            >
              Password:
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border rounded-md bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring"
          >
            Login
          </button>
        </form>
        <div className="mt-4 text-center">
          <p className="text-sm text-muted-foreground">Don&rsquo;t have an account?</p>
          <a
            href="/sign-up"
            className="inline-block mt-2 py-2 px-4 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-ring"
          >
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;