import css from "@/app/Home.module.css";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Page was not found",
  description: "Something went wrong and this page can not be found",
  openGraph: {
    title: "Not found page",
    description: "Page was not found",
    url: "https://08-zustand-liard-three.vercel.app/",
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

export default function NotFound() {
  return (
    <div>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>
        Sorry, the page you are looking for does not exist.
      </p>
    </div>
  );
}
