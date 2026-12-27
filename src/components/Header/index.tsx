import Link from 'next/link';
import styles from './header.module.scss';

export default function Header(): JSX.Element {
  return (
    <header className={styles.containerheader}>
      <Link href="/">
        <a aria-label="SpaceTraveling, página inicial">
          <img src="/assets/Logo.svg" alt="logo" width={238} height={25} />
        </a>
      </Link>
    </header>
  );
}
