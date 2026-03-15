/**
 * Lumora — Login Page
 * Multi-file React + Tailwind implementation
 *
 * File structure:
 *   LoginPage.jsx              ← entry / layout
 *   components/
 *     BackgroundDecor.jsx      ← grid, glows, phone silhouette
 *     BrandHeader.jsx          ← logo + wordmark
 *     InputField.jsx           ← reusable text input
 *     SocialButton.jsx         ← OAuth button
 *     LoginCard.jsx            ← main form card
 *     SignUpStrip.jsx          ← bottom "don't have account" strip
 *   hooks/
 *     useLoginForm.js          ← form state & validation
 *   utils/
 *     theme.js                 ← color tokens
 */

import BackgroundDecor from "../components/BackgroundDecor.jsx";
import LoginCard       from "../components/LoginCard.jsx";
import SignUpStrip     from "../components/SignUpStrip.jsx";

// ─── Google Fonts injected once ──────────────────────────────────────────────
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; }
    input::placeholder { color: rgba(100,255,218,0.4) !important; }
    @keyframes fadeUp {
      from { opacity:0; transform:translateY(18px); }
      to   { opacity:1; transform:translateY(0); }
    }
    .fade-up { animation: fadeUp 0.55s cubic-bezier(.22,1,.36,1) both; }
    .fade-up-1 { animation-delay: 0.05s; }
    .fade-up-2 { animation-delay: 0.12s; }
  `}</style>
);

export default function LoginPage() {
  return (
    <>
      <FontLoader />

      {/* Root */}
      <div
        className="min-h-screen w-full flex flex-col items-center justify-center relative px-4 py-10 gap-4"
        style={{ background: "rgb(15,23,32)" }}
      >
        <BackgroundDecor />

        {/* Card */}
        <div className="relative z-10 w-full flex flex-col items-center gap-4">
          <div className="fade-up fade-up-1 w-full flex justify-center">
            <LoginCard />
          </div>
          <div className="fade-up fade-up-2 w-full flex justify-center">
            <SignUpStrip />
          </div>
        </div>
      </div>
    </>
  );
}