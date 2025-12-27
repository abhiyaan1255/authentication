import { Router} from "express";

import { loginController, signupController } from "./controller/auth-controller.js";
const router= Router()
router.route("/hello")
.get((req,res)=>{
    res.send("hello")
})

router.route("/signup").post(signupController)
router.route("/login").post(loginController)
export default router