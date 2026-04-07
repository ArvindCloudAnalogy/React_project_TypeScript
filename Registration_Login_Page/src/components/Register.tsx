import React, { useRef, useState, useEffect, useContext } from "react";

import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const USER_REGEX = /^[A-z][A-z0-9-_]{3,23}$/;
const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register = () => {
  const { addUser } = useContext(UserContext)!;
  const navigate = useNavigate();

  const userRef = useRef<HTMLInputElement>(null);
  const errRef = useRef<HTMLParagraphElement>(null);

  const [user, setUser] = useState("");
  const [validName, setValidName] = useState(false);

  const [pwd, setPwd] = useState("");
  const [validPwd, setValidPwd] = useState(false);

  const [matchPwd, setMatchPwd] = useState("");
  const [validMatch, setValidMatch] = useState(false);

  const [email, setEmail] = useState("");
  const [validEmail, setValidEmail] = useState(false);

  const [errMsg, setErrMsg] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    userRef.current?.focus();
  }, []);

  useEffect(() => {
    setValidName(USER_REGEX.test(user));
  }, [user]);

  useEffect(() => {
    setValidPwd(PWD_REGEX.test(pwd));
    setValidMatch(pwd === matchPwd);
  }, [pwd, matchPwd]);

  useEffect(() => {
    setValidEmail(EMAIL_REGEX.test(email));
  }, [email]);

  useEffect(() => {
    setErrMsg("");
  }, [user, email, pwd, matchPwd]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const v1 = USER_REGEX.test(user);
    const v2 = PWD_REGEX.test(pwd);
    const v3 = EMAIL_REGEX.test(email);

    if (!v1 || !v2 || !v3) {
      setErrMsg("Invalid Entry!");
      return;
    }

    const res = await addUser({ username: user, email, password: pwd });

    if (res?.success) {
      setSuccess(true);
      setTimeout(() => navigate("/signin"), 1200);
      setUser("");
      setEmail("");
      setPwd("");
      setMatchPwd("");
    } else {
      setErrMsg(res?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      {success ? (
        <div className="bg-white shadow-lg rounded-2xl p-8 text-center">
          <h1 className="text-2xl font-bold text-green-600">Success! 🎉</h1>
          <p className="text-gray-600 mt-2">Redirecting to Sign In...</p>
        </div>
      ) : (
        <section className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
          <p
            ref={errRef}
            className={`${errMsg ? "bg-white-100 text-green-500 p-2 rounded mb-4" : "hidden"
              }`}
            aria-live="assertive"
          >
            {errMsg}
          </p>

          <h1 className="text-2xl font-bold text-center mb-6">
            Create Account 🚀
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">

        
            <div>
              <label className="block font-medium mb-1">
                Username


              </label>
              <input
                type="text"
                ref={userRef}
                autoComplete="off"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                required
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>


            <div>
              <label className="block font-medium mb-1">
                Email

              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                required
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>


            <div>
              <label className="block font-medium mb-1">
                Confirm Password

              </label>
              <input
                type="password"
                value={matchPwd}
                onChange={(e) => setMatchPwd(e.target.value)}
                required
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              disabled={!validName || !validEmail || !validPwd || !validMatch}
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center mt-6 text-gray-600">
            Already have an account?
            <br />
            <button
              onClick={() => navigate("/signin")}
              className="text-blue-600 font-semibold hover:underline mt-1"
            >
              Sign In
            </button>
          </p>
        </section>
      )}
    </div>
  );
};

export default Register;
