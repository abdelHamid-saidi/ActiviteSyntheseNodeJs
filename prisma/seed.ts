import bcrypt from "bcrypt";
import { prisma } from "../app.js";

const users = [
    { id: 1, email: "jean@snack-etoile.fr", password_clair: "password123" },
    { id: 2, email: "marie@snack-soleil.fr", password_clair: "password123" },
];

const products = [
    { name: "Portion de frites", quantity: 25, userId: 1 },
    { name: "Coca-Cola", quantity: 48, userId: 1 },
    { name: "Sprite", quantity: 30, userId: 1 },
    { name: "Chips", quantity: 50, userId: 2 },
    { name: "Glace vanille", quantity: 15, userId: 2 },
    { name: "Glace fraise", quantity: 20, userId: 2 },
];

async function main() {
    await prisma.product.deleteMany();
    await prisma.user.deleteMany();

    for (const user of users) {
        const hashedPassword = await bcrypt.hash(user.password_clair, 10);
        await prisma.user.create({
            data: {
                id: user.id,
                email: user.email,
                password: hashedPassword,
            },
        });
    }

    await prisma.product.createMany({ data: products });
}

main()
    .catch((e) => console.error(e))
    .finally(async () => await prisma.$disconnect());
