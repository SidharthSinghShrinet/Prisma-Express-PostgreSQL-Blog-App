import { prisma } from "../lib/prisma.js";
import bcrypt from "bcrypt";
import generateToken from "../utils/jwt.utils.js";

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        password: false,
      },
    });
    if (!user) throw new Error("Error came during registration");
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    console.log("Error occurred while registration");
    res.status(400).json({
      success: false,
      message: "Error occurred while registration",
    });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const existingUser = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });
  if (!existingUser) {
    throw new Error(`User does not exist with this email(${email})`);
  }
  const isMatched = await bcrypt.compare(password, existingUser.password);
  if (!isMatched) {
    throw new Error("Please enter the correct credentials");
  }
  const token = generateToken(existingUser.id);
  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000,
  });
  res.status(200).json({
    success: true,
    message: "User LoggedIn Successfully",
  });
};

const logoutUser = async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({
    success: true,
    message: "User Logged Out Successfully",
  });
};

export { registerUser, loginUser, logoutUser };
