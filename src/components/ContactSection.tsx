import React from 'react';
import { motion } from 'framer-motion';
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  NavigationIcon,
  PhoneIcon
} from 'lucide-react';
import { Section } from './ui/Section';
import { mapsEmbedUrl, mapsSearchUrl, siteInfo } from '../data/siteInfo';

/**
 * Kontakt i lokacija u jednoj sekciji (ranije "Посјетите нашу радионицу" + "Контактирајте нас").
 * Lijevo: brzi kontakt (poziv, Viber, WhatsApp, e-mail), adresa, radno vrijeme i mreže.
 * Desno: mapa. Svi podaci dolaze iz src/data/site.json.
 */
const quickActions = [
  {
    label: 'Позовите',
    href: `tel:${siteInfo.phone.tel}`,
    icon: PhoneIcon,
    className: 'bg-[#C41E3A] text-white hover:bg-[#9B1830]'
  },
  {
    label: 'Viber',
    href: `viber://chat?number=%2B${siteInfo.mobile.international}`,
    icon: MessageCircleIcon,
    className: 'bg-[#7360F2] text-white hover:bg-[#5e4bd8]'
  },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${siteInfo.mobile.international}`,
    icon: MessageCircleIcon,
    className: 'bg-[#25D366] text-white hover:bg-[#1fb456]',
    external: true
  }
];

const socialLinks = [
  { label: 'Facebook', href: siteInfo.social.facebook, icon: FacebookIcon },
  { label: 'Instagram', href: siteInfo.social.instagram, icon: InstagramIcon }
];

export function ContactSection() {
  return (
    <Section id="kontakt" background="light">
      <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Lijevo: kontakt podaci */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col">
          <div className="mb-4 inline-flex w-fit items-center rounded-full bg-[#C41E3A]/10 px-3 py-1 text-xs font-bold text-[#C41E3A]">
            <MapPinIcon className="mr-2 h-3 w-3" />
            {siteInfo.address.street}, Бањалука
          </div>
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-gray-900 md:mb-4 md:text-4xl">
            Контакт и локација
          </h2>
          <p className="mb-6 text-base leading-relaxed text-gray-600 md:mb-8 md:text-lg">
            Позовите нас, пошаљите поруку или дођите у нашу радионицу – погледајте узорке материјала и
            разговарајте директно са мајсторима који ће радити на вашем пројекту.
          </p>

          {/* Brzi kontakt */}
          <div className="mb-3 rounded-2xl bg-white p-4 shadow-sm md:p-5">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <span className="text-sm font-semibold text-gray-500">Телефон · Viber · WhatsApp</span>
              <a
                href={`tel:${siteInfo.phone.tel}`}
                className="text-xl font-extrabold tracking-tight text-gray-900 hover:text-[#C41E3A] md:text-2xl">
                {siteInfo.phone.display}
              </a>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3">
              {quickActions.map(({ label, href, icon: Icon, className, external }) =>
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className={`inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 text-base font-semibold transition-colors first:col-span-2 sm:first:col-span-1 sm:px-2 sm:text-sm md:text-base ${className}`}>
                  <Icon className="h-5 w-5 shrink-0" />
                  {label}
                </a>
              )}
            </div>
          </div>

          {/* Adresa + radno vrijeme */}
          <div className="mb-3 grid overflow-hidden rounded-2xl bg-white shadow-sm sm:grid-cols-2">
            <a
              href={mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group border-b border-gray-100 p-4 transition-colors hover:bg-[#C41E3A]/5 sm:border-b-0 sm:border-r md:p-5">
              <div className="mb-2 flex items-center gap-2">
                <MapPinIcon className="h-5 w-5 text-[#C41E3A]" />
                <h3 className="font-bold text-gray-900">Адреса</h3>
              </div>
              <p className="text-lg font-extrabold leading-snug text-gray-900">{siteInfo.address.street}</p>
              <p className="text-gray-600">{siteInfo.address.city}</p>
              <p className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-[#C41E3A] group-hover:underline">
                <NavigationIcon className="h-3.5 w-3.5" /> Упутства за долазак
              </p>
            </a>
            <div className="p-4 md:p-5">
              <div className="mb-2 flex items-center gap-2">
                <ClockIcon className="h-5 w-5 text-[#C41E3A]" />
                <h3 className="font-bold text-gray-900">Радно вријеме</h3>
              </div>
              <div className="space-y-1 text-sm text-gray-600">
                {siteInfo.hours.map((h) =>
                <p key={h.days} className="flex justify-between gap-3">
                    <span className="whitespace-nowrap">{h.days}</span>
                    <span className="whitespace-nowrap font-semibold text-gray-900">{h.time}</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* E-mail + mreže */}
          <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between md:p-5">
            <a
              href={`mailto:${siteInfo.email}`}
              className="group flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#C41E3A]/10">
                <MailIcon className="h-5 w-5 text-[#C41E3A]" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-gray-500">Е-пошта</span>
                <span className="block break-all font-semibold text-gray-900 group-hover:text-[#C41E3A]">{siteInfo.email}</span>
              </span>
            </a>
            <div className="flex gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) =>
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-white transition-colors hover:bg-[#C41E3A]">
                  <Icon className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* Desno: mapa */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative min-h-[280px] overflow-hidden rounded-2xl bg-gray-100 shadow-xl sm:min-h-[360px] lg:min-h-0">
          <iframe
            src={mapsEmbedUrl}
            className="absolute inset-0 h-full w-full"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Лото намјештај – локација на мапи" />
        </motion.div>
      </div>
    </Section>);

}
