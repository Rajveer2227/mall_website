import s from "./template.module.css";

/**
 * Remounts on every navigation, so each new page arrives with a short, soft entrance:
 * the content fades up out of the page colour while a fine amber line sweeps across under the
 * navbar. Opacity and clip only (no movement), so text is sharp the moment it appears.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className={s.sweep} aria-hidden="true" />
      <div className={s.page}>{children}</div>
    </>
  );
}
