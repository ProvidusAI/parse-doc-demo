import { Html, rootMetadata } from "../html";

export const metadata = rootMetadata;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Html lang="ar">{children}</Html>;
}
