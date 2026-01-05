import { create } from "zustand"

const authentificationVerif = create((set, get) => ({
    isVerified: false,
    errorMessage: "",
    setUsername: "",
    isAdmin: false,

    getUsername: async () => {
        const userToken = localStorage.getItem('userToken')
        const body = {
            token: userToken
        }

        const res = await fetch("http://127.0.0.1:3005/get-user-infos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        })

        const data = await res.json()

        if (!data) {
            res.status(500).json('Server error')
        }

        set({ setUsername: data.userData.username, isAdmin: data.userData.isAdmin ? true : false })
    },

    setError: (error) => {
        set({ errorMessage: error })
    },

    singUp: async (informations) => {
        try {
            const { username, password, password2 } = informations
            const body = {
                username: username,
                password: password,
                password2: password2
            }

            const res = await fetch("http://127.0.0.1:3005/sign-up", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            })

            const data = await res.json()

            if (res.status !== 201) {
                get().setError(data.message)
                return
            }

            localStorage.setItem("userToken", data.token)
            set({ isVerified: true, setUser: username })
        } catch (error) {
            console.log(error)
        }
    },

    logIn: async (informations) => {
        try {
            const { username, password } = informations
            const body = {
                username: username,
                password: password
            }

            const res = await fetch("http://127.0.0.1:3005/log-in", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body)
            })

            const data = await res.json()

            if (res.status !== 200) {
                get().setError(data.message)
                return
            }

            localStorage.setItem("userToken", data.token)
            set({ isVerified: true, setUser: username })
        } catch (error) {
            console.log(error)
        }
    }
}))

export default authentificationVerif