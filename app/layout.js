import './globals.css'

export const metadata = {
  title: 'Senior Assist RO - Home Help Matching',
  description: 'Practical matching platform for senior home assistance in Romania.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  )
}