const express = require("express");
const passport = require("./passport");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();


app.use(passport.initialize());

const generateAccessToken = (user) => {
  return jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });
};

const generateRefreshToken = (user) => {
  return jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};


app.get("/auth/google",
  
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  })
);


app.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login",
    session: false,
  }),
  (req, res) => {
    const user = req.user;

   
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

 
    res.json({
      message: "Login successful",
      accessToken,
      refreshToken,
      user,
    });
  }
);


app.get("/", (req, res) => {
  res.send('<a href="/auth/google">Login with Google</a>');
});

app.listen(3000, () => console.log("Server running"));