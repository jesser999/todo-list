const { User } = require("../../databaseM");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "your_jwt_secret"; 

module.exports = {
  register: async (req, res) => {
    try {
      const { name, password } = req.body;

      const existingUser = await User.findOne({ name });
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = await User.create({
        name,
        password: hashedPassword,
      });

      res.status(201).send(newUser);
    } catch (error) {
      res.status(500).json({
        message: "Failed to register user",
        error: error.message,
      });
    }
  },

  login: async (req, res) => {
    try {
      const { name, password } = req.body;

      const user = await User.findOne({ name });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid password" });
      }

      const token = jwt.sign(
        { userId: user._id, name: user.name },
        JWT_SECRET,
        { expiresIn: "4h" }
      );

      res.status(200).json({ message: "Login successful", token });
    } catch (error) {
      res.status(500).json({
        message: "Failed to login",
        error: error.message,
      });
    }
  },
};
