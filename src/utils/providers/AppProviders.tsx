import { auth } from "../auth/auth";
import { ReactQueryProvider } from "./ReactQueryProvider";
import SessionProviders from "./SessionProvider";
import { ThemeProviders } from "./ThemeProvider";
import ToastProvider from "./ToastProvider";
import { NuqsAdapter } from "nuqs/adapters/next/app";

export async function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <NuqsAdapter>
      <SessionProviders session={session}>
        <ThemeProviders>
          <ReactQueryProvider>
            {children}
            <ToastProvider />
          </ReactQueryProvider>
        </ThemeProviders>
      </SessionProviders>
    </NuqsAdapter>
  );
}
