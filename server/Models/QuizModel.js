import mongoose from "mongoose"

export const quizSchema = new mongoose.Schema({
    question: {
        type: String,
    },
    options: {
        type: [String],
    },
    correctAnswerIndex: {
        type: String,
    },
    relatedId: {
        type: String
    }
});

export const QuizModel = mongoose.model("quizzes", quizSchema)