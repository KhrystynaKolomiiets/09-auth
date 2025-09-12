"use client";
import css from "@/components/TagsMenu/TagsMenu.module.css";
import Link from "next/link";
import { useState } from "react";
const tags = ["Todo", "Work", "Personal", "Meeting", "Shopping"];
export default function TagsMenu() {
  const [openMenu, setOpenMenu] = useState(false);
  const toggle = () => {
    setOpenMenu(!openMenu);
  };
  return (
    <div className={css.menuContainer}>
      <button className={css.menuButton} onClick={toggle}>
        Notes ▾
      </button>
      {openMenu && (
        <ul className={css.menuList}>
          {/* список тегів */}
          <li className={css.menuItem}>
            <Link href={`/notes/filter/All`} className={css.menuLink}>
              All Notes
            </Link>
          </li>
          {tags.map((tag) => (
            <li className={css.menuItem} key={tag}>
              <Link
                href={`/notes/filter/${tag}`}
                className={css.menuLink}
                onClick={toggle}
              >
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
