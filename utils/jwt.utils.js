import jwt from "jsonwebtoken";

const generateToken = (payload) => {
  return jwt.sign({ payload }, process.env.JWT_SECRET_KEY, {
    expiresIn: "24d",
  });
};

export default generateToken;
