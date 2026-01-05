import cors from 'cors'
import express from 'express'
import mongoose from 'mongoose'
import quizRouter from './Routes/QuizRoute.js'
import resultRoute from './Routes/GetResult.js'
import loginRouter from './Routes/LoginRouter.js'
import signupRouter from './Routes/SignupRouter.js'
import generateQuizRouter from './Routes/GenerateQuiz.js'
import userHistoryRouter from './Routes/UserHistory.js'
import userInfosRouter from './Routes/GetUserInfos.js'
import restartQuizRouter from './Routes/RestartQuiz.js'

const app = express()

app.use(cors(), express.json())

app.use('/quiz', quizRouter)
app.use('/get-result', resultRoute)
app.use('/log-in', loginRouter)
app.use('/sign-up', signupRouter)
app.use('/generate-quiz', generateQuizRouter)
app.use('/user-history', userHistoryRouter)
app.use('/get-user-infos', userInfosRouter)
app.use('/:id', restartQuizRouter)

const connect = await mongoose.connect('mongodb://localhost:27017/QuizGame')

app.listen(3005, () => console.log('server is working'))