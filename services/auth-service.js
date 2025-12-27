import { eq, or } from "drizzle-orm";
import { db } from "../drizzle/db.js";
import { session, users } from "../drizzle/schema.js";
import bcrypt from "bcrypt"; 
import jwt  from "jsonwebtoken";
import { email, success } from "zod";
export const findUserByNumber = async ({number,email}) => {
  const user = await db
    .select()
    .from(users)
    .where(
        or(
            eq(users.email,email),
        eq(users.number, number)
        )
    )
    .limit(1); // ensure only one result like findUnique
  return user[0] || null; // return first user or null
};

export const saveUser=async({data})=>{
    try {
         const [user] = await db.insert(users).values({
        name:data.name,
        password:data.password,
        email:data.email,
        number:data.number
         }
 )
  return user.insertId
    } catch (error) {
        console.log("user not save",error); 
        return null  
    }

}


export const genrateToken=(data)=>{
    try {
        return jwt.sign(data,process.env.JWT_ACCESS_SECRET,{
            expiresIn:process.env.ACCESS_TOKEN_EXPIRE
        }
        )
    } catch (error) {
        console.log("jwt error",error);
    }
}

export const genrateRefreshToken=(data)=>{
    try {
        return jwt.sign(data,process.env.JWT_REFRESH_SECRET,{expiresIn:process.env.REFRESH_TOKEN_EXPIRE})
    } catch (error) {
        console.log("refresh error",error);
    }
}


export const saveUserSession=async(data)=>{  
    const expiredAt=new Date();
expiredAt.setMonth(expiredAt.getMonth() + 1);
try {
    await db.transaction(async(tx)=>{
    await tx.delete(session).where(eq(session.userId, data.userId));
    const save= await tx.insert(session).values({
        userId:data.userId,
        ipAdress:data.ip,
        devicInfo:data.deviceInfo,
        resfreshToken:data.refreshToken,
        expiredAt:expiredAt
    })
    })
    return {success:true}
} catch (error) {
    console.log("session save error",error);
    return {success:false}
}
}
export const hashPassword=async(password)=>{
     const saltRounds = 10;
const hashpassword=await bcrypt.hash(password,saltRounds)
return hashpassword
}


export const comparePassword = async ({password, hashedPassword}) => {
  return await bcrypt.compare(password, hashedPassword);
};

export const findUserByNumberLogin=async(number)=>{
    try {
      const data= await db.select().from(users).where({
        number
    })
    return data[0] || []
    } catch (error) {
        console.log("user not exist",error);
        return {success:false}
    }
}