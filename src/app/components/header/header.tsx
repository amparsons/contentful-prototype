import Link from "next/link";
import header from "./header.module.scss";
import type { HeaderProps } from '../../types';

export default function Header({logo, navigationEntries}: HeaderProps) {
  try {
  
    return (
      <header className={header.header} role="banner">
        <div className={header.header__wrap}>
          <Link href="/" className={header.header__logo}>
            <div className={header.header__logoType}>{logo}</div>
          </Link>

          <ul className={header.header__menu}>
            {navigationEntries.map((entry) => (
              <li key={entry.sys.id} className={header.header__item}>
                <Link href={entry.slug} className={header.header__link}>
                  {entry.title}
                </Link>
              </li>
            ))}

          </ul>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Error fetching data:', error);
    return <p>Failed to load data.</p>;
  }
}