import { Note, Tag } from "@/types/notes";
import axios from "axios";

axios.defaults.baseURL = "https://notehub-public.goit.study/api";

interface FetchedNotes {
  notes: Note[];
  totalPages: number;
  perPage: number;
  page: number;
}
export const fetchNotes = async (
  page: number,
  search: string,
  tag?: string | undefined
): Promise<FetchedNotes> => {
  const response = await axios.get<FetchedNotes>("/notes", {
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
    },
    params: {
      page,
      search,
      perPage: 12,
      tag,
    },
  });
  return response.data;
};

interface NewNote {
  title: string;
  content: string;
  tag: Tag;
}
export const createNote = async (newNote: NewNote): Promise<Note> => {
  const response = await axios.post<Note>("/notes", newNote, {
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
    },
  });
  return response.data;
};
export const deleteNote = async (id: string): Promise<Note> => {
  const response = await axios.delete<Note>(`/notes/${id}`, {
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
    },
  });
  return response.data;
};

export const fetchNoteById = async (id: string): Promise<Note> => {
  const response = await axios.get<Note>(`/notes/${id}`, {
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
    },
  });
  return response.data;
};
