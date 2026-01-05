import { create } from "zustand";

const userHistory = create((set) => ({
    history: [],

    getHistory: async (username) => {
        const res = await fetch('http://127.0.0.1:3005/user-history', {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username })
        })

        const data = await res.json()
        set({ history: data })
    }
}))

export default userHistory