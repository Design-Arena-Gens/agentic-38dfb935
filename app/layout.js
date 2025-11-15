export const metadata = {
  title: 'Allevamento Golden Retriever | Cuccioli di Qualità',
  description: 'Allevamento professionale di Golden Retriever. Cuccioli sani, socializzati e con pedigree. Passione e dedizione per questa meravigliosa razza.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body style={{ margin: 0, fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
