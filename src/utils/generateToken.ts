import jwt from 'jsonwebtoken'
import env from '../config/env'
export const generateToken = (user:{id:string,username:string, type:string})=>{
    try {
    const token  =   jwt.sign(user,env.secret_key|| 'jwtscret',{expiresIn:'24h'}) 
    return token
    } catch (error:any)
    {
        console.log(error.message)
    throw new Error('failed to sign token ')    
    }
}