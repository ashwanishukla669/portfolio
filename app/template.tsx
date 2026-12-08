// A template (unlike a layout) is re-created on every page change,
// so each page fades in softly when you open it.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
