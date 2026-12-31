export const languages = ["fr", "en"] as const;
export type Lang = (typeof languages)[number];

export const content: Record<
  Lang,
  {
    title: string;
    subtitle: string;
    cta: string;
    meta: string;
    oldPhone: string;
    fromV1: string;
    marquee: string[];
  }
> = {
  fr: {
    title: "Vous avez une idée\u00a0? Murmurez-\u2060la.",
    subtitle:
      "Programmez un rappel, ou laissez Murmur vous faire redécouvrir vos idées au bon moment. 100\u00a0% hors-ligne, sur votre téléphone. Rien n’est envoyé, rien n’est analysé.",
    cta: "Télécharger l'APK",
    meta: "Android · gratuit",
    oldPhone: "Vieux téléphone (32 bits)",
    fromV1:
      "Vous avez déjà la v1.0.0\u00a0? Exportez vos idées dans ses paramètres et désinstallez-la avant d’installer celle-ci.",
    marquee: [
      "murmure ton idée",
      "tes mots restent à toi",
      "gratuit · sans compte",
      "pense · murmure · rappelle",
    ],
  },
  en: {
    title: "Got an idea? Whisper it.",
    subtitle:
      "Schedule a reminder, or let Murmur bring your ideas back to you at the right moment. 100% offline, on your phone. Nothing is sent, nothing is analyzed.",
    cta: "Download the APK",
    meta: "Android · free",
    oldPhone: "Older phone (32-bit)",
    fromV1:
      "Already on v1.0.0? Export your ideas from its settings and uninstall it before installing this one.",
    marquee: [
      "whisper your idea",
      "your words stay yours",
      "free · no account",
      "think · whisper · recall",
    ],
  },
};
