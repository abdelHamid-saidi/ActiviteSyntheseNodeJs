const validateName = (name) => {
    if (!name || typeof name !== "string") {
        return "Name is required.";
    }

    const trimmedName = name.trim();

    if (trimmedName.length < 3 || trimmedName.length > 40) {
        return "Name must be between 3 and 40 characters.";
    }

    return null;
};

const validateQuantity = (quantity) => {
    if (quantity === undefined || quantity === null) {
        return "Quantity is required.";
    }

    const parsedQuantity = Number(quantity);

    if (!Number.isInteger(parsedQuantity) || parsedQuantity < 0) {
        return "Quantity must be an integer greater than or equal to 0.";
    }

    return null;
};

export const validateProductCreate = (req, res, next) => {
    const errors = [];

    const nameError = validateName(req.body.name);
    if (nameError) errors.push(nameError);

    const quantityError = validateQuantity(req.body.quantity);
    if (quantityError) errors.push(quantityError);

    if (errors.length > 0) {
        return res.status(422).json({ errors });
    }

    req.body.name = req.body.name.trim();
    req.body.quantity = Number(req.body.quantity);

    next();
};

export const validateProductUpdate = (req, res, next) => {
    const errors = [];

    const nameError = validateName(req.body.name);
    if (nameError) errors.push(nameError);

    const quantityError = validateQuantity(req.body.quantity);
    if (quantityError) errors.push(quantityError);

    if (errors.length > 0) {
        return res.status(422).json({ errors });
    }

    req.body.name = req.body.name.trim();
    req.body.quantity = Number(req.body.quantity);

    next();
};
