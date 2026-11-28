import { Phone, Mail, MapPin } from 'lucide-react'
import { ContactForm } from '@/components/forms/ContactForm'
import { SchemaMarkup, BreadcrumbSchema } from '@/components/seo/SchemaMarkup'
import { BUSINESS_DETAILS } from '@/lib/constants'

const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Web Design for Tradespeople",
    "url": "https://www.webdesignfortradespeople.co.uk/contact",
    "mainEntity": {
        "@type": "ProfessionalService",
        "name": BUSINESS_DETAILS.name,
        "telephone": BUSINESS_DETAILS.phoneLink,
        "email": BUSINESS_DETAILS.email,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "4 Highlands Road",
            "addressLocality": "Andover",
            "addressRegion": "Hampshire",
            "postalCode": "SP10 2PX",
            "addressCountry": "GB"
        }
    }
}

export function Page() {
    return (
        <>
            <SchemaMarkup schema={contactSchema} />
            <BreadcrumbSchema items={[
                { name: 'Home', item: 'https://www.webdesignfortradespeople.co.uk' },
                { name: 'Contact', item: 'https://www.webdesignfortradespeople.co.uk/contact' }
            ]} />
            <section className="bg-brand-dark pt-32 pb-32 lg:pt-48 lg:pb-48 text-center text-white relative overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: "url('/images/hero-contact-bg.webp')" }}
                />
                <div className="absolute inset-0 bg-brand-dark/80 z-0" />

                <div className="container mx-auto px-4 relative z-10 max-w-4xl flex flex-col items-center">
                    <h1 className="text-4xl md:text-5xl lg:text-7xl text-white font-display font-bold mb-6 leading-[1.2]">
                        Let's have a chat.<br />
                        <span className="text-brand-amber">No sales pitch, promise.</span>
                    </h1>
                </div>
            </section>

            <section className="py-24 bg-brand-cream border-b border-brand-slate/10 -mt-20">
                <div className="container mx-auto px-4 max-w-3xl">

                    <div className="grid md:grid-cols-2 gap-6 mb-16 relative z-20">
                        <a href="tel:+447723488012" className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-t-brand-amber text-center group hover:-translate-y-2 transition-transform">
                            <div className="h-16 w-16 bg-brand-amber/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <Phone className="h-8 w-8 text-brand-amber" />
                            </div>
                            <h3 className="font-display font-bold text-2xl text-brand-dark mb-2">Call us</h3>
                            <p className="text-xl font-bold text-brand-amber mb-4">+44 7723 488012</p>
                            <p className="text-sm text-brand-slate/80">Best for: a quick chat to see if we're a good fit.</p>
                        </a>

                        <a href="mailto:hello@webdesignfortradespeople.co.uk" className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-t-brand-ai text-center group hover:-translate-y-2 transition-transform">
                            <div className="h-16 w-16 bg-brand-ai/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <Mail className="h-8 w-8 text-brand-ai" />
                            </div>
                            <h3 className="font-display font-bold text-2xl text-brand-dark mb-2">Email</h3>
                            <p className="text-xl font-bold text-brand-ai mb-4">hello@wdft.uk</p>
                            <p className="text-sm text-brand-slate/80">Best for: out of hours or detailed enquiries.</p>
                        </a>
                    </div>

                    <ContactForm />

                    <div className="mt-16 text-center">
                        <div className="inline-flex items-center gap-2 text-brand-slate/80 text-sm bg-brand-cream py-3 px-6 rounded-lg border border-brand-slate/10 shadow-sm">
                            <MapPin className="h-5 w-5 text-brand-slate/50" />
                            Based in Hampshire. Building for trades across the UK.
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
