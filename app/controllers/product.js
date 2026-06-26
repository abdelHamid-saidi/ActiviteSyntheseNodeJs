import { prisma } from "../../app.js";

const getProductLinks = (req, product) => {
    const baseUrl = `${req.protocol}://${req.get("host")}/api/products`;

    return [
        {
            rel: "self",
            method: "GET",
            href: `${baseUrl}/${product.id}`,
        },
        {
            rel: "update",
            method: "PUT",
            href: `${baseUrl}/${product.id}`,
        },
        {
            rel: "delete",
            method: "DELETE",
            href: `${baseUrl}/${product.id}`,
        },
    ];
};

const formatProduct = (req, product) => ({
    ...product,
    links: getProductLinks(req, product),
});

export const readAll = async (req, res) => {
    try {
        const products = await prisma.product.findMany({
            where: { userId: req.auth.userId },
        });

        res.status(200).json(products.map((product) => formatProduct(req, product)));
    } catch (err) {
        return res.status(500).json({
            message: err.message || "Some error occured while trying retrieving products.",
        });
    }
};

export const readOne = async (req, res) => {
    try {
        res.status(200).json(formatProduct(req, req.product));
    } catch (err) {
        return res.status(500).json({
            message: err.message || "Some error occured while trying retrieving product.",
        });
    }
};

export const create = async (req, res) => {
    try {
        const product = await prisma.product.create({
            data: {
                name: req.body.name,
                quantity: req.body.quantity,
                userId: req.auth.userId,
            },
        });

        res.status(201).json(formatProduct(req, product));
    } catch (err) {
        return res.status(500).json({
            message: err.message || "Some error occured while trying creating product.",
        });
    }
};

export const update = async (req, res) => {
    try {
        const product = await prisma.product.update({
            where: { id: req.product.id },
            data: {
                name: req.body.name,
                quantity: req.body.quantity,
            },
        });

        res.status(200).json(formatProduct(req, product));
    } catch (err) {
        if (err.code === "P2025") {
            return res.status(404).json({ error: "Product not found." });
        }

        return res.status(500).json({
            message: err.message || "Some error occured while trying updating product.",
        });
    }
};

export const remove = async (req, res) => {
    try {
        await prisma.product.delete({
            where: { id: req.product.id },
        });

        res.status(204).send();
    } catch (err) {
        if (err.code === "P2025") {
            return res.status(404).json({ error: "Product not found." });
        }

        return res.status(500).json({
            message: err.message || "Some error occured while trying deleting product.",
        });
    }
};
