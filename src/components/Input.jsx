import { useState } from "react";
import "./Input.css";

export function Input() {
  const [showPassword, setShowPassword] = useState(false);

  function handleShowPassword() {
    setShowPassword(!showPassword);
  }

  return (
    <>
      <div>
        <input className="input" type="email" placeholder="Email" />
      </div>
      <div>
        <input
          className="input"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
        />
        <button className="input-button" onClick={handleShowPassword}>
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>
    </>
  );
}
