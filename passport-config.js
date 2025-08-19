//1)  (accessToken, refreshToken, profile, done)

//2) if i buy a train ticket using upi and during ticket checking if i lost the tkt i can show my upi transaction here
// and get new tkt., upi transaction is refreshtoken and physical tkt is the access token (may be lost or stolen)
//but we must not let our transaction id stolen if we do so then someone may tell they booked the tkt so store refresh token db securely

//3) profile stores user's data, done used to store what to be stored in session here we not using db so it will be saved in RAM,here we will store only user id in session with only user's id we can traceback to the users profile and we can know his other info like username, mailid,...

//4 ✅ Serialize: Stores a small piece of user data (like user.id) into the session after login.
// ✅ Deserialize: Uses that ID from session to fetch the full user object on every request.

import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import dotenv from "dotenv"

dotenv.config()

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
},
    (accessToken, refreshToken, profile, done) => {
        return done(null, profile)
    }
))

passport.serializeUser((user,done) => {
    done(null, user)
})

passport.deserializeUser((user, done) => {
    done(null, user)
})