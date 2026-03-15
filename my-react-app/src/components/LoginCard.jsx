import { useLoginForm } from "../hooks/useLoginForm.js";
import BrandHeader    from "./BrandHeader.jsx";
import InputField     from "./InputField.jsx";
import SocialButton   from "./SocialButton.jsx";

export default function LoginCard() {
  const {
    fields, errors, loading, submitted, showPassword,
    handleChange, handleSubmit, togglePassword,
  } = useLoginForm();

  if (submitted) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-4 p-10 rounded-3xl text-center"
        style={{
          background: "rgba(0,200,150,0.06)",
          border: "1.5px solid rgba(0,200,150,0.25)",
          boxShadow: "0 0 60px rgba(0,200,150,0.12)",
          minWidth: 320,
        }}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
          style={{ background: "rgba(0,200,150,0.15)", border: "2px solid rgba(0,200,150,0.4)" }}
        >
          ✓
        </div>
        <h2 className="text-xl font-bold" style={{ color:"rgb(100,255,218)", fontFamily:"'Syne',sans-serif" }}>
          Welcome back!
        </h2>
        <p className="text-sm" style={{ color:"rgba(224,247,242,0.6)", fontFamily:"'DM Sans',sans-serif" }}>
          You've successfully signed in to Lumora.
        </p>
      </div>
    );
  }

  return (
    <div
      className="w-full rounded-3xl p-8 sm:p-10 flex flex-col gap-5"
      style={{
        maxWidth: 420,
        background: "rgba(15,23,32,0.92)",
        border: "1.5px solid rgba(0,200,150,0.2)",
        boxShadow: "0 8px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,200,150,0.06)",
        backdropFilter: "blur(18px)",
      }}
    >
      <BrandHeader />

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {/* Identifier */}
        <InputField
          name="identifier"
          type="text"
          placeholder="Phone number, username, or email"
          value={fields.identifier}
          onChange={handleChange}
          error={errors.identifier}
          autoComplete="username"
        />

        {/* Password */}
        <InputField
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={fields.password}
          onChange={handleChange}
          error={errors.password}
          autoComplete="current-password"
          rightSlot={
            <button
              type="button"
              onClick={togglePassword}
              className="text-xs font-semibold tracking-wide transition-colors duration-150"
              style={{
                color: "rgb(0,200,150)",
                fontFamily: "'DM Sans', sans-serif",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          }
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl font-semibold text-sm tracking-wide transition-all duration-200 relative overflow-hidden"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            background: loading
              ? "rgba(0,121,107,0.5)"
              : "linear-gradient(135deg, rgb(0,200,150), rgb(0,121,107))",
            color: "rgb(15,23,32)",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            boxShadow: loading ? "none" : "0 4px 20px rgba(0,200,150,0.35)",
            fontSize: "0.95rem",
            letterSpacing: "0.03em",
          }}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.boxShadow = "0 6px 28px rgba(0,200,150,0.5)";
          }}
          onMouseLeave={(e) => {
            if (!loading) e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,200,150,0.35)";
          }}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="rgba(15,23,32,0.3)" strokeWidth="3"/>
                <path d="M12 2 a10 10 0 0 1 10 10" stroke="rgb(15,23,32)" strokeWidth="3" strokeLinecap="round"/>
              </svg>
              Signing in…
            </span>
          ) : "Log in"}
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px" style={{ background: "rgba(0,200,150,0.15)" }} />
        <span className="text-xs tracking-widest font-medium" style={{ color: "rgba(100,255,218,0.4)", fontFamily:"'DM Sans',sans-serif" }}>
          OR
        </span>
        <div className="flex-1 h-px" style={{ background: "rgba(0,200,150,0.15)" }} />
      </div>

      {/* Social */}
      <div className="flex gap-3">
        <SocialButton
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="rgb(100,255,218)">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          }
          label="Twitter"
        />
        <SocialButton
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="rgb(100,255,218)">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          }
          label="Facebook"
        />
      </div>

      {/* Forgot */}
      <div className="text-center -mt-1">
        <button
          type="button"
          className="text-sm font-medium transition-colors duration-150"
          style={{ color: "rgb(0,200,150)", fontFamily:"'DM Sans',sans-serif", background:"none", border:"none", cursor:"pointer" }}
          onMouseEnter={(e) => e.currentTarget.style.color = "rgb(100,255,218)"}
          onMouseLeave={(e) => e.currentTarget.style.color = "rgb(0,200,150)"}
        >
          Forgot password?
        </button>
      </div>
    </div>
  );
}