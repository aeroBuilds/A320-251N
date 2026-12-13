import '../index.css'
import { datarefPoller } from '../dataref'
import { useEffect, useState } from 'react'

const DATAREFS = [
    { name: 'sim/cockpit2/controls/parking_brake_ratio', label: 'Parking brake' },
    { name: 'sim/cockpit/switches/catering_truck_connected', label: 'Catering' },
    { name: 'sim/cockpit/switches/air_start_unit', label: 'ASU' },
    { name: 'sim/cockpit/electrical/gpu_connected_ratio', label: 'GPU' },
    { name: 'sim/cockpit/switches/jetway_drive_ratio', label: 'Jetway' },
    { name: 'sim/flightmodel/position/groundspeed', label: 'Ground speed' },
]

export default function GroundHandlingPage({ language }: { language: 'en' | 'es' | 'fr' | 'de' }) {
    const LABELS: Record<'en' | 'es' | 'fr' | 'de', { title: string; comingSoon: string }> = {
        en: { title: 'Ground Handling', comingSoon: 'Ground handling page — services coming soon.' },
        es: { title: 'Manejo en Tierra', comingSoon: 'Página de manejo en tierra — servicios pronto disponibles.' },
        fr: { title: 'Handling au Sol', comingSoon: 'Page de handling au sol — services bientôt disponibles.' },
        de: { title: 'Bodenabfertigung', comingSoon: 'Seite für Bodenabfertigung — Dienstleistungen bald verfügbar.' },
    }

    const t = LABELS[language]

    const [values, setValues] = useState<Record<string, number | null>>(() =>
        Object.fromEntries(DATAREFS.map(({ name }) => [name, null]))
    )

    useEffect(() => {
        const subs = DATAREFS.map((d) =>
            datarefPoller.subscribe(d.name, (value) => {
                setValues((prev) => ({ ...prev, [d.name]: value }))
            })
        )
        DATAREFS.forEach((d) => datarefPoller.add(d.name, 2000))
        return () => {
            subs.forEach((unsub) => unsub())
            DATAREFS.forEach((d) => datarefPoller.remove(d.name))
        }
    }, [])

    return (
        <div className="EFB-box EFB-animate">
            <h1 className="page-title">{t.title}</h1>
            <p style={{ textAlign: 'center', marginTop: 12 }}>{t.comingSoon}</p>
            <div style={{ textAlign: 'center', marginTop: 24, gap: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                {DATAREFS.map((d) => (
                    <p key={d.name} style={{ margin: 0 }}>
                        {d.label}: {typeof values[d.name] === 'number' && Number.isFinite(values[d.name])
                            ? values[d.name]!.toFixed(0)
                            : '—'}
                    </p>
                ))}
            </div>
        </div>
    )
}
