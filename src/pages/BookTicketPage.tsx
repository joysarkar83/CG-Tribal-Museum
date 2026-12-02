import { useState, type FormEvent } from 'react';
import { Layout } from '../components/layout/Layout';
import { Seo } from '../components/layout/Seo';
import { ASSETS, buildCloudinaryUrl } from '../config/assets';
import { BOOK_TICKET_DATA } from '../data/bookTicket';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5 shrink-0">
      <path d="M12.03 2C6.5 2 2 6.47 2 11.98c0 1.76.46 3.48 1.34 5L2 22l5.16-1.35a10.02 10.02 0 0 0 4.87 1.25h.01c5.52 0 10.02-4.47 10.02-9.98C22.06 6.47 17.56 2 12.03 2zm5.83 14.17c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.36-5.15-4.56-.15-.2-1.23-1.63-1.23-3.11 0-1.48.78-2.21 1.05-2.51.28-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.02 2.13 1.34 2.43 1.49.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.17 1.41z" />
    </svg>
  );
}

function BookingQrSvg() {
  return (
    <svg
      viewBox="0 0 29 29"
      shapeRendering="crispEdges"
      role="img"
      aria-label="WhatsApp booking QR code for +91 76478 12116"
      className="h-44 w-44 text-maroon sm:h-48 sm:w-48"
    >
      <rect width="29" height="29" fill="#ffffff" />
      {/* Top-left, top-right, bottom-left finder patterns */}
      <path
        fill="currentColor"
        d="M2 2h7v7H2V2zm1 1v5h5V3H3zm1 1h3v3H4V4zm16-2h7v7h-7V2zm1 1v5h5V3h-5zm1 1h3v3h-3V4zM2 20h7v7H2v-7zm1 1v5h5v-5H3zm1 1h3v3H4v-3z"
      />
      {/* Timing & data modules */}
      <path
        fill="currentColor"
        d="M11 2h2v1h-2V2zm4 0h1v2h-1V2zm2 1h2v1h-2V3zm-6 2h1v2h-1V5zm3 0h3v1h-3V5zm4 1h1v3h-1V6zm-7 2h2v1h-2V8zm4 0h2v2h-2V8zm-4 2h1v2h-1v-2zm3 1h3v1h-3v-1zm4 0h2v2h-2v-2zm3-1h2v1h-2v-1zm3 0h2v2h-2v-2zm-15 2h2v2h-2v-2zm4 1h2v1h-2v-1zm3 0h1v3h-1v-3zm2 1h3v1h-3v-1zm4 0h2v1h-2v-1zm3 0h2v3h-2v-3zM2 12h2v1H2v-1zm3 0h2v2H5v-2zm3 1h2v1H8v-1zm-6 2h1v3H2v-3zm3 0h3v1H5v-1zm4 0h2v2H9v-2zm-5 2h2v2H4v-2zm4 1h2v1H8v-1zm3-2h2v2h-2v-2zm3 1h2v2h-2v-2zm3-1h2v1h-2v-1zm3 1h2v2h-2v-2zm-9 3h3v1h-3v-1zm4 0h2v2h-2v-2zm4 1h2v1h-2v-1zm3-1h2v3h-2v-3zm-12 2h2v2h-2v-2zm3 1h2v1h-2v-1zm3-1h1v3h-1v-3zm2 1h3v2h-3v-2zm4 1h2v2h-2v-2zm-11 2h2v2h-2v-2zm4 0h2v1h-2v-1zm3 1h2v2h-2v-2zm4 0h3v2h-3v-2zm-10 2h3v1h-3v-1zm4 0h1v2h-1v-2zm2 1h2v1h-2v-1zm5-1h2v2h-2v-2z"
      />
    </svg>
  );
}

