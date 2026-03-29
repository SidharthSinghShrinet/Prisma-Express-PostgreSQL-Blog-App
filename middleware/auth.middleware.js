import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";
const authenticate = async (req, res, next) => {
  const token = req?.cookies?.token;
  if (!token) {
    // throw new Error("Please Login!");
    res.status(400).json({
      success: false,
      message: "Please Login!",
    });
  }
  const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
  const { payload } = decodedToken;
  const user = await prisma.user.findUnique({
    where: {
      id: payload,
    },
  });
  req.user = user;
  next();
};

export default authenticate;
