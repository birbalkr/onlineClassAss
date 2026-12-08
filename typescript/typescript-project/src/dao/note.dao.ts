import noteModel from "../models/notes.model.js"
import type NoteModel from "../models/notes.model.js"
import type { Note, NoteDocument } from "../types/note.type.js"

class NoteDao {
    
    private noteModel: typeof NoteModel

    async createNote(note: Note): Promise<NoteDocument> {
        const newNote = await this.noteModel.create(note)
        return newNote
    }

    constructor(noteModel: typeof NoteModel) {
        this.noteModel = noteModel
    }
}

const noteDao = new NoteDao(noteModel)