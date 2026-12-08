import type { Request, Response } from 'express';
import { Note } from '../types/note.type.js';
export declare function createNoteController(req: Request<{}, {}, Note>, res: Response): Promise<void>;
export declare function getNoteController(req: Request<{
    id: string;
}, {}, {}>, res: Response): Promise<void>;
