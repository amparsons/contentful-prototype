import Link from "next/link";
import footer from "./footer.module.scss";
import type { FooterProps } from '../../types';

export default function Footer({logo, navigationEntries}: FooterProps) {
  try {
  
    return (
        <footer className={footer.footer}>
            <div className="u-wrapper">
                <div className={footer.footer__wrap}>
                    <Link href="/" className={footer.footer__logo}>
                        <div className={footer.footer__logoType}>{logo}</div>
                    </Link>

                    <ul className={footer.footer__menu}>
                        {navigationEntries.map((entry) => (
                        <li key={entry.sys.id} className={footer.footer__item}>
                            <Link href={`/${entry.slug}`} className={footer.footer__link}>
                            {entry.title}
                            </Link>
                        </li>
                        ))}
                    </ul>
                </div>
            </div>
        </footer>
    );
  } catch (error) {
    console.error('Error fetching data:', error);
    return <p>Failed to load data.</p>;
  }
}