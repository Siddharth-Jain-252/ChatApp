import React from "react";
import FormField from "./FormField";
import InterestsSelector from "./InterestsSelector";

const inputStyle = {
  background: "rgba(0, 200, 150, 0.06)",
  border: "1px solid rgba(100, 255, 218, 0.2)",
  color: "rgb(224, 247, 242)",
  outline: "none",
};

const ChatroomForm = ({ fields, errors, isSubmitting, setField, toggleInterest, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      {/* Room Name */}
      <FormField
        label="Room Name"
        error={errors.roomName}
        hint={`${fields.roomName.length}/50 characters`}
      >
        <input
          type="text"
          value={fields.roomName}
          onChange={(e) => setField("roomName", e.target.value)}
          placeholder="e.g. Night Owl Coders"
          maxLength={50}
          className="w-full rounded-xl px-4 py-3 text-sm transition-all duration-200 placeholder:opacity-40"
          style={{
            ...inputStyle,
            borderColor: errors.roomName ? "rgba(255,100,100,0.5)" : "rgba(100, 255, 218, 0.2)",
          }}
        />
      </FormField>

      {/* Description */}
      <FormField
        label="Description"
        error={errors.description}
        hint={`${fields.description.length}/300 characters`}
      >
        <textarea
          value={fields.description}
          onChange={(e) => setField("description", e.target.value)}
          placeholder="What is this room about? Who should join?"
          maxLength={300}
          rows={4}
          className="w-full rounded-xl px-4 py-3 text-sm transition-all duration-200 resize-none placeholder:opacity-40"
          style={{
            ...inputStyle,
            borderColor: errors.description ? "rgba(255,100,100,0.5)" : "rgba(100, 255, 218, 0.2)",
          }}
        />
      </FormField>

      {/* Interests */}
      <InterestsSelector
        selected={fields.selectedInterests}
        onToggle={toggleInterest}
        error={errors.interests}
      />

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 mt-2 relative overflow-hidden"
        style={{
          background: isSubmitting
            ? "rgba(0,200,150,0.3)"
            : "linear-gradient(135deg, rgb(0,200,150), rgb(0,121,107))",
          color: isSubmitting ? "rgba(224,247,242,0.6)" : "rgb(15, 23, 32)",
          cursor: isSubmitting ? "not-allowed" : "pointer",
          boxShadow: isSubmitting ? "none" : "0 4px 24px rgba(0,200,150,0.35)",
        }}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            Creating Room…
          </span>
        ) : (
          "Create Chatroom →"
        )}
      </button>
    </form>
  );
};

export default ChatroomForm;