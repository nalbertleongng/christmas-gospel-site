import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, ExternalLink, Link2, Share2 } from 'lucide-react';
import { buildWhatsAppMessage, getActiveSiteUrl } from '../config/siteConfig';
import { Lang, SiteStrings } from '../data/storyContent';

interface SharingHubProps {
  lang: Lang;
  strings: SiteStrings;
}

type CardFormat = 'gif' | 'mp4' | 'webp';

export const SharingHub: React.FC<SharingHubProps> = ({ lang, strings }) => {
  const s = strings.sharing;
  const [siteUrl, setSiteUrl] = useState<string>(() => getActiveSiteUrl());
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [format, setFormat] = useState<CardFormat>('gif');
  const [copiedState, setCopiedState] = useState<'none' | 'message' | 'url'>('none');
  const [canNativeShare, setCanNativeShare] = useState(false);

  const activeUrl = siteUrl.trim() || getActiveSiteUrl();
  const greetingMessage = buildWhatsAppMessage(activeUrl, lang);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(activeUrl, {
      width: 480,
      margin: 2,
      color: { dark: '#070E1F', light: '#F8F1E1' },
      errorCorrectionLevel: 'H',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('./media/website-qr.png');
      });
    return () => {
      active = false;
    };
  }, [activeUrl]);

  const copyText = async (text: string, type: 'message' | 'url') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedState(type);
    window.setTimeout(() => setCopiedState('none'), 2400);
  };

  const handleNativeShare = async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({
        title: s.ogCardTitle,
        text: greetingMessage,
      });
    } catch {
      // User dismissed native share sheet
    }
  };

  const formatMeta: Record<CardFormat, { label: string; href: string; filename: string; cta: string }> = {
    gif: {
      label: 'GIF',
      href: './media/christmas-greeting-card.gif',
      filename: 'christmas-greeting-card.gif',
      cta: s.downloadGif,
    },
    mp4: {
      label: 'MP4',
      href: './media/christmas-greeting-card.mp4',
      filename: 'christmas-greeting-card.mp4',
      cta: s.downloadMp4,
    },
    webp: {
      label: 'WebP',
      href: './media/christmas-greeting-card.webp',
      filename: 'christmas-greeting-card.webp',
      cta: s.downloadWebp,
    },
  };

  const currentFormat = formatMeta[format];
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(greetingMessage)}`;

  return (
    <section
      id="share-hub"
      className="relative z-10 scroll-mt-20 border-t border-gold-300/15 bg-midnight-900/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-[60ch]">
          <h2 className="type-heading font-story font-bold text-gold-100">{s.title}</h2>
          <p className="type-body mt-3 text-muted">{s.subtitle}</p>
        </div>

        {/* Two-column sharing workspace separated by whitespace & hairline */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Animated Greeting Card preview + segmented format toggle */}
          <div className="lg:col-span-6">
            <h3 className="type-body font-story font-semibold text-gold-200">
              {s.cardPreviewTitle}
            </h3>

            <div className="mt-4 overflow-hidden rounded-xl bg-midnight-950">
              <video
                autoPlay
                loop
                muted
                playsInline
                poster="./images/ch1-bethlehem.jpg"
                className="aspect-[4/3] w-full object-cover"
              >
                <source src="./media/christmas-greeting-card.mp4" type="video/mp4" />
                <img
                  src="./media/christmas-greeting-card.gif"
                  alt={s.cardFallbackAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </video>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              {/* Connected segmented format selector */}
              <div
                role="tablist"
                aria-label={s.cardFormatLabel}
                className="inline-flex overflow-hidden rounded-full border border-gold-300/25 bg-midnight-950"
              >
                {(['gif', 'mp4', 'webp'] as CardFormat[]).map((key) => {
                  const selected = format === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setFormat(key)}
                      className={`type-sm px-4 py-2 transition-colors duration-200 ease-out ${
                        selected
                          ? 'bg-gold-300 font-medium text-midnight-950'
                          : 'text-gold-100/85 hover:text-gold-100'
                      }`}
                    >
                      {formatMeta[key].label}
                    </button>
                  );
                })}
              </div>

              <a
                href={currentFormat.href}
                download={currentFormat.filename}
                className="type-body inline-flex items-center gap-2 rounded-full bg-gold-300 px-6 py-2.5 font-medium text-midnight-950 transition-colors duration-200 ease-out hover:bg-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-100"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{currentFormat.cta}</span>
              </a>
            </div>

            <div className="mt-8 border-l-2 border-gold-300/70 pl-5">
              <p className="type-sm font-medium text-gold-200">{s.whatsappTipTitle}</p>
              <p className="type-sm mt-1.5 text-muted">{s.whatsappTipBody}</p>
            </div>
          </div>

          {/* Right column: Message copy + inline links */}
          <div className="lg:col-span-6 lg:border-l lg:border-gold-300/15 lg:pl-14">
            <h3 className="type-body font-story font-semibold text-gold-200">
              {s.messageSectionTitle}
            </h3>

            <label className="type-sm mt-4 block text-muted" htmlFor="share-url-input">
              {s.urlLabel}
            </label>
            <input
              id="share-url-input"
              type="url"
              value={siteUrl}
              onChange={(e) => setSiteUrl(e.target.value)}
              className="type-sm mt-2 w-full rounded-lg border border-gold-300/25 bg-midnight-950 px-3.5 py-2.5 text-gold-100 transition-colors duration-200 ease-out focus:border-gold-300 focus:outline-none"
            />

            <div className="mt-4 whitespace-pre-wrap rounded-lg bg-midnight-950/80 p-4 font-sans type-sm text-gold-100/95">
              {greetingMessage}
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => copyText(greetingMessage, 'message')}
                className="type-body inline-flex items-center gap-2 rounded-full bg-gold-300 px-6 py-2.5 font-medium text-midnight-950 transition-colors duration-200 ease-out hover:bg-gold-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-100"
              >
                {copiedState === 'message' ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>{s.copiedMsg}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{s.copyMessageBtn}</span>
                  </>
                )}
              </button>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-sm inline-flex items-center gap-1.5 text-gold-200 underline underline-offset-4 transition-colors duration-200 ease-out hover:text-gold-300"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{s.whatsappDirectBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={() => copyText(activeUrl, 'url')}
                  className="type-sm inline-flex items-center gap-1.5 text-gold-200 underline underline-offset-4 transition-colors duration-200 ease-out hover:text-gold-300"
                >
                  {copiedState === 'url' ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>{s.copiedUrl}</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="h-4 w-4" aria-hidden="true" />
                      <span>{s.copyUrlBtn}</span>
                    </>
                  )}
                </button>

                {canNativeShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="type-sm inline-flex items-center gap-1.5 text-gold-200 underline underline-offset-4 transition-colors duration-200 ease-out hover:text-gold-300"
                  >
                    <Share2 className="h-4 w-4" aria-hidden="true" />
                    <span>{s.nativeShareBtn}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Lower strip: QR code & social link preview separated by hairline */}
        <div className="mt-16 grid gap-10 border-t border-gold-300/15 pt-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-5">
            <div className="h-32 w-32 shrink-0 overflow-hidden rounded-lg bg-gold-100 p-2">
              <img
                src={qrDataUrl || './media/website-qr.png'}
                alt={s.qrAlt}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h3 className="type-body font-story font-semibold text-gold-200">{s.qrTitle}</h3>
              <p className="type-sm mt-1.5 text-muted">{s.qrSubtitle}</p>
              <a
                href={qrDataUrl || './media/website-qr.png'}
                download="the-greatest-gift-qr.png"
                className="type-sm mt-3 inline-flex items-center gap-1.5 text-gold-200 underline underline-offset-4 transition-colors duration-200 ease-out hover:text-gold-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{s.downloadQrBtn}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="type-body font-story font-semibold text-gold-200">{s.ogTitle}</h3>
            <p className="type-sm mt-1 text-muted">{s.ogSubtitle}</p>

            <div className="mt-4 overflow-hidden rounded-xl bg-midnight-950/85 sm:flex">
              <img
                src="./images/og-preview.jpg"
                alt={s.ogCardTitle}
                loading="lazy"
                className="aspect-[1200/630] w-full object-cover sm:w-60 sm:shrink-0"
              />
              <div className="flex flex-col justify-center p-4 sm:p-5">
                <p className="type-sm break-all text-muted">
                  {activeUrl.replace(/^https?:\/\//, '')}
                </p>
                <p className="type-body mt-1 font-story font-semibold text-gold-100">
                  {s.ogCardTitle}
                </p>
                <p className="type-sm mt-1 text-gold-100/85">{s.ogCardDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
