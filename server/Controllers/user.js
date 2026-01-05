import { UserEntryModel } from "../Models/UserEntryModel.js"
import { UserModel } from "../Models/UserModel.js"
import { comparePass, hashPass } from "../Utils/hashPass.js"
import { createToken, readToken } from "../Utils/token.js"

export async function getUsers(req, res) {
    try {
        const users = await UserModel.find().select("-password")

        if (!users) return res.status(500).json("server error")

        res.status(200).json(users)
    } catch (error) {
        console.log(error)
    }
}

export async function signUpUser(req, res) {
    try {
        let { username, password, password2 } = req.body
        username = username.trim().toLowerCase()

        const userExist = await UserModel.findOne({ username })

        if (userExist) return res.status(400).json({ message: "User already exists" })

        if (!username || !password || !password2) return res.status(400).json({ message: "All fields are required" })

        if (password !== password2) return res.status(400).json({ message: "The passwords must match" })

        password = await hashPass(password)

        const user = await UserModel.create({ username: username, password: password })

        if (!user) return res.status(500).json({ error: "Server error" })

        const { _id } = user

        const createTok = createToken({ username: username })

        if (!createTok) return res.json(500).json('Authentification error please try again')


        res.status(201).json({ token: createTok })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: error })
    }
}

export async function logInUser(req, res) {
    try {
        const { username, password } = req.body

        if (!username || !password) return res.status(400).json({ message: 'Username and password are mandatory' })

        const user = await UserModel.findOne({ username: username })

        if (!user) return res.status(400).json({ message: 'Username or password are incorrect please try again' })
        const { _id } = user

        const { password: passwordInDb } = user
        const isPassCorrect = await comparePass(password, passwordInDb)

        if (!isPassCorrect) {
            return res.status(400).json({ message: 'Username or password are incorrect please try again' })
        }

        let createTok

        if (user.isAdmin) {
            createTok = createToken({ username: username, isAdmin: true })
        } else {
            createTok = createToken({ username: username })
        }

        if (!createTok) return res.status(500).json({ message: 'Authentification error please try again' })

        res.status(200).json({ token: createTok })
    } catch (error) {
        console.log(error)
    }
}

export async function getUserHistory(req, res) {
    try {
        const { username } = req.body

        if (!username) return res.status(400).json({ message: 'You must be authentificated to acces this ressources' })

        const userHistory = await UserEntryModel.find({ username: username })

        if (!userHistory) return res.status(404).json({ message: "You don't have any playing history" })


        const formattedHistory = userHistory.map(entry => ({
            relatedQuiz: entry.relatedQuiz,
            playingDate: formatDate(entry.playingDate),
            score: entry.score,
            questions: entry.questions.map(question => ({
                questionAsked: question.questionAsked,
                isCorrect: question.isCorrect,
            }))
        }))

        res.json(formattedHistory)
    } catch (error) {
        console.log(error)
    }
}

export async function getUserInformations(req, res) {
    try {
        const { token } = req.body

        if (!token) return res.json('No token found')

        const data = readToken(token)

        if (!data) return res.status(500).json('Server error')

        res.status(200).json({ userData: data })

    } catch (error) {
        console.log(error)
    }
}

function formatDate(date) {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");

    return `${year}/${month}/${day} - ${hours}:${minutes}`;
}
