import { Router } from "express"
import { getUserInformations, getUsers } from "../Controllers/user.js"

const userInfosRouter = Router()

userInfosRouter.get('/', getUsers)
userInfosRouter.post('/', getUserInformations)

export default userInfosRouter