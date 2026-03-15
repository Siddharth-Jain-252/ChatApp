export default function SocialButton({ icon, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 transition-all duration-200 text-sm font-medium"
      style={{
        background: "rgba(0,200,150,0.07)",
        border: "1.5px solid rgba(0,200,150,0.22)",
        color: "rgb(224,247,242)",
        fontFamily: "'DM Sans', sans-serif",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "rgba(0,200,150,0.14)";
        e.currentTarget.style.borderColor = "rgba(0,200,150,0.5)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "rgba(0,200,150,0.07)";
        e.currentTarget.style.borderColor = "rgba(0,200,150,0.22)";
      }}
    >
      <span className="text-base">{icon}</span>
      <span>{label}</span>
    </button>
  );
}