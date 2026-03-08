import './globals.css'

export const metadata = {
  title: 'Rigid Transportation',
  description: 'Flatbed transportation across the United States'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}