"use client";
import React from "react";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setError(null);

    const result = await signIn("credentials", {
      redirect: false,
      username,
      password,
    });

    if (result?.error) {
      setError(result?.error);
    } else if (result?.ok) {
      router.push(callbackUrl);
    }
  };
  return (
    <div>
      <div className="max-h-screen flex">
        <div className="hidden md:flex md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6"
            alt="Plant"
            className="object-cover w-full h-full"
          />
        </div>

        <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-50">
          <div className="w-full max-w-md px-8">
            <h2 className="text-3xl font-semibold text-gray-800 mb-2">
              Welcome back!
            </h2>
            {error && (
              <p
                style={{
                  color: "red",
                  backgroundColor: "#ffecec",
                  border: "1px solid #e0b4b4",
                  padding: "10px",
                  borderRadius: "4px",
                }}
              >
                {error}
              </p>
            )}

            <p className="text-gray-500 mb-6 text-sm">
              Enter your Credentials to access your account
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="username" className="text-sm text-gray-600">
                  Email address
                </label>
                <input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="Enter your Username"
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg
             outline-none focus:outline-none focus:border-2
             focus:border-green-600 focus:ring-0"
                />
              </div>

              <div>
                <label htmlFor="password" className="text-sm text-gray-600">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter password"
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg
             outline-none focus:outline-none focus:border-2
             focus:border-green-600 focus:ring-0"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
