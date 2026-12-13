export type Locale = "id" | "en";

// Set to false to remove the English UI toggle and lock the entire site to Bahasa Indonesia.
export const ENABLE_LANGUAGE_TOGGLE = false;
export const DEFAULT_LOCALE: Locale = "id";

export interface Dictionary {
  nav: {
    home: string;
    cards: string;
    story: string;
    guide: string;
    demo: string;
    langLabel: string;
  };
  landing: {
    titleLine1: string;
    lead: string;
    purposeHeading: string;
    purposeSubheading: string;
    purposeCards: Array<{
      title: string;
      body: string;
    }>;
  };
  cardsPage: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allFactions: string;
    allTypes: string;
    showingCount: string;
    clearFilters: string;
    emptyStateTitle: string;
    emptyStateDesc: string;
    hpLabel: string;
    wujudLabel: string;
    passiveLabel: string;
    skillLabel: string;
    dmgLabel: string;
    effectLabel: string;
    loreLabel: string;
    roleLabel: string;
    closeModal: string;
    clickToInspect: string;
  };
  storyPage: {
    title: string;
  };
  guidePage: {
    title: string;
    subtitle: string;
    openPdfCta: string;
    openVideoCta: string;
    videoSectionTitle: string;
    videoSectionDesc: string;
    videoOpenTab: string;
  };
  demoPage: {
    title: string;
    subtitle: string;
    constraints: Array<{ label: string; value: string }>;
    boardPreviewTitle: string;
    opponentZone: string;
    activeArenaLabel: string;
    benchZoneLabel: string;
    playerHand: string;
    defaultDeckTitle: string;
    defaultDeckNote: string;
  };
  footer: {
    folkloreNote: string;
  };
}

