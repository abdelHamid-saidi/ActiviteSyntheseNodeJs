const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateSignup = (req, res, next) => {
    const errors = [];
    const { email, password } = req.body;

    if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
        errors.push("A valid email is required.");
    }

    if (!password || typeof password !== "string" || password.trim().length === 0) {
        errors.push("Password is required.");
    }

    if (errors.length > 0) {
        return res.status(422).json({ errors });
    }

    next();
};

export const validateLogin = (req, res, next) => {
    const errors = [];
    const { email, password } = req.body;

    if (!email || typeof email !== "string" || email.trim().length === 0) {
        errors.push("Email is required.");
    }

    if (!password || typeof password !== "string" || password.trim().length === 0) {
        errors.push("Password is required.");
    }

    if (errors.length > 0) {
        return res.status(422).json({ errors });
    }

    next();
};
