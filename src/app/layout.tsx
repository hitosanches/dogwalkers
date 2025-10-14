import Footer from "../components/footer"
import "./globals.css"
import Header from "../components/header"

export default function RootLayout({
  children,
}: Readonly <{
    children: React.ReactNode
}>) {
  return (
    <html lang="en">
        <body>
            <div><Header /></div>

            {children}
            
            <div> <Footer/> </div>
        </body>
    </html>
  )
}
