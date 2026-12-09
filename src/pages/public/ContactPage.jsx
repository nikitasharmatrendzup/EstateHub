import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import Button from '../../components/common/Button'

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(10, 'Please enter a valid 10-digit phone number.')
    .max(16, 'Phone number is too long.'),
  subject: z.string().trim().min(2, 'Please select a subject.'),
  message: z
    .string()
    .trim()
    .min(12, 'Please share a brief message (at least 12 characters).'),
})

const SUBJECT_OPTIONS = [
  'Property Buying Inquiry',
  'List a Property',
  'Property Valuation Guidance',
  'Property Consultation',
  'General Inquiry',
]

const ContactPage = () => {
  const [searchParams] = useSearchParams()
  const [submitted, setSubmitted] = useState(false)

  const initialSubject =
    searchParams.get('subject') === 'list-property'
      ? 'List a Property'
      : 'Property Buying Inquiry'

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: initialSubject,
      message: '',
    },
  })

  const onSubmit = () => {
    setSubmitted(true)
    reset({
      name: '',
      email: '',
      phone: '',
      subject: initialSubject,
      message: '',
    })
  }

  return (
    <div className="bg-warm-white text-charcoal">
      {/* Contact Hero */}
      <section className="border-b border-beige bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-charcoal sm:text-5xl">
              Get in Touch With EstateHub
            </h1>
            <p className="mt-5 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              Whether you are searching for your next residence or planning to list a
              property, our team is here to assist with thoughtful, transparent
              guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Information */}
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-2xl border border-beige bg-white p-8 shadow-xs">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Office &amp; Direct Contact
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                Reach our advisory desk by phone, email, or visit our New Delhi
                office by appointment.
              </p>

              <ul className="mt-8 space-y-6 text-sm text-charcoal/85">
                <li className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-beige bg-warm-white text-muted-olive">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">Office Address</p>
                    <p className="mt-1 leading-relaxed text-charcoal/75">
                      Connaught Place, New Delhi, Delhi – 110001, India
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-beige bg-warm-white text-muted-olive">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">Phone</p>
                    <a
                      href="tel:+919876543210"
                      className="mt-1 inline-block text-charcoal/75 transition-colors hover:text-charcoal"
                    >
                      +91 98765 43210
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-beige bg-warm-white text-muted-olive">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">Email</p>
                    <a
                      href="mailto:hello@estatehub.com"
                      className="mt-1 inline-block text-charcoal/75 transition-colors hover:text-charcoal"
                    >
                      hello@estatehub.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-beige bg-warm-white text-muted-olive">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">Advisory Hours</p>
                    <p className="mt-1 text-charcoal/75">
                      Monday – Saturday, 9:00 AM – 6:00 PM IST
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-beige bg-beige/40 p-8">
              <h3 className="font-serif text-xl font-semibold text-charcoal">
                Prefer to Browse First?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
                Explore verified apartments, villas, penthouses, and independent
                houses currently featured on EstateHub.
              </p>
              <div className="mt-6">
                <Link to="/properties">
                  <Button variant="secondary" size="medium" className="cursor-pointer">
                    <span>Explore Properties</span>
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-beige bg-white p-8 shadow-sm sm:p-10">
              <h2 className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                Complete the form below with your inquiry details.
              </p>

              {submitted && (
                <div
                  role="status"
                  className="mt-6 border border-muted-olive/50 bg-warm-white p-5 text-sm text-charcoal"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-muted-olive"
                    />
                    <div>
                      <p className="font-semibold">
                        Message Validated 
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-charcoal/75">
                        Thank you for testing the EstateHub contact form. Please note
                        that this is a frontend UI demonstration and does not send
                        messages to a live backend server.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="mt-8 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Rohan Mehta"
                      {...register('name')}
                      className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="rohan@example.com"
                      {...register('email')}
                      className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      {...register('phone')}
                      className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                    >
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      {...register('subject')}
                      className="mt-1.5 w-full border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    >
                      {SUBJECT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-olive"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell us about the residence you are looking for or the property you wish to list..."
                    {...register('message')}
                    className="mt-1.5 w-full resize-none border border-beige bg-warm-white/40 px-3.5 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-700">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="large"
                  className="cursor-pointer"
                >
                  <Send size={16} />
                  <span>Send Message</span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
