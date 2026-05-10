import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { raleway } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
    title: "Santiago Aranda | Developer",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${raleway.className} text-white antialiased`}>
                <Toaster
                    toastOptions={{
                        position: "top-center",
                        style: {
                            fontWeight: "600",
                            padding: "15px 25px",
                            color: "white",
                            backgroundColor: "var(--color-zinc-900)",
                            border: "1px solid var(--color-zinc-700)",
                        },
                    }}
                />
                {children}
            </body>
        </html>
    );
}
