import { create } from "zustand";

const dashboardInfos = create((set) => ({
    usersInfos: {
        usersCount: 0,
        usersList: null
    },

    quizzesInfos: {
        quizzesCount: 0,
        quizzesList: null
    },
    gamesInfos: {
        gamesCount: 0,
        gamesList: null
    },

    getUsers: async () => {
        try {
            const res = await fetch("http://127.0.0.1:3005/get-user-infos")

            const data = await res.json()

            if (!data) {
                res.status(500).json('Server error')
            }

            set((state) => ({
                usersInfos: {
                    ...state.usersInfos,
                    usersList: data,
                    usersCount: data.length
                }
            }))

        } catch (error) {
            console.log(error)
        }
    },

    getQuizzesInformations: async () => {
        try {
            const res = await fetch("http://127.0.0.1:3005/quiz")

            const data = await res.json()

            if (!data) {
                res.status(500).json('Server error')
            }

            set((state) => ({
                quizzesInfos: {
                    ...state.quizzesInfos,
                    quizzesList: data.questions,
                    quizzesCount: data.questions.length
                }
            }))

            set((state) => ({
                gamesInfos: {
                    ...state.gamesInfos,
                    gamesList: data.quizzesList,
                    gamesCount: data.quizzesList.length
                }
            }))
        } catch (error) {
            console.log(error)
        }
    },
}))

export default dashboardInfos