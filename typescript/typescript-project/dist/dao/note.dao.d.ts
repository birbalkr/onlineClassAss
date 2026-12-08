import type NoteModel from "../models/notes.model.js";
import type { Note, NoteDocument } from "../types/note.type.js";
declare class NoteDao {
    private noteModel;
    createNote(note: Note): Promise<NoteDocument>;
    getNoteById(id: string): Promise<NoteDocument | null>;
    listNote(): Promise<NoteDocument[]>;
    constructor(noteModel: typeof NoteModel);
}
declare const NoteDaoInstance: NoteDao;
export default NoteDaoInstance;
