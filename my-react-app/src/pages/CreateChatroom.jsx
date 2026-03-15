import React from "react";
import ChatroomForm from "../components/ChatroomForm";
import SuccessScreen from "../components/SuccessScreen";
import { useChatroomForm } from "../hooks/useChatroomForm";

const App = () => {
  const {
    fields,
    errors,
    submitted,
    isSubmitting,
    setField,
    toggleInterest,
    handleSubmit,
    reset,
  } = useChatroomForm();

  return (
    <div
      className="min-h-screen w-full flex items-start md:items-center justify-center px-4 py-10"
      style={{
        background: "rgb(15, 23, 32)",
        backgroundImage:
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,200,150,0.1) 0%, transparent 70%)",
      }}
    >
      {/* Decorative glow orbs */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-150 h-75 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(0,200,150,0.07) 0%, transparent 70%)",
        }}
      />
      <div
        className="fixed bottom-0 right-0 w-96 h-96 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(0,121,107,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="w-full max-w-lg relative z-10">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
              style={{ background: "linear-gradient(135deg, rgb(0,200,150), rgb(0,121,107))" }}
            >
              💬
            </span>
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: "rgb(0, 200, 150)" }}
            >
              Chatrooms
            </span>
          </div>
          <h1
            className="text-3xl md:text-4xl font-extrabold leading-tight"
            style={{ color: "rgb(224, 247, 242)" }}
          >
            Create a Room
          </h1>
          <p className="mt-2 text-sm" style={{ color: "rgb(100, 180, 160)" }}>
            Set up your space, pick your interests, and invite your people.
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-6 md:p-8"
          style={{
            background: "rgba(224, 247, 242, 0.03)",
            border: "1px solid rgba(100, 255, 218, 0.1)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 24px 64px rgba(0,0,0,0.4), inset 0 1px 0 rgba(100,255,218,0.06)",
          }}
        >
          {submitted ? (
            <SuccessScreen fields={fields} onReset={reset} />
          ) : (
            <ChatroomForm
              fields={fields}
              errors={errors}
              isSubmitting={isSubmitting}
              setField={setField}
              toggleInterest={toggleInterest}
              onSubmit={handleSubmit}
            />
          )}
        </div>

        {/* Footer note */}
        {!submitted && (
          <p className="text-center text-xs mt-5" style={{ color: "rgba(100,180,160,0.5)" }}>
            Your room will be visible to all users. Choose interests carefully.
          </p>
        )}
      </div>
    </div>
  );
};

export default App;