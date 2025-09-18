import { cookies } from "next/headers";
import { nextServer } from "./api";
import { User } from "@/types/user";
import { Note } from "@/types/note";
export const checkServerSession = async () => {
  const cookieStore = await cookies();
  const res = await nextServer.get("/auth/session", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return res;
};


interface FetchedNotes {
  notes: Note[];
  totalPages: number;
  perPage: number;
  page: number;
}
export const fetchNotesServer = async (
  page: number,
  search: string,
  tag?: string | undefined
): Promise<FetchedNotes> => {
  const cookieStore = await cookies();
  const response = await nextServer.get<FetchedNotes>("/notes", {
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
      Cookie: cookieStore.toString(),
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
export const getMeServer = async (): Promise<User> => {
  const cookieStore = await cookies();
  const { data } = await nextServer.get<User>("/users/me", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return data;
};
export const fetchNoteByIdServer = async (id: string): Promise<Note> => {
  const cookieStore = await cookies();
  const response = await nextServer.get<Note>(`/notes/${id}`, {
    headers: {
      Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
      Cookie: cookieStore.toString(),
    },
  });
  return response.data;
};
