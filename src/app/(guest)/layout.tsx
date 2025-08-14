import "@/app/(protected)/index.css"
import "@/app/(protected)/App.css"

export default function Layout({
        children,
 }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html>
            <body>
                <main className={"h-screen w-screen overflow-hidden"}>
                    {children}
                </main>
            </body>
        </html>
        
    );
}