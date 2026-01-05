import { Router } from "express";
import { signUpUser } from "../Controllers/user.js";

const signupRouter = Router()

signupRouter.post('/', signUpUser)

export default signupRouter