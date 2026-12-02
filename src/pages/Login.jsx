import React, { useState } from "react";
import "./login.css";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    const { data, error } =
      mode === "login" ? await signIn(email, password) : await signUp(email, password);

    setBusy(false);
    if (error) {
      setMessage(error.message);
      return;
    }
    // Ако в Supabase е включено "Confirm email", няма сесия до потвърждение
    if (mode === "register" && !data.session) {
      setMessage("Registration successful. Check your email to confirm your account.");
    }
    // При успешен вход AuthContext сам ще смени екрана
  };

  const switchMode = (e, next) => {
    e.preventDefault();
    setMode(next);
    setMessage("");
  };

  return (
    <div className="loginPage">
      <form className="loginCard" onSubmit={handleSubmit}>
        <h1>
          <i className="bi bi-controller"></i> Play
        </h1>
        <input
          type="email"
          className="form-control authInput"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          className="form-control authInput"
          placeholder="Password (min 6 characters)"
          value={password}
          onChange={e => setPassword(e.target.value)}
          minLength={6}
          required
        />
        <button type="submit" className="authBtn" disabled={busy}>
          {mode === "login" ? "Log in" : "Create account"}
        </button>
        {message && <div className="authMessage">{message}</div>}
        <div className="authSwitch">
          {mode === "login" ? (
            <>
              No account? <a href="#" onClick={e => switchMode(e, "register")}>Register</a>
            </>
          ) : (
            <>
              Already registered? <a href="#" onClick={e => switchMode(e, "login")}>Log in</a>
            </>
          )}
        </div>
      </form>
    </div>
  );
}

export default Login;
