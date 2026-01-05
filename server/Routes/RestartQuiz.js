import { Router } from "express"
import { restartQuiz } from "../Controllers/quiz.js"

const restartQuizRouter = Router()

restartQuizRouter.post('/', restartQuiz)

export default restartQuizRouter