import css from "@/app/notes/filter/@sidebar/SidebarNotes.module.css";
import Link from "next/link";
const tags = ["Todo", "Work", "Personal", "Meeting", "Shopping"];
export default function Sidebar() {
  return (
    <ul className={css.menuList}>
      {/* список тегів */}
      <li className={css.menuItem}>
        <Link href={"/notes/filter/All"} className={css.menuLink}>
          All Notes
        </Link>
      </li>
      {tags.map((tag) => (
        <li className={css.menuItem} key={tag}>
          <Link className={css.menuLink} href={`/notes/filter/${tag}`}>
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
