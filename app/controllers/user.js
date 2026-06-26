import bcrypt from "bcrypt";
import { prisma } from "../../app.js";
import { promisify } from "util";
import jwt from "jsonwebtoken";

const signAsync = promisify(jwt.sign);

const excludePassword = ({ password, ...user }) => user;

export const signup = async (req, res) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        const user = await prisma.user.create({
            data: {
                email: req.body.email.trim(),
                password: hashedPassword,
            },
        });

        res.status(201).json(excludePassword(user));
    } catch (err) {
        if (err.code === "P2002") {
            return res.status(409).json({ error: "Email already in use." });
        }

        return res.status(500).json({
            message: err.message || "Some error occured while trying creating user.",
        });
    }
};

export const login = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                email: req.body.email.trim(),
            },
        });

        if (!user) {
            return res.status(404).json({
                error: "User not found.",
            });
        }

        const passwordMatch = await bcrypt.compare(req.body.password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({
                error: "Invalid credentials",
            });
        }

        const token = await signAsync(
            { id: user.id },
            process.env.TOKEN_SECRET,
            {
                expiresIn: Number(process.env.JWT_EXPIRATION),
            }
        );

        return res.status(200).json({
            accessToken: token,
            user: excludePassword(user),
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message || `Some error occured while retrieving user with email "${req.body.email}".`,
        });
    }
};
