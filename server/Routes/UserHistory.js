import { Router } from "express"
import { getUserHistory } from "../Controllers/user.js"

const userHistoryRouter = Router()

userHistoryRouter.post('/', getUserHistory)

export default userHistoryRouter