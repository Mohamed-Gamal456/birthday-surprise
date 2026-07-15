// lib/data.ts
// ─────────────────────────────────────────────────────────────
// Every personalizable piece of copy lives in this one file.
// Edit the values below to make the site yours — nothing else
// in the codebase needs to change.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  recipientName: "Habiba",
  age: 18,
  senderName: "Marwan",
  /** Path to the profile photo. Drop an image into /public and update this. */
  profileImage: "/profail.jpeg",
};

/** Sequential greeting cards shown on the main page. */
export const greetingCards = [
  {
    id: "card-1",
    title: "A little note",
    body: "Yo brocaccho, hope this year treats you gentler than the last one — you deserve every bit of it.",
    signature: siteConfig.senderName,
  },
  {
    id: "card-2",
    title: "Happy Birthday!",
    body: "A perfect message just for you… because you're the kind of person worth writing perfect messages for.",
    signature: siteConfig.senderName,
  },
  {
    id: "card-3",
    title: "To you",
    body: "From the moment we met, something in my life shifted — like the universe quietly guiding me toward someone meant for me.",
    signature: `Your Best Friend, ${siteConfig.senderName}`,
  },
];

/** Lines revealed one at a time inside the love letter. */
export const letterLines = [
  "7abobet Alby ❤️",

  "Enty 3arfa en makanek 3andy kbeera awy.",
  "W momken akbar mn ay kalam 2ader a2oloh.",
  "Ana fa3lan msh ba3raf a3abar 3an elli gowaya.",
  "Bas kol yom by3ady bt2akdely enek a7la 7aga 7asaletly.",
  "W en wogodek fe 7ayaty ne3ma ba7mad Rabena 3aleha.",

  "",

  "Awa3dek eny hafdal sanadek w dahrek.",
  "W hakoon gambek fe kol wa2t.",
  "Fel fara7 abl el za3al.",
  "W insha'Allah msh haykoon bena ay za3al tany.",
  "W law 7asal ay 7aga, hena3adyha sawa.",
  "2ashen aham 7aga 3andy enek tefdaly mabsota.",

  "",

  "W bad3y Rabena fe kol salah.",
  "Ywafa2ek fel thanaweya.",
  "Ye7a2e2lek kol elli nafsek feh.",
  "W tgeeby el magmoo3 elli yefara7 albek w alb ahlek.",
  "2anek ta3abty w egtahedty.",
  "W enty testa7a2y kol 5eer.",
  "5alas fadel shwaya w hat3ady.",
  "Shaddy 7elek.",
  "W ana wase2 feki gedan.",

  "",

  "W 3ayezek t3arfy enek msh bas wa7da ba7ebaha...",
  "Enty el aman.",
  "Wel ra7a.",
  "Wel de7ka elli btehawan 3alaya el donya.",
  "W a7la sodfa 7asaletly fe 7ayaty.",
  "Mahma lafeet el donya kolaha.",
  "3omry ma hal2y 7ad yeshbahik.",
  "Wala ye5od makanek fe alby.",

  "",

  "W fe el a5er...",

  "Ana ba7ebek.",
  "W ba7ebek awy.",
  "Akter bkteer mn ay kalam ye2dar ywasaf elli gowaya.",
  "W kol yom by3ady ba7ebek akter mn elli abluh.",

  "",

  "Rabena ye5aleki lya.",
  "W ye7fazek mn kol shar.",
  "W yegma3ny beky 3ala 5eer.",
  "W ma ye7ramnish mennek abadan.",

  "",

  "Ba7ebek ya agmal 7aga fe donyety kolaha. ❤️🤍",
];

/** Sticky notes scattered across the finale scene. */
export const stickyNotes = [
  { id: "note-1", text: "Every soft moment, every quiet piece of forever.", rotate: -6 },
  { id: "note-2", text: "One picture from you brightens my whole day.", rotate: 4 },
  { id: "note-3", text: "Screens and pixels can't dim how real this feels.", rotate: -3 },
  { id: "note-4", text: "Here's to us, always finding each other.", rotate: 7 },
];

/** memories. */
export const memories = [
  {
    type: "image",
    src: "/memories/photo-1.jpeg",
    caption: "The day I'll never forget ❤️",
  },

  {
    type: "video",
    src: "/memories/Video-1.mp4",
    caption: "Our favorite moment",
  },

  {
    type: "image",
    src: "/memories/photo-2.jpeg",
    caption: "Beautiful smile",
  },

  {
    type: "image",
    src: "/memories/photo-3.jpeg",
    caption: "Always together",
  },

  {
    type: "video",
    src: "/memories/Video-2.mp4",
    caption: "A little memory",
  },

  {
    type: "image",
    src: "/memories/photo-4.jpeg",
    caption: "Forever ❤️",
  },

];
