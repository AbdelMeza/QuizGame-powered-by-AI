import mongoose from "mongoose"

const userEntrySchema = new mongoose.Schema({
    username: {
        type: String
    }, relatedQuiz: {
        type: String
    },
    questions: [
        {
            questionAsked: {
                type: String
            },
            questionId: {
                type: String
            },
            answer: {
                type: String,
                default: "No answer yet"
            },
            isCorrect: {
                type: Boolean,
                default: false
            }
        }
    ],
    score: {
        type: Number,
        default: 0
    },
    playingDate: {
        type: Date,
        default: () => { return new Date().toISOString() }
    }
})

export const UserEntryModel = mongoose.model('Userentries', userEntrySchema)