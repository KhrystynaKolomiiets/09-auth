import { Metadata } from "next";

import NoteForm from "@/components/NoteForm/NoteForm";
import css from "@/app/(private routes)/notes/action/create/CreateNote.module.css";

export const metadata: Metadata = {
  title: "Create your note",
  description: "Fill in the form and you will create your own note",
  openGraph: {
    title: "Note Form",
    description: "Note creation form",
    url: "https://08-zustand-liard-three.vercel.app/notes/action/create",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "note",
      },
    ],
    type: "website",
  },
};

export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
