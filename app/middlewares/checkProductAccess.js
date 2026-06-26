import { prisma } from "../../app.js";

export default async (req, res, next) => {
    try {
        const productId = Number(req.params.id);

        if (Number.isNaN(productId)) {
            return res.status(422).json({ errors: ["Invalid product id."] });
        }

        const product = await prisma.product.findUnique({
            where: { id: productId },
        });

        if (!product) {
            return res.status(404).json({ error: "Product not found." });
        }

        if (product.userId !== req.auth.userId) {
            return res.status(403).json({ error: "Access denied." });
        }

        req.product = product;
        next();
    } catch (err) {
        return res.status(500).json({
            message: err.message || "Some error occured while checking product access.",
        });
    }
};
