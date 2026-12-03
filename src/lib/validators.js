/**
 * Input validation helpers shared across Server Actions and REST API Route Handlers.
 */

export function validateEmail(email) {
  if (typeof email !== "string") return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateRegistration({ name, email, password, confirmPassword }) {
  const errors = {};
  if (!name || name.trim().length < 2) {
    errors.name = "Full name must be at least 2 characters.";
  }
  if (!validateEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!password || password.length < 6) {
    errors.password = "Password must be at least 6 characters long.";
  }
  if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateLogin({ email, password }) {
  const errors = {};
  if (!validateEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!password) {
    errors.password = "Password is required.";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateJuicePlan({ juiceId, deliveryDate, frequency, deliveryTime }) {
  const errors = {};
  if (!juiceId || Number.isNaN(Number(juiceId))) {
    errors.juiceId = "Please select a juice.";
  }
  if (!deliveryDate) {
    errors.deliveryDate = "Please choose a delivery date.";
  } else {
    const chosen = new Date(deliveryDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(chosen.getTime()) || chosen < today) {
      errors.deliveryDate = "Delivery date cannot be in the past.";
    }
  }
  const validFrequencies = ["Daily", "Weekdays", "Alternate Days"];
  if (!validFrequencies.includes(frequency)) {
    errors.frequency = "Invalid delivery frequency.";
  }
  const validTimes = ["Morning", "Afternoon"];
  if (!validTimes.includes(deliveryTime)) {
    errors.deliveryTime = "Invalid delivery time slot.";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validatePauseDates({ pauseStartDate, resumeDate }) {
  const errors = {};
  if (!pauseStartDate) {
    errors.pauseStartDate = "Pause start date is required.";
  }
  if (!resumeDate) {
    errors.resumeDate = "Resume date is required.";
  }
  if (pauseStartDate && resumeDate) {
    const start = new Date(pauseStartDate);
    const resume = new Date(resumeDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(start.getTime()) || start < today) {
      errors.pauseStartDate = "Pause start date cannot be in the past.";
    }
    if (Number.isNaN(resume.getTime()) || resume < start) {
      errors.resumeDate = "Resume date cannot be earlier than the pause start date.";
    }
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateRechargeAmount(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || !Number.isInteger(num) || num < 50 || num > 50000) {
    return {
      valid: false,
      error: "Recharge amount must be a whole number between ₹50 and ₹50,000.",
    };
  }
  return { valid: true, amount: num };
}

export const TICKET_CATEGORIES = [
  "Order",
  "Payment",
  "Subscription",
  "Delivery",
  "Account",
  "Other",
];

export const TICKET_STATUSES = [
  "Open",
  "In Progress",
  "Awaiting Customer",
  "Resolved",
  "Closed",
];

export const TICKET_PRIORITIES = ["Low", "Medium", "High", "Urgent"];

export const FEEDBACK_CATEGORIES = [
  "Product",
  "Delivery",
  "Service",
  "Website",
  "Overall Experience",
];

export function validateSupportTicket({ category, subject, description }) {
  if (!TICKET_CATEGORIES.includes(category)) {
    return { valid: false, error: "Please select a valid ticket category." };
  }
  if (!subject || subject.trim().length < 4 || subject.trim().length > 140) {
    return {
      valid: false,
      error: "Subject must be between 4 and 140 characters.",
    };
  }
  if (!description || description.trim().length < 10) {
    return {
      valid: false,
      error: "Please describe your issue in at least 10 characters.",
    };
  }
  return { valid: true };
}

export function validateSupportMessage(message) {
  if (!message || message.trim().length < 2) {
    return { valid: false, error: "Message cannot be empty." };
  }
  return { valid: true };
}

export function validateFeedback({ category, rating, message }) {
  if (!FEEDBACK_CATEGORIES.includes(category)) {
    return { valid: false, error: "Please select a valid feedback category." };
  }
  const numRating = Number(rating);
  if (!Number.isInteger(numRating) || numRating < 1 || numRating > 5) {
    return { valid: false, error: "Rating must be between 1 and 5 stars." };
  }
  if (!message || message.trim().length < 5) {
    return {
      valid: false,
      error: "Please enter a feedback message (at least 5 characters).",
    };
  }
  return { valid: true, rating: numRating };
}
