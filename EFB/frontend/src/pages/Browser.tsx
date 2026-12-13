import '../index.css'

export default function BrowserPage({ language }: { language: 'en' | 'es' | 'fr' | 'de' }) {
    const LABELS: Record<'en' | 'es' | 'fr' | 'de', { title: string; comingSoon: string }> = {
        en: { title: 'Browser', comingSoon: 'Browser - search engine coming soon.' },
        es: { title: 'Navegador', comingSoon: 'Navegador - buscador disponible próximamente.' },
        fr: { title: 'Navigateur', comingSoon: 'Navigateur - moteur de recherche disponible prochainement.' },
        de: { title: 'Browser', comingSoon: 'Browser - Suchmaschine bald verfügbar.' },
    }

    const t = LABELS[language]

    return (
        <div className="EFB-box EFB-animate">
            <h1 className="page-title">{t.title}</h1>
            <p style={{ textAlign: 'center', marginTop: 12 }}>{t.comingSoon}</p>
        </div>
    )
}
