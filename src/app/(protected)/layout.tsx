import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/app/(protected)/index.css"
import "@/app/(protected)/globals.css"

import { AppLayout } from "@/components/layout/AppLayout";
import { Provider } from "@radix-ui/react-toast";

export default function RootLayout ({
    children
}:Readonly<{children:React.ReactNode}>){
    return (
        <html lang="en">
            <body>
                <Provider>
                    <AppLayout>
                        {children}
                    </AppLayout>
                </Provider>
            </body>
        </html>
    )
}