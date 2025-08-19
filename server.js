import express from "express"
import session from "express-session"
import passport from "passport"
import dotenv from "dotenv"
import "./passport-config.js"

dotenv.config()
const app = express()


//session id for the user
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}))

//passport middleware
app.use(passport.initialize())
app.use(passport.session())


//ROUTE HANDLING

//home page
app.get("/", (req, res) => res.send(`<h2>Welcome</h2><a href="auth/google">Login with google</a>`))

// send user to Google's OAuth 2.0 login screen
app.get("/auth/google", passport.authenticate("google", {scope: ["profile", "email"]}))

//if o auth is success then go to redirect or else go to home page again
app.get("/auth/google/callback", passport.authenticate("google", {failureRedirect: "/"}), (req, res) => res.redirect("/dashboard"))

//ROUTE HANDLING but protected route handling

// after successful OAuth, user session is active (from passport) and we welcome the user
app.get("/dashboard", ensureAuthenticated, (req, res) => {
    res.send(`<h2>Welcome ${req.user.displayName}</h2> <p>Email: ${req.user.emails[0].value}</p>
        <img src="${req.user.photos[0].value}"/>
        <br/> <a href="/logout">Logout</a>`
    )
})

//clear the session id go to home page again
app.get("/logout", (req, res) => {
    req.logout(() => {
        res.redirect("/")
    })
})


//we can also write this if check inside route handling
// but for best practice here we do custom middleware in between req,res lifecycle
function ensureAuthenticated(req, res, next){
    if (req.isAuthenticated()) return next()
    res.redirect("/")
}

const port = process.env.PORT

app.listen(port, () => console.log(`Server is listening in port: ${port}`))

