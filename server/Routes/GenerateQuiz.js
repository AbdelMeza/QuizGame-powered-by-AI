import { Router } from "express"
import { generateQuiz } from "../Controllers/quiz.js"

const generateQuizRouter = Router()

generateQuizRouter.post('/', generateQuiz)

export default generateQuizRouter