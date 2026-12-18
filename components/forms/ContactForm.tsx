import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Loader2, CheckCircle2 } from 'lucide-react'
import { TurnstileField, LEAD_DOMAIN } from '@/components/forms/TurnstileField'

const WEBHOOK = 'https://auto.juxtarank.com/webhook/antek-network-lead'

type ContactFormData = {
    name: string;
    phone: string;
    email: string;
    trade: string;
    interest: string;
    message: string;
    website: string; // honeypot
    consent: boolean;
}

const TRADES = ['Electrician', 'Plumber', 'Roofer', 'Builder', 'Landscaper', 'Carpenter', 'Plasterer', 'Other']
const INTERESTS = [
    { value: 'new-site', label: 'A new website (or redesign)' },
    { value: 'seo', label: 'Better Google rankings (SEO)' },
    { value: 'ai-receptionist', label: 'AI Receptionist / Chatbot' },
    { value: 'all', label: 'The Full Works (Site, SEO, AI)' },
]

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')
    const [token, setToken] = useState('')
    const [resetKey, setResetKey] = useState(0)

    const { register, handleSubmit, formState: { errors } } = useForm<ContactFormData>()

    const onSubmit = async (data: ContactFormData) => {
        setIsSubmitting(true)
        setErrorMsg('')

        if (!token) {
            setErrorMsg('The security check has not finished. Wait a moment and try again.')
            setIsSubmitting(false)
            return
        }

        try {
            const interest = INTERESTS.find(i => i.value === data.interest)?.label ?? ''
            const q = new URLSearchParams(window.location.search)
            const response = await fetch(WEBHOOK, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: data.name,
                    phone: data.phone,
                    email: data.email,
                    need: interest,
                    message: [data.trade && `Trade: ${data.trade}`, data.message].filter(Boolean).join('\n'),
                    website: data.website ?? '',
                    consent: 'yes',
                    site: LEAD_DOMAIN,
                    source: 'webdesignfortradespeople',
                    site_type: 'webdesign',
                    package: 'none',
                    page_url: window.location.href,
                    utm_source: q.get('utm_source') ?? '',
                    utm_medium: q.get('utm_medium') ?? '',
                    utm_campaign: q.get('utm_campaign') ?? '',
                    cf_turnstile_response: token,
                }),
            })
            const json = await response.json().catch(() => ({}))
            if (response.status !== 200 || json.ok !== true) throw new Error('refused')

            setIsSuccess(true)
        } catch {
            setErrorMsg('That did not send. Please try again, or call 07723 488012.')
            setToken('')
            setResetKey(k => k + 1)
        } finally {
            setIsSubmitting(false)
        }
    }

    if (isSuccess) {
        return (
            <div className="bg-brand-cream border border-brand-slate/10 p-8 rounded-2xl text-center">
                <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-display font-bold text-brand-dark mb-2">Message Sent</h3>
                <p className="text-brand-slate">Thanks for getting in touch. We'll get back to you shortly.</p>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-brand-slate/10 p-6 md:p-8">
            <h3 className="text-2xl font-display font-bold text-brand-dark mb-2">Send us a message</h3>
            <p className="text-brand-slate text-sm mb-6">We'll give you a price range straight away. No sales pitch.</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-brand-dark mb-1">Name *</label>
                        <input
                            type="text"
                            className="w-full p-3 border-2 border-brand-slate/20 rounded-xl focus:border-brand-amber outline-none"
                            {...register('name', { required: 'Name is required' })}
                        />
                        {errors.name && <p role="alert" className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-brand-dark mb-1">Phone Number *</label>
                        <input
                            type="tel"
                            className="w-full p-3 border-2 border-brand-slate/20 rounded-xl focus:border-brand-amber outline-none"
                            {...register('phone', { required: 'Phone number is required' })}
                        />
                        {errors.phone && <p role="alert" className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-brand-dark mb-1">Email <span className="font-normal text-brand-slate/60">(optional)</span></label>
                    <input
                        type="email"
                        className="w-full p-3 border-2 border-brand-slate/20 rounded-xl focus:border-brand-amber outline-none"
                        {...register('email')}
                    />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-brand-dark mb-1">Your Trade</label>
                        <select
                            className="w-full p-3 border-2 border-brand-slate/20 rounded-xl focus:border-brand-amber outline-none bg-white text-brand-slate"
                            {...register('trade')}
                            defaultValue=""
                        >
                            <option value="" disabled>Select your trade</option>
                            {TRADES.map(trade => (
                                <option key={trade} value={trade.toLowerCase()}>{trade}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-brand-dark mb-1">Interested in</label>
                        <select
                            className="w-full p-3 border-2 border-brand-slate/20 rounded-xl focus:border-brand-amber outline-none bg-white text-brand-slate"
                            {...register('interest')}
                            defaultValue=""
                        >
                            <option value="" disabled>Select an option</option>
                            {INTERESTS.map(({ value, label }) => (
                                <option key={value} value={value}>{label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-brand-dark mb-1">How can we help? <span className="font-normal text-brand-slate/60">(optional)</span></label>
                    <textarea
                        rows={3}
                        className="w-full p-3 border-2 border-brand-slate/20 rounded-xl focus:border-brand-amber outline-none resize-none"
                        {...register('message')}
                    />
                </div>

                <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
                </div>

                {errorMsg && (
                    <div role="alert" className="bg-red-50 text-red-600 p-4 rounded-lg text-sm border border-red-200">
                        {errorMsg}
                    </div>
                )}

                <label className="flex items-start gap-3 text-sm text-brand-slate">
                    <input type="checkbox" className="mt-1 h-4 w-4" {...register('consent', { required: 'Please tick to agree' })} />
                    <span>I agree to be contacted about my enquiry. <a href="/privacy" className="underline">Privacy policy</a></span>
                </label>
                {errors.consent && <p role="alert" className="text-red-500 text-sm">{errors.consent.message}</p>}

                <TurnstileField onToken={setToken} resetKey={resetKey} />

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-12 text-lg bg-brand-amber hover:bg-brand-amber-hover text-brand-dark font-bold"
                >
                    {isSubmitting ? (
                        <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending...</>
                    ) : (
                        'Get In Touch'
                    )}
                </Button>
            </form>
        </div>
    )
}
