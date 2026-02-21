import React from "react";

const LoginPage = () => {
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

            <p className="text-gray-500 mb-6 text-sm">
              Enter your Credentials to access your account
            </p>

            <form className="space-y-4">
              <div>
                <label className="text-sm text-gray-600">Email address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-lg
             outline-none focus:outline-none focus:border-2
             focus:border-green-600 focus:ring-0"
                />
              </div>

              <div>
                <input
                  type="password"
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
