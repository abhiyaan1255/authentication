import z, { email } from "zod"

export const userShema=z.object({
    name:z.string({message:"please enter name"}).min(5,{message:"name must be greather than 5"})
    .max(30,{message:"Name must be not  greater than 30 character"}).trim(),
    email:z.string({message:"please enter email"}).email().min(8,{message:"email must be more than 8 not greater then 25"}).max(25),
    number:z.string({message:"please enter number"}).min(10,{message:"number length always equal 10"}).max(10,{message:"number length always equal 10"}),
    password:z.string({message:"please enter password"}).min(8,{message:"password length must be more than 8"}).max(20,{message:"password must be not greater than 20"})
})

export const numberSchema=z.object({
  number:z.string({message:"please enter number"}).min(10,{message:"number length always equal 10"}).max(10,{message:"number length always equal 10"}),
  password:z.string({message:"please enter password"}).min(8,{message:"password length must be more than 8"}).max(20,{message:"password must be not greater than 20"})
})