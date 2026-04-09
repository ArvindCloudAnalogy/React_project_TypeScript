import React, { useRef, useState, useEffect, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const { login, token } = useContext(UserContext)!;
  const navigate = useNavigate();

  const userRef = useRef<HTMLInputElement>(null);
  const errRef = useRef<HTMLParagraphElement>(null);

  const [user, setUser] = useState("");
  const [pwd, setPwd] = useState("");
  const [errMsg, setErrMsg] = useState("");

  useEffect(() => {
    userRef.current?.focus();
  }, []);

  useEffect(() => {
    setErrMsg("");
  }, [user, pwd]);


  useEffect(() => {
    if (token) {
      navigate("/dashboard");
    }
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isEmail = user.includes("@");
    const loginData = isEmail
      ? { email: user, password: pwd }
      : { username: user, password: pwd };

    const res = await login(loginData);

   
    if (!res?.token) {
      setErrMsg(res?.message || "Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <section className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

        <p
          ref={errRef}
          className={`${
            errMsg ? "bg-red-100 text-red-600 p-2 rounded mb-4" : "hidden"
          }`}
          aria-live="assertive"
        >
          {errMsg}
        </p>

        <h1 className="text-2xl font-bold text-center mb-6">
          Hello User
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block font-medium mb-1">
              Username / Email
            </label>
            <input
              type="text"
              ref={userRef}
              autoComplete="off"
              placeholder="Enter username or email"
              onChange={(e) => setUser(e.target.value)}
              value={user}
              required
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              onChange={(e) => setPwd(e.target.value)}
              value={pwd}
              required
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            disabled={!user || !pwd}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Sign In
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Not registered?
          <br />
          <button
            onClick={() => navigate("/register")}
            className="text-blue-600 font-semibold hover:underline mt-1"
          >
            Create Account
          </button>
        </p>
      </section>
    </div>
  );
};

export default SignIn;
