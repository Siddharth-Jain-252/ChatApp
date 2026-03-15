export default function SignUpStrip() {
  return (
    <div
      className="w-full py-4 flex items-center justify-center rounded-2xl"
      style={{
        maxWidth: 420,
        background: "rgba(15,23,32,0.80)",
        border: "1.5px solid rgba(0,200,150,0.15)",
        backdropFilter: "blur(12px)",
      }}
    >
      <p className="text-sm" style={{ color: "rgba(224,247,242,0.6)", fontFamily: "'DM Sans', sans-serif" }}>
        Don't have an account?{" "}
        <button
          type="button"
          className="font-semibold transition-colors duration-150"
          style={{ color: "rgb(0,200,150)", background: "none", border: "none", cursor: "pointer" }}
          onMouseEnter={(e) => e.currentTarget.style.color = "rgb(100,255,218)"}
          onMouseLeave={(e) => e.currentTarget.style.color = "rgb(0,200,150)"}
        >
          Sign up
        </button>
      </p>
    </div>
  );
}