export type Faction = "Babi Ngepet" | "Warga";
export type CardType = "Kartu Karakter" | "Kartu Item";

export interface CardSkill {
  name: string;
  damage: number;
  energyCost: number;
  description?: {
    id: string;
    en: string;
  };
}

export interface GameCard {
  id: string;
  code: string;
  name: string;
  svgPath: string;
  elementIcon: string;
  faction: Faction;
  type: CardType;
  wujud?: string;
  hp?: number;
  passiveName?: string;
  passiveDesc?: {
    id: string;
    en: string;
  };
  skills?: CardSkill[];
  damage?: number;
  effect: {
    id: string;
    en: string;
  };
  lore: {
    id: string;
    en: string;
  };
  roleTag: string;
}

export const CARDS_DATA: GameCard[] = [
  {
    id: "pak-karta",
    code: "BN-01",
    name: "Pak Karta",
    svgPath: "/cards/Pak%20Karta.svg",
    elementIcon: "/cards/Dark%20Element.svg",
    faction: "Babi Ngepet",
    type: "Kartu Karakter",
    wujud: "Wujud 1",
    hp: 150,
    passiveName: "Kemanusiaan",
    passiveDesc: {
      id: "Tidak bisa berubah menjadi Wujud 2 dan Wujud 3 tanpa Mbok Sumi dalam slot Cadangan.",
      en: "Cannot transform into Wujud 2 or Wujud 3 without Mbok Sumi in the Reserve (Cadangan) slot.",
    },
    skills: [
      {
        name: "Ingin Kaya",
        damage: 20,
        energyCost: 1,
        description: {
          id: "Ambil 1 kartu dari draw pile.",
          en: "Draw 1 card from your draw pile.",
        },
      },
    ],
    effect: {
      id: "Pasif Kemanusiaan • Ingin Kaya (20 Damage): Ambil 1 kartu dari draw pile.",
      en: "Passive Kemanusiaan • Ingin Kaya (20 Damage): Draw 1 card from your draw pile.",
    },
    lore: {
      id: "Pak Karta adalah seorang petani miskin yang mencari cara bagaimana cara mendapatkan kekayaan mudah.",
      en: "Pak Karta adalah seorang petani miskin yang mencari cara bagaimana cara mendapatkan kekayaan mudah.",
    },
    roleTag: "Kartu Karakter • Wujud 1 (Basic)",
  },
  {
    id: "babi-ngepet",
    code: "BN-02",
    name: "Babi Ngepet",
    svgPath: "/cards/Babi%20Ngepet.svg",
    elementIcon: "/cards/Dark%20Element.svg",
    faction: "Babi Ngepet",
    type: "Kartu Karakter",
    wujud: "Wujud 2",
    hp: 200,
    skills: [
      {
        name: "Mencuri Kekayaan",
        damage: 60,
        energyCost: 1,
        description: {
          id: "Lempar koin. Jika hasilnya gambar, curi 1 Energi dari lawan.",
          en: "Flip a coin. If tails, steal 1 Energy from the opponent.",
        },
      },
    ],
    effect: {
      id: "Mencuri Kekayaan (60 Damage): Lempar koin. Jika hasilnya gambar, curi 1 Energi dari lawan.",
      en: "Mencuri Kekayaan (60 Damage): Flip a coin. If tails, steal 1 Energy from the opponent.",
    },
    lore: {
      id: "Babi Ngepet merupakan wujud Pak Karta di malam hari yang digunakan untuk mencuri kekayaan warga desa.",
      en: "Babi Ngepet merupakan wujud Pak Karta di malam hari yang digunakan untuk mencuri kekayaan warga desa.",
    },
    roleTag: "Kartu Karakter • Wujud 2",
  },
  {
    id: "siluman-babi",
    code: "BN-03",
    name: "Siluman Babi",
    svgPath: "/cards/Siluman%20Babi.svg",
    elementIcon: "/cards/Dark%20Element.svg",
    faction: "Babi Ngepet",
    type: "Kartu Karakter",
    wujud: "Wujud 3",
    hp: 300,
    skills: [
      {
        name: "Membabi Buta",
        damage: 120,
        energyCost: 2,
        description: {
          id: "Serangan ini juga memberikan 80 damage kepada diri sendiri.",
          en: "This attack also deals 80 damage to itself.",
        },
      },
      {
        name: "Mencuri Kekayaan",
        damage: 40,
        energyCost: 1,
        description: {
          id: "Lempar koin. Jika hasilnya gambar, curi 1 Energi dari lawan.",
          en: "Flip a coin. If tails, steal 1 Energy from the opponent.",
        },
      },
    ],
    effect: {
      id: "Membabi Buta (120 Damage, 80 damage ke diri sendiri) • Mencuri Kekayaan (40 Damage, curi 1 Energi).",
      en: "Membabi Buta (120 Damage, 80 self-damage) • Mencuri Kekayaan (40 Damage, steal 1 Energy).",
    },
    lore: {
      id: "Wujud Babi Ngepet yang sudah meninggalkan seluruh kemanusiaannya.",
      en: "Wujud Babi Ngepet yang sudah meninggalkan seluruh kemanusiaannya.",
    },
    roleTag: "Kartu Karakter • Wujud 3",
  },
  {
    id: "mbok-sumi",
    code: "BN-04",
    name: "Mbok Sumi",
    svgPath: "/cards/Mbok%20Sumi.svg",
    elementIcon: "/cards/Dark%20Element.svg",
    faction: "Babi Ngepet",
    type: "Kartu Karakter",
    wujud: "Basic",
    hp: 50,
    passiveName: "Mendukung",
    passiveDesc: {
      id: "Menyembuhkan Babi Ngepet sebanyak 30 HP setiap giliran. Efek ini tidak dapat ditumpuk.",
      en: "Heals Babi Ngepet for 30 HP every turn. This effect does not stack.",
    },
    effect: {
      id: "Pasif — Mendukung: Menyembuhkan Babi Ngepet sebanyak 30 HP setiap giliran. Efek ini tidak dapat ditumpuk.",
      en: "Passive — Mendukung: Heals Babi Ngepet for 30 HP every turn. This effect does not stack.",
    },
    lore: {
      id: "Mbok Sumi adalah istri dari Pak Karta yang ditugaskan untuk menjaga lilin yang digunakan untuk perubahan wujud Pak Karta.",
      en: "Mbok Sumi adalah istri dari Pak Karta yang ditugaskan untuk menjaga lilin yang digunakan untuk perubahan wujud Pak Karta.",
    },
    roleTag: "Kartu Karakter • Basic",
  },
  {
    id: "tumbal-anak",
    code: "BN-05",
    name: "Tumbal Anak",
    svgPath: "/cards/Anak.svg",
    elementIcon: "/cards/Dark%20Element.svg",
    faction: "Babi Ngepet",
    type: "Kartu Item",
    effect: {
      id: "Serangan Babi Ngepet selanjutnya pasti mencuri energi.",
      en: "Babi Ngepet's next attack is guaranteed to steal energy.",
    },
    lore: {
      id: "Anak Pak Karta yang menerima tumbal aksi pencuriannya demi memperoleh kekayaan.",
      en: "Anak Pak Karta yang menerima tumbal aksi pencuriannya demi memperoleh kekayaan.",
    },
    roleTag: "Kartu Item • Sisi Babi Ngepet",
  },
  {
    id: "warga-desa",
    code: "WG-01",
    name: "Warga Desa",
    svgPath: "/cards/Warga%20Evo%201.svg",
    elementIcon: "/cards/Fire%20Element.svg",
    faction: "Warga",
    type: "Kartu Karakter",
    wujud: "Wujud 1",
    hp: 200,
    skills: [
      {
        name: "Pukul",
        damage: 20,
        energyCost: 1,
      },
    ],
    effect: {
      id: "Pukul (20 Damage).",
      en: "Pukul (20 Damage).",
    },
    lore: {
      id: "Warga desa hidup sederhana dalam kebersamaan. Bagi mereka, hari esok hanyalah tentang melanjutkan hidup seperti biasa.",
      en: "Warga desa hidup sederhana dalam kebersamaan. Bagi mereka, hari esok hanyalah tentang melanjutkan hidup seperti biasa.",
    },
    roleTag: "Kartu Karakter • Wujud 1 (Basic)",
  },
  {
    id: "pasukan-obor",
    code: "WG-02",
    name: "Pasukan Obor",
    svgPath: "/cards/Warga%20Evo%202.svg",
    elementIcon: "/cards/Fire%20Element.svg",
    faction: "Warga",
    type: "Kartu Karakter",
    wujud: "Wujud 2",
    hp: 220,
    passiveName: "Menyelidiki",
    passiveDesc: {
      id: "Menyembuhkan darah sebanyak 20 HP setiap giliran.",
      en: "Heals 20 HP every turn.",
    },
    skills: [
      {
        name: "Obor Api",
        damage: 45,
        energyCost: 1,
        description: {
          id: "Dapatkan 1 energi.",
          en: "Gain 1 energy.",
        },
      },
    ],
    effect: {
      id: "Pasif Menyelidiki (+20 HP/giliran) • Obor Api (45 Damage): Dapatkan 1 energi.",
      en: "Passive Menyelidiki (+20 HP/turn) • Obor Api (45 Damage): Gain 1 energy.",
    },
    lore: {
      id: "Warga desa merasakan pencurian sedang terjadi di desa mereka, obor-obor api mulai menyala di malam hari.",
      en: "Warga desa merasakan pencurian sedang terjadi di desa mereka, obor-obor api mulai menyala di malam hari.",
    },
    roleTag: "Kartu Karakter • Wujud 2",
  },
  {
    id: "amukan-warga",
    code: "WG-03",
    name: "Amukan Warga",
    svgPath: "/cards/Warga%20Evo%203.svg",
    elementIcon: "/cards/Fire%20Element.svg",
    faction: "Warga",
    type: "Kartu Karakter",
    wujud: "Wujud 3",
    hp: 240,
    skills: [
      {
        name: "Balas Dendam",
        damage: 60,
        energyCost: 2,
        description: {
          id: "Damage serangan ini bertambah 30 ketika lawan berhasil mencuri energi di giliran ini.",
          en: "This attack deals +30 damage when the opponent successfully stole energy on this turn.",
        },
      },
      {
        name: "Serang Balik",
        damage: 30,
        energyCost: 1,
      },
    ],
    effect: {
      id: "Balas Dendam (60 Damage, +30 jika lawan mencuri energi) • Serang Balik (30 Damage).",
      en: "Balas Dendam (60 Damage, +30 if opponent stole energy) • Serang Balik (30 Damage).",
    },
    lore: {
      id: "Warga desa telah menemukan pelaku pencurian di desa mereka dan siap untuk menyerang pelaku tersebut.",
      en: "Warga desa telah menemukan pelaku pencurian di desa mereka dan siap untuk menyerang pelaku tersebut.",
    },
    roleTag: "Kartu Karakter • Wujud 3",
  },
  {
    id: "kucing-liar",
    code: "WG-04",
    name: "Kucing Liar",
    svgPath: "/cards/Kucing.svg",
    elementIcon: "/cards/Fire%20Element.svg",
    faction: "Warga",
    type: "Kartu Item",
    damage: 30,
    effect: {
      id: "Menyerang Mbok Sumi yang berada dalam Cadangan lawan sebanyak 30 damage.",
      en: "Attacks Mbok Sumi in the opponent's Reserve (Cadangan) for 30 damage.",
    },
    lore: {
      id: "Kucing liar yang tidak sengaja menyenggol lilin Mbok Sumi.",
      en: "Kucing liar yang tidak sengaja menyenggol lilin Mbok Sumi.",
    },
    roleTag: "Kartu Item • Sisi Warga",
  },
  {
    id: "purnama-jumat-legi",
    code: "WG-05",
    name: "Purnama Jumat Legi",
    svgPath: "/cards/Punarma.svg",
    elementIcon: "/cards/Fire%20Element.svg",
    faction: "Warga",
    type: "Kartu Item",
    damage: 50,
    effect: {
      id: "Menaikkan serangan Warga berikutnya sebanyak 50 damage. Kartu ini hanya dapat digunakan ketika Babi Ngepet berada di dalam slot aktif lawan.",
      en: "Increases the next Warga attack by 50 damage. Can only be used when Babi Ngepet is in the opponent's Active slot.",
    },
    lore: {
      id: "Malam jumat legi dimana Pak Karta menerima konsekuensi aksi pencuriannya.",
      en: "Malam jumat legi dimana Pak Karta menerima konsekuensi aksi pencuriannya.",
    },
    roleTag: "Kartu Item • Sisi Warga",
  },
];
