// Inner pages start below the fixed navbar; only the homepage runs its hero underneath it.
// A div, not <main>: most of these pages bring their own <main>.
export default function InnerPagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="main" className="pt-20 md:pt-24">
      {children}
    </div>
  );
}
