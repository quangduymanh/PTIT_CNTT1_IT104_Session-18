import React, { useState, useCallback } from "react";

const LoginForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      console.log({
        email,
        password,
      });
    },
    [email, password]
  );

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "300px", margin: "20px auto" }}>
      <div>
        <label>Email</label> <br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div style={{ marginTop: "10px" }}>
        <label>Password</label> <br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button type="submit" style={{ marginTop: "15px", padding: "5px 10px" }}>
        Submit
      </button>
    </form>
  );
};

export default LoginForm;
