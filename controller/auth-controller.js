import { numberSchema, userShema } from "../validator/auth-validator.js";
import { comparePassword, findUserByNumber, findUserByNumberLogin, genrateRefreshToken, genrateToken, hashPassword, saveUser, saveUserSession } from "../services/auth-service.js";
export const signupController=async(req,res)=>{
  try {
    const {data,error}=userShema.safeParse(req.body)
    
if(error){
    const errors=JSON.parse(error.message)
    const errorMessage=errors.map((e)=>e.message) 
   return res.status(400).json({
        success:false,
        message:"enter every detail",
        errors:errorMessage
    })
  }
const {number,name,email,password}=data
const findUser= await findUserByNumber({number,email})
// console.log(findUser);

if (findUser){
  return  res.status(409).json({
        message:"user already exist",
        success:false
    })
}
const hashedPassword=await hashPassword(data.password)
const saveData={name:data.name,email:data.email,number:data.number,password:hashedPassword}
const user = await saveUser({data:saveData})
if(!user){
  return  res.status(403).json({
        message:"user not saved",
        success:false
    })
}

const refreshToken=genrateRefreshToken(data)


const session = await saveUserSession({userId:user,ip:req.clientIp,deviceInfo:req.headers["user-agent"],refreshToken})
if(!session.success){
   return res.status(500).json({
        message:"session save server error",
        success:false
    })
}
res.cookie("refreshToken",refreshToken,{
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000, 
    })
const accessToken=genrateToken(data)
  res.status(200).json({
    success:true,
    data:{name:data.name,
        email:data.email,
        number:data.number
    },
    accessToken
  })
  } catch (error) {
    console.log("internal servre error",error);
    res.status(500).json({
        message:"internal server error 500",
        success:false
    })
    
  }
}


export const loginController=async(req,res)=>{ 
const {data,error}=numberSchema.safeParse(req.body)
//   console.log(data,error);
  if(error){
    const errors=JSON.parse(error.message)
    const errorMessage=errors.map((e)=>e.message) 
   return res.status(400).json({
        success:false,
        message:"number length always equal 10",
        errors:errorMessage
    })
  }
const {number,password}=data
// console.log("data",data);

const user= await findUserByNumberLogin(number)
// console.log('user',user.length==0);
if(!user||user.length==0){
  return res.status(404).json({
        message:"user not exist",
        success:false
    })
}

const campared = await comparePassword({hashedPassword:user.password,password:password})
if(!campared){
  return  res.status(401).json({
        message:"wrong password",
        success:false
    })
}
const refreshToken=genrateRefreshToken(user)
const session = await saveUserSession({userId:user.id,ip:req.clientIp,deviceInfo:req.headers["user-agent"],refreshToken})
if(!session.success){
   return res.status(500).json({
        message:"session save server error",
        success:false
    })
}
const accessToken=genrateToken(user)
res.cookie("refreshToken",refreshToken,{
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 30 * 24 * 60 * 60 * 1000, 
    })
return  res.status(200).json({
    message:"login succesfully",
    success:true,
    accessToken
  })
}