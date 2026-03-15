import { useState, useCallback } from "react";
import { MAX_INTERESTS } from "../data/interests";

const initialState = {
  roomName: "",
  description: "",
  selectedInterests: [],
};

const validate = ({ roomName, description, selectedInterests }) => {
  const errors = {};
  if (!roomName.trim()) errors.roomName = "Room name is required.";
  else if (roomName.trim().length < 3)
    errors.roomName = "Room name must be at least 3 characters.";
  else if (roomName.trim().length > 50)
    errors.roomName = "Room name must be under 50 characters.";

  if (!description.trim()) errors.description = "Description is required.";
  else if (description.trim().length < 10)
    errors.description = "Description must be at least 10 characters.";
  else if (description.trim().length > 300)
    errors.description = "Description must be under 300 characters.";

  if (selectedInterests.length === 0)
    errors.interests = "Please select at least 1 interest.";
  else if (selectedInterests.length > MAX_INTERESTS)
    errors.interests = `You can select up to ${MAX_INTERESTS} interests.`;

  return errors;
};

export const useChatroomForm = () => {
  const [fields, setFields] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setField = useCallback((name, value) => {
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }, []);

  const toggleInterest = useCallback((id) => {
    setFields((prev) => {
      const already = prev.selectedInterests.includes(id);
      if (!already && prev.selectedInterests.length >= MAX_INTERESTS) return prev;
      return {
        ...prev,
        selectedInterests: already
          ? prev.selectedInterests.filter((i) => i !== id)
          : [...prev.selectedInterests, id],
      };
    });
    setErrors((prev) => ({ ...prev, interests: undefined }));
  }, []);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      const validationErrors = validate(fields);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }
      setIsSubmitting(true);
      await new Promise((r) => setTimeout(r, 1400));
      setIsSubmitting(false);
      setSubmitted(true);
    },
    [fields]
  );

  const reset = useCallback(() => {
    setFields(initialState);
    setErrors({});
    setSubmitted(false);
  }, []);

  return {
    fields,
    errors,
    submitted,
    isSubmitting,
    setField,
    toggleInterest,
    handleSubmit,
    reset,
  };
};