export function BookTicketPage() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');
  const [activeLegalModal, setActiveLegalModal] = useState<'terms' | 'privacy' | null>(null);

  const bgUrl = buildCloudinaryUrl(ASSETS.others.backgroundYellowish.publicId, { preset: 'HERO' });

  const handleSendOtp = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setOtpSent(true);
    setVerified(false);
  };

  const handleVerifyOtp = (e: FormEvent) => {
    e.preventDefault();
    const cleanedOtp = otp.replace(/\D/g, '');
    if (cleanedOtp.length < 4) {
      setError('Please enter the 4–6 digit OTP.');
      return;
    }
    setError('');
    setVerified(true);
  };

  const handleReset = () => {
    setOtp('');
    setOtpSent(false);
    setVerified(false);
    setError('');
  };

  return (
    <Layout
      backgroundStyle={{
        backgroundColor: '#D2DDC2',
        backgroundImage: `url("${bgUrl}")`,
        backgroundPosition: 'center',
        backgroundRepeat: 'repeat',
        backgroundSize: 'contain',
        backgroundAttachment: 'fixed',
      }}
    >
      <Seo
        title="Book Ticket | Chhattisgarh Tribal & Freedom Fighters Museum"
        description="Book museum tickets online or via Quick WhatsApp Booking for the Chhattisgarh Tribal Museum and Shaheed Veer Narayan Singh Memorial."
        path="/book-ticket"
        imagePublicId={ASSETS.slideshow1[0].publicId}
      />

      <main className="mx-auto flex min-h-[85vh] w-full max-w-5xl items-start justify-center px-4 pt-[max(190px,calc(36vh-50px))] pb-16 max-[1024px]:pt-[178px] max-[650px]:pt-[146px] max-[480px]:pt-[130px]">
        <div className="grid w-full grid-cols-1 items-stretch justify-items-center gap-6 md:grid-cols-2 md:gap-8">
          {/* Left Card: Phone / OTP Login */}
          <section
            aria-labelledby="booking-login-heading"
            className="flex w-full max-w-[420px] flex-col justify-between rounded-[20px] border border-[#D2DDC2]/30 bg-maroon/95 p-6 text-white shadow-[0_12px_36px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:p-8"
          >
            <div>
              <h1
                id="booking-login-heading"
                className="text-center font-playfair text-2xl leading-snug font-bold text-[#D2DDC2] sm:text-[1.7rem]"
              >
                {BOOK_TICKET_DATA.loginCard.heading}
              </h1>
              <p className="mt-2 text-center text-sm text-white/90">
                {BOOK_TICKET_DATA.loginCard.subheading}
              </p>
              <p className="mt-4 text-center font-merriweather text-sm font-bold text-[#D2DDC2] sm:text-base">
                {BOOK_TICKET_DATA.loginCard.prompt}
              </p>

              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="mt-6 flex flex-col gap-4" noValidate>
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="mb-2 block text-xs font-medium text-[#D2DDC2] sm:text-sm"
                    >
                      {BOOK_TICKET_DATA.loginCard.phoneLabel}
                    </label>
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-xl border border-[#D2DDC2]/30 bg-maroon-dark px-3.5 text-sm font-semibold text-[#D2DDC2]">
                        {BOOK_TICKET_DATA.loginCard.countryLabel}
                      </span>
                      <input
                        id="booking-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value.replace(/\D/g, ''));
                          if (error) setError('');
                        }}
                        placeholder={BOOK_TICKET_DATA.loginCard.placeholder}
                        className="min-h-[46px] w-full rounded-xl border border-[#D2DDC2]/30 bg-maroon-dark px-3.5 text-sm text-white placeholder:text-[#D2DDC2]/50 focus:border-[#D2DDC2] focus:outline-none"
                      />
                    </div>
                  </div>

                  <p
                    role="alert"
                    aria-live="polite"
                    className={`min-h-[1.25rem] text-xs font-medium text-[#D2DDC2] transition-opacity duration-150 ${
                      error ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {error || '\u00A0'}
                  </p>

                  <button
                    type="submit"
                    className="min-h-[46px] w-full cursor-pointer rounded-xl border-none bg-[#D2DDC2] px-5 py-2.5 text-sm font-bold text-maroon transition-all duration-200 hover:bg-[#D2DDC2]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:text-base"
                  >
                    {BOOK_TICKET_DATA.loginCard.submitLabel}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="mt-6 flex flex-col gap-4" noValidate>
                  <div className="rounded-xl border border-[#D2DDC2]/30 bg-maroon-dark p-3 text-center text-xs text-[#D2DDC2] sm:text-sm">
                    {verified
                      ? `Phone +91 ${phone} verified (frontend preview). Use Quick WhatsApp Booking to complete your ticket.`
                      : `Enter the OTP for +91 ${phone}`}
                  </div>

                  {!verified && (
                    <>
                      <div>
                        <label
                          htmlFor="booking-otp"
                          className="mb-2 block text-xs font-medium text-[#D2DDC2] sm:text-sm"
                        >
                          One-Time Password (OTP)
                        </label>
                        <input
                          id="booking-otp"
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          value={otp}
                          onChange={(e) => {
                            setOtp(e.target.value.replace(/\D/g, ''));
                            if (error) setError('');
                          }}
                          placeholder="Enter 6-digit OTP"
                          className="min-h-[46px] w-full rounded-xl border border-[#D2DDC2]/30 bg-maroon-dark px-3.5 text-center text-base tracking-widest text-white placeholder:tracking-normal placeholder:text-[#D2DDC2]/50 focus:border-[#D2DDC2] focus:outline-none"
                        />
                      </div>

                      <p
                        role="alert"
                        aria-live="polite"
                        className={`min-h-[1.25rem] text-xs font-medium text-[#D2DDC2] transition-opacity duration-150 ${
                          error ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        {error || '\u00A0'}
                      </p>

                      <button
                        type="submit"
                        className="min-h-[46px] w-full cursor-pointer rounded-xl border-none bg-[#D2DDC2] px-5 py-2.5 text-sm font-bold text-maroon transition-all duration-200 hover:bg-[#D2DDC2]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:text-base"
                      >
                        Verify OTP
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[44px] w-full cursor-pointer rounded-xl border border-[#D2DDC2]/35 bg-transparent px-4 py-2 text-xs font-medium text-[#D2DDC2] transition hover:bg-white/10 sm:text-sm"
                  >
                    Change Phone Number
                  </button>
                </form>
              )}
            </div>

            <p className="mt-6 text-center text-xs leading-relaxed text-white/80">
              By continuing, you agree to our{' '}
              <button
                type="button"
                onClick={() => setActiveLegalModal('terms')}
                className="cursor-pointer border-none bg-transparent p-0 font-semibold text-[#D2DDC2] underline hover:text-white"
              >
                Terms of Service
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => setActiveLegalModal('privacy')}
                className="cursor-pointer border-none bg-transparent p-0 font-semibold text-[#D2DDC2] underline hover:text-white"
              >
                Privacy Policy
              </button>
              .
            </p>
          </section>

          {/* Right Card: Quick WhatsApp Booking */}
          <section
            aria-labelledby="whatsapp-booking-heading"
            className="flex w-full max-w-[420px] flex-col items-center justify-between rounded-[20px] border border-[#D2DDC2]/30 bg-maroon/95 p-6 text-center text-white shadow-[0_12px_36px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:p-8"
          >
            <div>
              <h2
                id="whatsapp-booking-heading"
                className="font-playfair text-2xl font-bold text-[#D2DDC2] sm:text-[1.7rem]"
              >
                {BOOK_TICKET_DATA.whatsappCard.heading}
              </h2>
              <p className="mt-2 text-sm text-white/90">
                {BOOK_TICKET_DATA.whatsappCard.description}
              </p>
            </div>

            <div className="my-5 flex w-full items-center justify-center rounded-2xl bg-white p-5 shadow-inner">
              <BookingQrSvg />
            </div>

            <div className="w-full">
              <a
                href={BOOK_TICKET_DATA.whatsappCard.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-xl bg-sage px-5 py-2.5 text-sm font-bold text-maroon no-underline shadow-md transition-all duration-200 hover:bg-sage/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:text-base"
              >
                <WhatsAppIcon />
                <span>{BOOK_TICKET_DATA.whatsappCard.buttonLabel}</span>
              </a>

              <p className="mt-3 text-xs font-medium text-[#D2DDC2] sm:text-sm">
                {BOOK_TICKET_DATA.whatsappCard.phoneDisplay}
              </p>
            </div>
          </section>
        </div>
      </main>

      {activeLegalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveLegalModal(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#D2DDC2]/30 bg-maroon p-6 text-white shadow-2xl">
            <h3 id="legal-modal-title" className="font-playfair text-xl font-bold text-[#D2DDC2]">
              {activeLegalModal === 'terms' ? 'Terms of Service' : 'Privacy Policy'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/90">
              {activeLegalModal === 'terms'
                ? 'Museum entry tickets are valid for the selected date during regular visiting hours (Tuesday–Sunday, 10:00 AM – 5:30 PM). Please carry a valid ID for student or senior citizen concessions.'
                : 'Your phone number is used solely for museum ticket booking verification and entry pass delivery.'}
            </p>
            <button
              type="button"
              onClick={() => setActiveLegalModal(null)}
              className="mt-5 min-h-[44px] w-full cursor-pointer rounded-xl border-none bg-[#D2DDC2] px-4 py-2 text-sm font-bold text-maroon hover:bg-[#D2DDC2]/90"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
