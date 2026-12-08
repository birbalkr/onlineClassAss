import { Router } from 'express'
import { createNoteController, getNoteController } from '../controller/notes.controller.js'
import { asyncHandler } from '../utils/error.utils.js'


const router = Router()


router.post("/", asyncHandler(createNoteController))
router.post("/:id", asyncHandler<{ id: string }>(getNoteController))


export default router