import { QuizModel, quizSchema } from "../Models/QuizModel.js"
import { UserEntryModel } from "../Models/UserEntryModel.js"
import { CohereClient } from "cohere-ai"

const cohere = new CohereClient({ token: "vAgG61Na9tXrP0DzqFBoXrx9qKe5BfqWA1AhHxRc" })

export async function generateQuiz(req, res) {
    const { prompt } = req.body;

    try {
        const response = await cohere.chat({
            model: "command-a-03-2025",
            message: prompt
        });

        const text = response.text || response.output?.[0]?.content;

        if (!text) {
            return res.status(500).json({ error: "Empty response from Cohere", raw: response });
        }

        const quiz = JSON.parse(text);

        res.status(200).json(quiz);

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
}

export async function getQuizzes(req, res) {
    try {
        let quizzes = await QuizModel.find()

        if (!quizzes || quizzes.length === 0) {
            return res.status(404).json({ error: "No quizzes found" })
        }

        const relatedQuizzes = []

        quizzes.forEach((quiz) => {
            const relatedId = quiz.relatedId
            const question = quiz.question

            let existingGroup = relatedQuizzes.find(g => g.groupId === relatedId)

            if (existingGroup) {
                existingGroup.questions.push(question)
            } else {
                relatedQuizzes.push({
                    groupId: relatedId,
                    questions: [question]
                })
            }
        })

        res.status(200).json({ quizzesList: relatedQuizzes, questions: quizzes })
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Server error" })
    }
}


export async function createQuiz(req, res) {
    const { username, category, questionNumber } = req.body

    const SchemaExample = {
        "question": "string",
        "options": ["string", "string", "string"],
        "correctAnswerIndex": 1   // un nombre : index de la bonne réponse
    }

    try {
        const prompt = `
            You generate quizzes.

            Return EXACTLY ${questionNumber} JSON object(s) about the topic "${category}".
            NEVER add ANY text before or after the JSON. NO comments. NO explanations.
            NO markdown. NO backticks. ONLY pure JSON.

            Use STRICTLY this structure for each object:
            ${JSON.stringify(SchemaExample)}

            Rules:
            - "question" must be a short question.
            - "options" must contain EXACTLY 3 options.
            - "correctAnswer" MUST be the NUMBER index (0, 1 or 2) of the correct option.
            - Do NOT return the text of the correct answer, ONLY its index.
            - Output must be:
            - A single JSON object if ${questionNumber} = 1
            - An array of JSON objects if ${questionNumber} > 1

            Output format examples (DO NOT COPY LITERALLY):
            Single question:
            {"question": "...", "options": ["...","...","..."], "correctAnswerIndex": 1}

            Multiple questions:
            [
            {"question": "...", "options": ["...","...","..."], "correctAnswerIndex": 0},
            {"question": "...", "options": ["...","...","..."], "correctAnswerIndex": 2}
            ]

            ONLY output valid JSON. NO extra text allowed.
            If you output anything outside valid JSON, my system will reject your response
            and I will send the request again until you follow the rules.

            So output ONLY valid JSON with no extra text.`;


        const response = await fetch("http://localhost:3005/generate-quiz", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt })
        })

        const data = await response.json()
        let questionsList = []
        const id = generateId()

        const newData = data.map((question) => ({
            ...question,
            relatedId: id
        }))

        const quiz = await QuizModel.create(newData)

        quiz.map((question) => {
            questionsList.push({
                questionAsked: question.question,
                questionId: question._id,
                isCorrect: false
            })
        })

        await UserEntryModel.create({ username: username, questions: questionsList, relatedQuiz: id })

        res.status(200).json(quiz)
    } catch (error) {
        console.log(error)
    }
}


export async function getResult(req, res) {
    const { username, quiz, answers } = req.body
    let score = 0
    let finalResult = 0

    try {
        for (let i = 0; i < quiz.length; i++) {
            const question = quiz[i]

            const quizInDb = await QuizModel.findById(question._id).select("correctAnswerIndex")

            if (!quizInDb) {
                continue
            }

            const correctIndex = parseInt(quizInDb.correctAnswerIndex)

            if (correctIndex === answers[i]) {
                score++
                await UserEntryModel.findOneAndUpdate({ username: username, "questions.questionId": question._id }, { $set: { "questions.$.isCorrect": true, score: score } }, { new: true })
            }
        }

        finalResult = (score / quiz.length) * 100
        res.status(200).json({ score, finalResult })
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "Server error" })
    }
}

export async function restartQuiz(req, res) {
    try {
        const { id } = req.body

        const questions = await QuizModel.find({ relatedId: id })

        if (!questions) {
            res.status(400).json("Server error")
        }

        res.status(200).json(questions)
    } catch (error) {
        console.log(error)
    }
}

function generateId(length = 10) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
    let id = ""
    for (let i = 0; i < length; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return id
}