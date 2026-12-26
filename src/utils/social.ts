import type { SocialLinksConfig } from '../types';

export interface ResolvedSocialLink {
  key: keyof SocialLinksConfig;
  label: string;
  url: string;
  iconSrc?: string;
}

const SOCIAL_META: Record<
  keyof SocialLinksConfig,
  { label: string; baseUrl: string; iconSrc?: string }
> = {
  threads: {
    label: 'Threads',
    baseUrl: 'https://www.threads.net/@',
    iconSrc: '/Social/threads.svg',
  },
  linkedin: {
    label: 'LinkedIn',
    baseUrl: 'https://www.linkedin.com/',
    iconSrc: '/Social/linkedin.svg',
  },
  github: {
    label: 'GitHub',
    baseUrl: 'https://github.com/',
  },
  instagram: {
    label: 'Instagram',
    baseUrl: 'https://www.instagram.com/',
    iconSrc: '/Social/insta.svg',
  },
  twitter: {
    label: 'X / Twitter',
    baseUrl: 'https://x.com/',
  },
  facebook: {
    label: 'Facebook',
    baseUrl: 'https://www.facebook.com/',
    iconSrc: '/Social/face.svg',
  },
  tiktok: {
    label: 'TikTok',
    baseUrl: 'https://www.tiktok.com/@',
    iconSrc: '/Social/tiktok.svg',
  },
  twitch: {
    label: 'Twitch',
    baseUrl: 'https://www.twitch.tv/',
    iconSrc: '/Social/twich.svg',
  },
  telegram: {
    label: 'Telegram',
    baseUrl: 'https://t.me/',
    iconSrc: '/Social/telegram.svg',
  },
  whatsapp: {
    label: 'WhatsApp',
    baseUrl: 'https://wa.me/',
    iconSrc: '/Social/whatsapp.svg',
  },
};

/** Convierte un usuario o URL parcial en una URL completa válida */
function buildSocialUrl(baseUrl: string, rawValue: string): string {
  const value = rawValue.trim();
  if (/^https?:\/\//i.test(value)) return value;
  const cleaned = value.replace(/^@/, '').replace(/^\/+/, '');
  return `${baseUrl}${cleaned}`;
}

/** Devuelve la lista de redes sociales activas con su URL e ícono resueltos */
export function resolveSocialLinks(
  social?: SocialLinksConfig
): ResolvedSocialLink[] {
  if (!social) return [];

  return (Object.keys(SOCIAL_META) as (keyof SocialLinksConfig)[])
    .filter((key) => Boolean(social[key]?.trim()))
    .map((key) => {
      const meta = SOCIAL_META[key];
      return {
        key,
        label: meta.label,
        url: buildSocialUrl(meta.baseUrl, social[key]!),
        iconSrc: meta.iconSrc,
      };
    });
}

