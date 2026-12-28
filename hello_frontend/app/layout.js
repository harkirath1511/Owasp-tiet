import "./globals.css";

export const metadata = {
  title: "Hello",
  description: "A basic Next.js app that says hello.",
};

// PUBLIC_INTERFACE
export default function RootLayout({ children }) {
  /** Root layout that wraps every page in the shared HTML document. */
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
