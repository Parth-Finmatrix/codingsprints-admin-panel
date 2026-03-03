export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="fixed bottom-0 z-40 h-10 w-full border-t-2 bg-background shadow-2xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-center text-sm text-muted-foreground">
        © {year} Finmatrix Technologies Private Limited. All rights reserved.
      </div>
    </footer>
  );
}
