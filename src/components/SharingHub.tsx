import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Link2,
  MessageCircle,
  QrCode,
  Share2,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppMessage, getActiveSiteUrl } from '../config/siteConfig';
import { Lang, SiteStrings } from '../data/storyContent';

interface SharingHubProps {
  lang: Lang;
  strings: SiteStrings;
}

export const SharingHub: React.FC<SharingHubProps> = ({ lang, strings }) => {
  const s = strings.sharing;
  const [siteUrl, setSiteUrl] = useState<string>(() => getActiveSiteUrl());
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedState, setCopiedState] = useState<'none' | 'message' | 'url'>('none');
  const [canNativeShare, setCanNativeShare] = useState(false);

  const greetingMessage = buildWhatsAppMessage(siteUrl.trim() || getActiveSiteUrl(), lang);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  useEffect(() => {
    let active = true;
    const target = siteUrl.trim() || getActiveSiteUrl();
    QRCode.toDataURL(target, {
      width: 480,
      margin: 2,
      color: { dark: '#081024', light: '#FEF7E0' },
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
  }, [siteUrl]);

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
        url: siteUrl.trim() || getActiveSiteUrl(),
      });
    } catch {
      // User dismissed native share sheet
    }
  };

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(greetingMessage)}`;

  return (
    <section
      id="share-hub"
      className="relative z-10 scroll-mt-20 border-t border-gold-300/15 bg-midnight-900/65 py-16 backdrop-blur-sm sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300/90">
            {s.eyebrow}
          </p>
          <h2 className="mt-2 font-story text-3xl font-bold text-gold-100 sm:text-4xl">
            {s.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gold-200/80 sm:text-base">
            {s.subtitle}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Animated Greeting Card Preview & Downloads */}
          <div className="rounded-3xl border border-gold-300/25 bg-midnight-950/80 p-5 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gold-200">
              <Sparkles className="h-4 w-4 text-gold-300" aria-hidden="true" />
              <span>{s.cardPreviewTitle}</span>
            </div>

            <div className="golden-glow overflow-hidden rounded-2xl border border-gold-300/30 bg-midnight-900">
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
                  alt="動態聖誕福音賀卡"
                  className="aspect-[4/3] w-full object-cover"
                />
              </video>
            </div>

            <p className="mt-3 text-xs text-gold-200/75">{s.cardPreviewNote}</p>

            {/* Download Buttons: GIF (primary), MP4, WebP */}
            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              <a
                href="./media/christmas-greeting-card.gif"
                download="christmas-greeting-card.gif"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-300 px-4 py-3 text-xs font-semibold text-midnight-950 transition hover:brightness-105 sm:text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{s.downloadGif}</span>
              </a>
              <a
                href="./media/christmas-greeting-card.mp4"
                download="christmas-greeting-card.mp4"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-300/35 bg-midnight-800/80 px-4 py-3 text-xs font-medium text-gold-100 transition hover:border-gold-300/65 hover:bg-midnight-800 sm:text-sm"
              >
                <Download className="h-4 w-4 text-gold-300" aria-hidden="true" />
                <span>{s.downloadMp4}</span>
              </a>
              <a
                href="./media/christmas-greeting-card.webp"
                download="christmas-greeting-card.webp"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-300/25 bg-midnight-800/60 px-4 py-3 text-xs font-medium text-gold-200 transition hover:border-gold-300/55 hover:text-gold-100 sm:text-sm"
              >
                <Download className="h-4 w-4 text-gold-300" aria-hidden="true" />
                <span>{s.downloadWebp}</span>
              </a>
            </div>

            {/* Important WhatsApp/WeChat GIF + Link Explanation */}
            <div className="mt-5 rounded-2xl border border-gold-400/25 bg-gold-400/10 p-4 text-xs leading-relaxed text-gold-100/90 sm:text-sm">
              <p className="font-semibold text-gold-200">{s.whatsappTipTitle}</p>
              <p className="mt-1.5">{s.whatsappTipBody}</p>
            </div>
          </div>

          {/* Right Column: Copyable Message, Native Share, QR Code */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Greeting Message Box */}
            <div className="rounded-3xl border border-gold-300/25 bg-midnight-950/80 p-5 sm:p-6">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-gold-200">
                <MessageCircle className="h-4 w-4 text-gold-300" aria-hidden="true" />
                <span>{s.messageSectionTitle}</span>
              </div>

              <label className="block text-xs text-gold-200/75" htmlFor="share-url-input">
                {s.urlLabel}
              </label>
              <input
                id="share-url-input"
                type="url"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-gold-300/25 bg-midnight-900 px-3 py-2 text-xs text-gold-100 focus:border-gold-300 focus:outline-none"
              />

              <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-gold-300/15 bg-midnight-900/90 p-3.5 font-sans text-xs leading-relaxed text-gold-100/95 sm:text-sm">
                {greetingMessage}
              </pre>

              <div className="mt-4 grid gap-2.5">
                <button
                  type="button"
                  onClick={() => copyText(greetingMessage, 'message')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-300 px-4 py-3 text-sm font-semibold text-midnight-950 transition hover:brightness-105"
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

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => copyText(siteUrl.trim() || getActiveSiteUrl(), 'url')}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gold-300/30 bg-midnight-800/80 px-3 py-2.5 text-xs font-medium text-gold-100 transition hover:border-gold-300/60"
                  >
                    {copiedState === 'url' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                        <span>{s.copiedUrl}</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                        <span>{s.copyUrlBtn}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2.5 text-xs font-medium text-emerald-200 transition hover:bg-emerald-500/25"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{s.whatsappDirectBtn}</span>
                  </a>
                </div>

                {canNativeShare && (
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gold-300/35 bg-midnight-800/70 px-4 py-2.5 text-xs font-medium text-gold-100 transition hover:border-gold-300/65"
                  >
                    <Share2 className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                    <span>{s.nativeShareBtn}</span>
                  </button>
                )}
              </div>
            </div>

            {/* QR Code Card */}
            <div className="rounded-3xl border border-gold-300/25 bg-midnight-950/80 p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-gold-200">
                <QrCode className="h-4 w-4 text-gold-300" aria-hidden="true" />
                <span>{s.qrTitle}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-gold-200/75">{s.qrSubtitle}</p>

              <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row">
                <div className="overflow-hidden rounded-2xl border-2 border-gold-300/40 bg-gold-100 p-2">
                  <img
                    src={qrDataUrl || './media/website-qr.png'}
                    alt="QR code linking to The Greatest Gift Christmas website"
                    className="h-32 w-32 object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center gap-2 text-center sm:items-start sm:text-left">
                  <p className="break-all text-[11px] text-gold-200/75">
                    {siteUrl.trim() || getActiveSiteUrl()}
                  </p>
                  <a
                    href={qrDataUrl || './media/website-qr.png'}
                    download="the-greatest-gift-qr.png"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-gold-300/35 bg-midnight-800/80 px-3.5 py-2 text-xs font-medium text-gold-100 transition hover:border-gold-300/65"
                  >
                    <Download className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                    <span>{s.downloadQrBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Link Preview Card Showcase */}
        <div className="mt-6 rounded-3xl border border-gold-300/20 bg-midnight-950/75 p-5 sm:p-6">
          <p className="text-sm font-semibold text-gold-200">{s.ogTitle}</p>
          <p className="mt-1 text-xs text-gold-200/75">{s.ogSubtitle}</p>

          <div className="mt-4 overflow-hidden rounded-2xl border border-gold-300/20 bg-midnight-900 sm:flex">
            <img
              src="./images/og-preview.jpg"
              alt={s.ogCardTitle}
              loading="lazy"
              className="aspect-[1200/630] w-full object-cover sm:w-72"
            />
            <div className="flex flex-col justify-center p-4 sm:p-5">
              <p className="text-[11px] uppercase tracking-wider text-gold-300/80">
                {(siteUrl.trim() || getActiveSiteUrl()).replace(/^https?:\/\//, '')}
              </p>
              <p className="mt-1 font-story text-base font-semibold text-gold-100">
                {s.ogCardTitle}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-gold-200/80">{s.ogCardDesc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
