import { Router } from "express";
import { getResult } from "../Controllers/quiz.js";

const resultRoute = Router()

resultRoute.post('/', getResult)

export default resultRoute