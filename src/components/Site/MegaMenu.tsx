import {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import styles from './menu.module.css';

/**
 * A navbar item that is a link (click goes to `to`) and opens a panel on hover or keyboard focus.
 * The panel sits under its own item, with a few featured links on the left and grouped columns on the
 * right. Used by the Docs and Apps items. In the mobile sidebar it is a plain link.
 */
export type MenuLink = {label: string; to: string; about?: string; out?: boolean; tag?: string};
export type MenuGroup = {name: string; links: MenuLink[]; to?: string};

type Props = {
  label: string;
  to: string;
  mobile?: boolean;
  featured: MenuLink[];
  groups: MenuGroup[];
  all: MenuLink;
  width?: number;
  /** A segment shown apart, across the bottom of the panel (Docs: Security). */
  special?: MenuGroup;
};

const PanelLink = ({link}: {link: MenuLink}): ReactNode => (link.out
  ? <a href={link.to} className={styles.out}>{link.label}</a>
  : <Link to={link.to}>{link.label}{link.tag && <span className={styles.tag}>{link.tag}</span>}</Link>);

export default function MegaMenu({label, to, mobile, featured, groups, all, width = 860, special}: Props): ReactNode {
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState(16);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const root = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (mobile) {
    return <li className="menu__list-item"><Link className="menu__link" to={to}>{label}</Link></li>;
  }

  const place = () => {
    const r = root.current?.getBoundingClientRect();
    if (!r) return;
    const w = Math.min(width, window.innerWidth - 32);
    setLeft(Math.max(16, Math.min(r.left - 20, window.innerWidth - w - 16)));
  };
  const show = () => { clearTimeout(timer.current); place(); setOpen(true); };
  const hide = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(false), 220); };

  return (
    <div className={styles.wrap} ref={root} onMouseEnter={show} onMouseLeave={hide}
      onFocus={show} onBlur={(e) => { if (!root.current?.contains(e.relatedTarget as Node)) setOpen(false); }}>
      <Link className={`navbar__item navbar__link ${styles.trigger} ${open ? styles.triggerOpen : ''}`} to={to} aria-haspopup="true" aria-expanded={open}>
        {label}
        <svg className={styles.caret} viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" /></svg>
      </Link>
      {open && (
        <div className={styles.panel} style={{left, width: `min(${width}px, calc(100vw - 32px))`}}>
          <div className={styles.featured}>
            {featured.map((f) => (
              <Link key={f.to} to={f.to}>
                <b>{f.label}{f.tag && <span className={styles.tag}>{f.tag}</span>}</b>
                {f.about && <span>{f.about}</span>}
              </Link>
            ))}
          </div>
          <div className={styles.groups}>
            <div className={styles.cols}>
              {groups.map((g) => (
                <div key={g.name} className={styles.group}>
                  <b>{g.name}</b>
                  {g.links.map((l) => <PanelLink key={l.to} link={l} />)}
                </div>
              ))}
            </div>
            {special && (
              <div className={styles.special}>
                {(() => {
                  const head = <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z" /><path d="M9 12l2 2 4-4" /></svg>{special.name}{special.to && ' →'}</>;
                  return special.to ? <Link className={styles.specialHead} to={special.to}>{head}</Link> : <b className={styles.specialHead}>{head}</b>;
                })()}
                <div>{special.links.map((l) => <PanelLink key={l.to} link={l} />)}</div>
              </div>
            )}
            <Link className={styles.all} to={all.to}>{all.label} →</Link>
          </div>
        </div>
      )}
    </div>
  );
}
