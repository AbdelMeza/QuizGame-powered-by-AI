import { Router } from 'express'
import { createQuiz, getQuizzes } from '../Controllers/quiz.js'
import userRegister from '../Middleware/userRegister.js'

const quizRouter = Router()

quizRouter.get('/', getQuizzes)
quizRouter.post('/', userRegister, createQuiz)

export default quizRouter