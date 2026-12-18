import { useEffect, useRef } from 'react'

// Public Turnstile site key for the live domain; Cloudflare's always-pass test key everywhere else.
const LIVE_KEY = '0x4AAAAAAG2haXa16rRAl6fN'
const TEST_KEY = '1x00000000000000000000AA'
export const LEAD_DOMAIN = 'webdesignfortradespeople.co.uk'

interface TurnstileApi {
    render: (el: HTMLElement, opts: Record<string, unknown>) => string
    reset: (id?: string) => void
    remove: (id?: string) => void
}
type TsWindow = Window & { turnstile?: TurnstileApi; __tsReady?: () => void }

/** Renders a Cloudflare Turnstile widget and reports its token (empty string when it expires). */
export function TurnstileField({ onToken, resetKey = 0 }: { onToken: (t: string) => void; resetKey?: number }) {
    const ref = useRef<HTMLDivElement>(null)
    const id = useRef<string | null>(null)

    useEffect(() => {
        const w = window as TsWindow
        const host = window.location.hostname
        const live = host === LEAD_DOMAIN || host === `www.${LEAD_DOMAIN}`
        const render = () => {
            if (!ref.current || id.current || !w.turnstile) return
            id.current = w.turnstile.render(ref.current, {
                sitekey: live ? LIVE_KEY : TEST_KEY,
                callback: onToken,
                'expired-callback': () => onToken(''),
            })
        }
        if (w.turnstile) render()
        else {
            w.__tsReady = render
            if (!document.getElementById('cf-turnstile-api')) {
                const s = document.createElement('script')
                s.id = 'cf-turnstile-api'
                s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__tsReady'
                s.async = true
                document.head.appendChild(s)
            }
        }
        return () => {
            if (id.current && w.turnstile) w.turnstile.remove(id.current)
            id.current = null
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        const w = window as TsWindow
        if (resetKey && id.current && w.turnstile) w.turnstile.reset(id.current)
    }, [resetKey])

    return <div ref={ref} />
}
