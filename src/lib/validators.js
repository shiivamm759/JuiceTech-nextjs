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
