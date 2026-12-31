// A template remounts on every navigation, so each page fades in. Opacity only: a transform would break the home page's fixed film.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
