import React, { useState } from "react";
import { IoEyeOffSharp } from "react-icons/io5";
import { IoEye } from "react-icons/io5";

const Password = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [password, setPassword] = useState("");

  const handleForm = (e) => {
    e.preventDefault();

    if (userInput == "" && password == "") {
      alert("Enter details before submit");
    } else {
      alert(`UserName: ${userInput}, Password: ${password}`);
      setPassword("");
      setUserInput("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black p-6">
      <form
        onSubmit={handleForm}
        className="bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-sm space-y-6"
      >
        <h2 className="text-2xl font-bold text-white text-center">Login</h2>

        {/* Username */}
        <div className="input-field">
          <input
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            type="text"
            placeholder="Enter the username"
            className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white placeholder-gray-400 
                       focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-gray-900 transition"
          />
        </div>

        {/* Password */}
        <div
          className="group w-full flex items-center justify-between rounded-lg bg-gray-700 
                     text-white focus-within:ring-2 focus-within:ring-indigo-500 
                     focus-within:bg-gray-900 transition"
        >
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter the password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className="w-full h-full border-none px-4 py-3 bg-transparent outline-none placeholder-gray-400"
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="cursor-pointer pr-4 text-gray-400 group-focus-within:text-indigo-400"
          >
            {showPassword ? <IoEye /> : <IoEyeOffSharp />}
          </span>
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-indigo-600 text-white font-semibold 
                     hover:bg-indigo-700 active:bg-indigo-800 transition transform hover:scale-[1.02] 
                     shadow-lg"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default Password;
