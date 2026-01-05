import { create } from "zustand"

const quizManagement = create((set, get) => ({
    quiz: [],
    score: 0,
    finalResult: 0,

    createQuiz: async (username, category, questionNumber) => {
        const body = { username, category, questionNumber }

        try {
            const res = await fetch("http://127.0.0.1:3005/quiz", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            })

            let data = await res.json()

            if (data.questions) {
                data = data.questions.map(({ correctAnswer, ...rest }) => rest)
            } else {
                delete data.correctAnswer
            }

            set({ quiz: data })
        } catch (error) {
            console.log(error)
        }
    },

    getResult: async (username, answers) => {
        const body = { username, quiz: get().quiz, answers }

        try {
            const res = await fetch("http://127.0.0.1:3005/get-result", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            })

            const data = await res.json()

            set({ score: data.score, finalResult: data.finalResult })
        } catch (error) {
            console.log(error)
        }
    },

    restartQuiz: async (getId) => {
        const body = { id: getId }

        try {
            const res = await fetch("http://127.0.0.1:3005/:id", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            })

            const data = await res.json()
            set({ quiz: data })
        } catch (error) {
            console.log(error)
        }
    }
}))

export default quizManagement
