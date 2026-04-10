const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;

require("dotenv").config();
let users = [];




passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
     
      const email = profile.emails[0].value;

      
      let user = users.find(u => u.email === email);

      
      if (!user) {
       
        user = {
          id: Date.now().toString(),
          googleId: profile.id,
          name: profile.displayName,
          email,
          profilePic: profile.photos[0].value,
        };
        users.push(user);

        console.log(user)
      } else {
      
        user.googleId = profile.id;
      }

      return done(null, user);
    }
  )
);

module.exports = passport;