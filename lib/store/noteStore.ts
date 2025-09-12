import { Tag } from "@/types/notes";
import { InitialValues } from "@/components/NoteForm/NoteForm";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type DraftStore = {
  draft: InitialValues;
  setDraft: (newDraft: InitialValues) => void;
  clearDraft: () => void;
};
const initialDraft: InitialValues = {
  title: "",
  content: "",
  tag: "Todo",
};
export const useDraftStore = create<DraftStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (newDraft) => set({ draft: newDraft }),
      clearDraft: () => set({ draft: initialDraft }),
    }),
    {
      name: "note-draft",
      partialize: (state) => {
        return { draft: state.draft };
      },
    }
  )
);
