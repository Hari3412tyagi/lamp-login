import "../styles/login.css";

export default function Login() {
  return (
    <div className="login-card">

      <h2>Welcome Back</h2>
      <p>Sign in to continue</p>

      <input type="email" placeholder="Email Address" />

      <input type="password" placeholder="Password" />

      <div className="row">
        <label>
          <input type="checkbox" />
          Remember Me
        </label>

        <a href="#">Forgot?</a>
      </div>

      <button>Sign In</button>

      <div className="divider">
        <span>OR</span>
      </div>

      <button className="google-btn">
        Continue with Google
      </button>

    </div>
  );
}