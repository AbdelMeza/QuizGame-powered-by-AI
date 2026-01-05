import { Router } from "express"
import { logInUser } from "../Controllers/user.js"

const loginRouter = Router()

loginRouter.post('/', logInUser)

export default loginRouter