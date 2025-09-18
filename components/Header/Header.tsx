import css from "@/components/Header/Header.module.css";
import Link from "next/link";
import AuthNavigation from "../AuthNavigation/AuthNavigation";

export default function Header() {
  return (
    <header className={css.header}>
      <Link href="/" aria-label="Home" className={css.navigationLink}>
        NoteHub
      </Link>
      <nav aria-label="Main Navigation">
        <ul className={css.navigation}>
          <li className={css.navigationItem}>
            <Link className={css.navigationLink} href="/">
              Home
            </Link>
          </li>
          {/* <li>
            <TagsMenu />
          </li> */}
          <li className={css.navigationItem}>
            <AuthNavigation />
          </li>
        </ul>
      </nav>
    </header>
  );
}