export const DICTIONARY: Record<Locale, Dictionary> = {
  id: {
    nav: {
      home: "Beranda",
      cards: "Daftar Kartu",
      story: "Cerita",
      guide: "Panduan",
      demo: "Demo",
      langLabel: "Bahasa UI",
    },
    landing: {
      titleLine1: "KISATARA",
      lead: "KISATARA adalah game kartu dua pemain yang berdasarkan legenda Babi Ngepet. Satu sisi berjuang mencuri kekayaan dalam gelap. Sisi lainnya berjuang melindungi desa.",
      purposeHeading: "Untuk Apa KISATARA Dibuat?",
      purposeSubheading:
        "KISATARA dibuat untuk mengadaptasi cerita rakyat seperti Babi Ngepet untuk mengedukasi remaja mengenai bahaya perilaku ingin cepat kaya.",
      purposeCards: [
        {
          title: "Belajar Risiko Lewat Pengalaman",
          body: "Bukan sekadar nasihat atau edukasi satu arah yang membosankan, di sini pemain merasakan langsung dampak dari keputusan serakah di atas meja permainan. Setiap langkah melatih pemain berpikir panjang dan menimbang risiko serta konsekuensinya.",
        },
        {
          title: "Cerita Rakyat Dalam 3 Babak",
          body: "Kisah Pak Karta, Mbok Sumi, dan Warga Desa diadaptasi dengan struktur 3 babak Aristoteles melalui efek kartu, evolusi karakter, serta narasi langsung dari Game Master. Alur permainan pun terasa hidup dan pesan moral legenda Babi Ngepet tersampaikan lebih kuat.",
        },
        {
          title: "Visual Modern & Ramah Pemula",
          body: "Menggabungkan ilustrasi modern fantasy yang bervariasi dengan tata letak kartu yang rapi serta mekanik permainan yang sederhana. Dirancang agar remaja akhir mudah memahami aturan, seru dimainkan bersama, dan dekat dengan kultur TCG masa kini.",
        },
      ],
    },
    cardsPage: {
      title: "Daftar Kartu",
      subtitle:
        "Telusuri 10 kartu unik KISATARA (Kartu Karakter & Kartu Item dari Sisi Babi Ngepet dan Sisi Warga). Arahkan kursor untuk efek pop-up dan klik kartu untuk melihat detail ukuran penuh.",
      searchPlaceholder: "Cari nama kartu (mis. Babi Ngepet, Mbok Sumi, Warga, Kucing)…",
      allFactions: "Semua Sisi",
      allTypes: "Semua Jenis",
      showingCount: "Menampilkan kartu",
      clearFilters: "Atur Ulang Filter",
      emptyStateTitle: "Tidak ada kartu yang cocok",
      emptyStateDesc: "Coba kata kunci nama kartu lain atau atur ulang filter.",
      hpLabel: "HP (Darah)",
      wujudLabel: "Wujud",
      passiveLabel: "Skill Pasif",
      skillLabel: "Skill Serangan",
      dmgLabel: "Damage",
      effectLabel: "Deskripsi Skill & Efek",
      loreLabel: "Teks Cerita",
      roleLabel: "Jenis Kartu",
      closeModal: "Tutup (Esc)",
      clickToInspect: "Perbesar kartu",
    },
    storyPage: {
      title: "Babi Ngepet",
    },
    guidePage: {
      title: "Buku Aturan KISATARA",
      subtitle:
        "KISATARA adalah game kartu dua pemain yang berdasarkan legenda Babi Ngepet. Satu sisi berjuang mencuri kekayaan dalam gelap. Sisi lainnya berjuang melindungi desa.",
      openPdfCta: "Buka Buku Aturan KISATARA (PDF)",
      openVideoCta: "Buka Video Tutorial",
      videoSectionTitle: "Video Tutorial Pertarungan",
      videoSectionDesc:
        "Pelajari alur permainan, zona arena, dan cara menyerang KISATARA dalam video panduan singkat ini.",
      videoOpenTab: "Buka di Tab Baru",
    },
    demoPage: {
      title: "Demo Permainan Web (1 Pertandingan)",
      subtitle:
        "Ekspansi masa depan: simulasi pertandingan tunggal langsung di dalam website menggunakan dek bawaan tanpa pencatatan riwayat tanding.",
      constraints: [
        { label: "CAKUPAN MODE", value: "1 Pertandingan Selesai (Single Match)" },
        { label: "ATURAN DEK", value: "Dek Bawaan Tetap (Default Deck)" },
        { label: "PENYIMPANAN", value: "Tanpa Riwayat Pertandingan (Stateless)" },
      ],
      boardPreviewTitle: "Pratinjau Workspace Arena Pertandingan",
      opponentZone: "CADANGAN LAWAN • MBOK SUMI (50 HP) + TANGAN LAWAN",
      activeArenaLabel: "POSISI AKTIF PERTARUNGAN (1 VS 1)",
      benchZoneLabel: "CADANGAN & KOLAM ENERGI",
      playerHand: "TANGAN PEMAIN • DEK BAWAAN (TUMBAL ANAK, KUCING LIAR, PURNAMA)",
      defaultDeckTitle: "Komposisi Kartu Dek Bawaan Demo",
      defaultDeckNote: "Mode demo akan langsung memuat 10 kartu unik KISATARA untuk 1 babak permainan instan.",
    },
    footer: {
      folkloreNote: "Permainan kartu dua pemain berdasarkan legenda Babi Ngepet.",
    },
  },
  en: {
    nav: {
      home: "Home",
      cards: "Card List",
      story: "Lore",
      guide: "Rules",
      demo: "Demo",
      langLabel: "UI Language",
    },
    landing: {
      titleLine1: "KISATARA",
      lead: "KISATARA is a two-player card game based on the legend of Babi Ngepet. One side fights to steal wealth in the dark. The other side fights to protect the village.",
      purposeHeading: "What KISATARA Is Built For",
      purposeSubheading:
        "Bringing the Babi Ngepet legend to life in a tactical two-player card duel.",
      purposeCards: [
        {
          title: "Learning Risk Through Experience",
          body: "More than boring one-way advice or lectures, players directly feel the consequences of greedy decisions on the tabletop. Every move trains players to think ahead and weigh risks against their outcomes.",
        },
        {
          title: "Folklore Told in 3 Acts",
          body: "The story of Pak Karta, Mbok Sumi, and the villagers is adapted into an Aristotelian three-act structure through card effects, character evolution, and live Game Master narration—bringing the duel to life and sharpening the moral lesson of the Babi Ngepet legend.",
        },
        {
          title: "Modern Visuals & Beginner-Friendly",
          body: "Combining varied modern-fantasy illustrations with clean card layouts and straightforward mechanics. Designed so late teens can quickly grasp the rules, enjoy playing together, and feel right at home with modern TCG culture.",
        },
      ],
    },
    cardsPage: {
      title: "Card List",
      subtitle:
        "Browse all 10 unique KISATARA cards (Character Cards & Item Cards from the Babi Ngepet and Warga sides). Hover for a pop-up effect and click any card to inspect full details.",
      searchPlaceholder: "Search by card name (e.g. Babi Ngepet, Mbok Sumi, Warga, Kucing)…",
      allFactions: "All Sides",
      allTypes: "All Types",
      showingCount: "Showing cards",
      clearFilters: "Reset Filters",
      emptyStateTitle: "No matching cards found",
      emptyStateDesc: "Try another card name query or reset the filter.",
      hpLabel: "HP (Health)",
      wujudLabel: "Form (Wujud)",
      passiveLabel: "Passive Skill",
      skillLabel: "Attack Skill",
      dmgLabel: "Damage",
      effectLabel: "Skill & Effect Description",
      loreLabel: "Lore Text",
      roleLabel: "Card Type",
      closeModal: "Close (Esc)",
      clickToInspect: "Inspect card",
    },
    storyPage: {
      title: "Babi Ngepet",
    },
    guidePage: {
      title: "KISATARA Rulebook",
      subtitle:
        "KISATARA is a two-player card game based on the legend of Babi Ngepet. One side fights to steal wealth in the dark. The other side fights to protect the village.",
      openPdfCta: "Open KISATARA Rulebook (PDF)",
      openVideoCta: "Open Video Tutorial",
      videoSectionTitle: "Battle Tutorial Video",
      videoSectionDesc:
        "Learn the turn flow, arena zones, and how to attack in KISATARA in this short walkthrough.",
      videoOpenTab: "Open in New Tab",
    },
    demoPage: {
      title: "In-Browser Demo Game (1-Game Match)",
      subtitle:
        "Planned future expansion: an embedded 1-game playable match inside the website using a fixed default deck with no persistent battle records.",
      constraints: [
        { label: "MATCH SCOPE", value: "Single 1-Game Gameplay" },
        { label: "DECK RULES", value: "Pre-Built Default Deck Only" },
        { label: "PERSISTENCE", value: "Stateless • No Battle Records" },
      ],
      boardPreviewTitle: "Match Arena Workspace Preview",
      opponentZone: "OPPONENT RESERVE • MBOK SUMI (50 HP) + OPPONENT HAND",
      activeArenaLabel: "ACTIVE COMBAT POSITION (1 VS 1)",
      benchZoneLabel: "RESERVE & ENERGY POOL",
      playerHand: "PLAYER HAND • DEFAULT DECK (TUMBAL ANAK, KUCING LIAR, PURNAMA)",
      defaultDeckTitle: "Default Demo Deck Roster",
      defaultDeckNote: "When released, this mode loads the 10 core KISATARA cards directly for a single quick match.",
    },
    footer: {
      folkloreNote: "Two-player card game based on the legend of Babi Ngepet.",
    },
  },
};
