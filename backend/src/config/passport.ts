import passport from 'passport'
import passportjwt, { type StrategyOptions } from 'passport-jwt'
import 'dotenv/config'
import User from '../models/user.js'
import type { PassportStatic } from 'passport'
import type { Request } from 'express'

let JwtStrategy = passportjwt.Strategy

function cookieExtractor(req:Request){
    if(req && req.cookies){
        return req.cookies['jwt'];
    }
    return null;
}


let opts:StrategyOptions = {
    jwtFromRequest: cookieExtractor,
    secretOrKey: process.env.SECRET_KEY || "",
}

const strategy = (passport:PassportStatic) =>{ 
    
    passport.use(new JwtStrategy(opts, async function (jwt_payload, done) {
        try {
            const user = await User.findById(jwt_payload.id)
            if (user) {
                return done(null, user);
            }
            return done(null, false);
        } catch (error) {
            return done(error, false);
        }
    }));
}

export default function initializePassport(){
    strategy(passport)
}