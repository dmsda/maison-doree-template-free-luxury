/*
JavaScript Document
Maison Dorée - Luxury Redesign + i18n + Technical SEO
*/

// ==========================================
// TRANSLATION ENGINE (i18n)
// ==========================================
const translations = {
    en: {
        seo_title: "Maison Dorée | Fine Gold Jewelry & High End Collections",
        seo_desc: "Discover Maison Dorée's exclusive handcrafted gold jewelry. Redefining modern luxury through the timeless medium of fine gold. Book your private viewing today.",
        
        alt_hero_1: "Lumiere Collection Fine Gold Ring",
        alt_hero_2: "Eternel Collection Gold Necklace",
        alt_hero_3: "Heritage Bridal Diamond Gold Ring",
        alt_feat_1: "Aurora Pendant 22K Yellow Gold Iconic Necklace",
        alt_story_1: "Master Artisan Goldsmith Crafting Fine Jewelry at Maison Dorée",
        alt_story_2: "Detailed Hand-Hammered Gold Jewelry Crafting",
        alt_col_1: "Bridal Collection Eternal Promise Jewelry",
        alt_col_2: "Eternel Collection Everyday Elegance Gold",
        alt_col_3: "Lumiere Collection Bold Statement Golden Rings",
        alt_col_4: "Heritage Archives Vintage Inspired Gold Pieces",
        alt_col_5: "Homme Collection Modern Mens Gold Jewelry",
        alt_craft: "Close Up of Fine Jewelry Hand-Forged Craftsmanship Finishing",

        nav_collections: "Collections",
        nav_heritage: "Heritage",
        nav_savoir: "Savoir-Faire",
        nav_atelier: "Atelier",
        nav_cta: "Book Consultation",
        
        hero_collection_title: "Lumière",
        hero_collection_sub: "The new signature collection",
        hero_eternel_title: "Éternel",
        hero_eternel_sub: "Timeless elegance in gold",
        hero_heritage_title: "Héritage",
        hero_heritage_sub: "Crafted for generations",
        hero_desc: "Redefining modern luxury through the timeless medium of fine gold. Each piece perfectly balances delicate symmetry with bold essence.",
        hero_action: "Explore Collection",
        scroll_text: "Discover",
        
        featured_badge: "Iconic",
        featured_label: "Featured Creation",
        featured_title: "Aurora Pendant",
        featured_desc: "Masterfully hand-hammered 22-karat gold captures the ethereal fluid movement of light. An unmistakable statement of sophisticated refinement.",
        spec_mat: "Material",
        spec_mat_val: "22K Yellow Gold",
        spec_weight: "Weight",
        spec_weight_val: "18.5g",
        featured_cta: "Inquire Availability",
        
        story_label: "Symphony of Gold",
        story_title_1: "A Legacy of",
        story_title_2: "Purity",
        story_p1: "Founded in the heart of the jewelry district in 1987, Maison Dorée remains a sanctuary of relentless perfection. Our artisans harness the intrinsic beauty of pure gold, transforming raw elements into profound statements.",
        story_quote: `"True luxury acts as a quiet companion to one's natural elegance, never shouting, only whispering."`,
        story_founder: "Master Goldsmith & Founder",
        
        col_header: "Collections",
        col_sub: "Curated masterpieces for the discerning.",
        col_cta: "View Full Lookbook",
        c1_title: "Bridal",
        c1_sub: "The Eternal Promise",
        c2_title: "Éternel",
        c2_sub: "Everyday Elegance",
        c3_title: "Lumière",
        c3_sub: "Bold Statements",
        c4_title: "Héritage",
        c4_sub: "The Archives",
        c5_title: "Homme",
        c5_sub: "Modern Masculinity",

        craft_label: "Savoir-Faire",
        craft_title_1: "The Art of",
        craft_title_2: "Alchemy",
        craft_list_1: "Ethically Sourced Elements",
        craft_list_2: "Generational Techniques",
        craft_list_3: "Hand-Forged Finish",
        craft_list_4: "Uncompromising Inspection",
        craft_cta: "Commission Bespoke",
        stat_1: "Years of Excellence",
        stat_2: "Master Artisans",

        test_label: "Client Privé",
        test_title_1: "Whispers of",
        test_title_2: "Perfection",
        test_quote: `"The profound understanding of weight, symmetry, and light separates Maison Dorée from mere jewelers. They are architects of gold."`,
        test_author_sub: "Exclusive Commission",

        contact_label: "Private Viewing",
        contact_title_1: "Enter The",
        contact_title_2: "Atelier",
        contact_boutique: "Boutique",
        contact_direct: "Direct",

        form_title: "Reserve an Appointment",
        form_name: "Name",
        form_email: "Client Email",
        form_inquiry: "Inquiry Details",
        form_placeholder: "Pieces of interest or bespoke vision...",
        form_submit: "Submit Request",

        foot_tagline_1: "Uncompromising quality.",
        foot_tagline_2: "Timeless execution.",
        foot_link1_header: "Collections",
        foot_link1_1: "Lumière",
        foot_link1_2: "Éternel",
        foot_link1_3: "Héritage",
        foot_link1_4: "Bridal",
        foot_link2_header: "Maison",
        foot_link2_3: "Journal",
        foot_link2_4: "Press",
        foot_link3_header: "Client Care",
        foot_link3_1: "Atelier Viewing",
        foot_link3_2: "Bespoke Design",
        foot_link3_3: "Care Guide",
        foot_copy: "© 2026 Maison Dorée. All rights reserved."
    },
    fr: {
        seo_title: "Maison Dorée | Haute Joaillerie & Collections en Or",
        seo_desc: "Découvrez l'exclusivité des créations en or de la Maison Dorée. Redéfinir le luxe moderne à travers ce métal intemporel. Prenez rendez-vous dès aujourd'hui.",
        
        alt_hero_1: "Bague en Or Fin Collection Lumière",
        alt_hero_2: "Collier en Or Collection Éternel",
        alt_hero_3: "Bague de Fiançailles en Diamant et Or Héritage",
        alt_feat_1: "Pendentif Aurora Collier Iconique en Or Jaune 22K",
        alt_story_1: "Maître Orfèvre Créant de la Haute Joaillerie",
        alt_story_2: "Détail de la Création de Bijoux en Or Martelé Main",
        alt_col_1: "Sélection Mariage Promesse Éternelle",
        alt_col_2: "Collection Éternel Or d'Élégance Quotidienne",
        alt_col_3: "Collection Lumière Bagues en Or Audacieuses",
        alt_col_4: "Archives Héritage Pièces Inspirées du Vintage",
        alt_col_5: "Collection Homme Bijoux en Or Masculins Modernes",
        alt_craft: "Gros Plan sur la Finition et le Savoir-faire Forgé Main",

        nav_collections: "Collections",
        nav_heritage: "Héritage",
        nav_savoir: "Savoir-Faire",
        nav_atelier: "Atelier",
        nav_cta: "Prendre Rendez-vous",
        
        hero_collection_title: "Lumière",
        hero_collection_sub: "La nouvelle collection signature",
        hero_eternel_title: "Éternel",
        hero_eternel_sub: "L'élégance intemporelle en or",
        hero_heritage_title: "Héritage",
        hero_heritage_sub: "Créé pour les générations",
        hero_desc: "Redéfinir le luxe moderne à travers ce métal intemporel qu'est l'or fin. Chaque pièce équilibre parfaitement symétrie délicate et essence audacieuse.",
        hero_action: "Explorer la Collection",
        scroll_text: "Découvrir",
        
        featured_badge: "Iconique",
        featured_label: "Création Mise en Avant",
        featured_title: "Pendentif Aurora",
        featured_desc: "L'or 22 carats martelé à la main capture le mouvement éthéré et fluide de la lumière. Une déclaration indéniable de raffinement.",
        spec_mat: "Matériau",
        spec_mat_val: "Or Jaune 22K",
        spec_weight: "Poids",
        spec_weight_val: "18.5g",
        featured_cta: "Demander la Disponibilité",
        
        story_label: "Symphonie d'Or",
        story_title_1: "Un Héritage de",
        story_title_2: "Pureté",
        story_p1: "Fondée au cœur du quartier des bijoutiers en 1987, la Maison Dorée reste un sanctuaire de perfection absolue. Nos artisans exploitent la beauté intrinsèque de l'or pur, transformant la matière brute en chefs-d'œuvre profonds.",
        story_quote: `"Le vrai luxe agit comme un compagnon discret à l'élégance naturelle, ne criant jamais, ne faisant que chuchoter."`,
        story_founder: "Maître Orfèvre & Fondateur",
        
        col_header: "Collections",
        col_sub: "Des chefs-d'œuvre sélectionnés pour les connaisseurs.",
        col_cta: "Voir le Lookbook Complet",
        c1_title: "Mariage",
        c1_sub: "La Promesse Éternelle",
        c2_title: "Éternel",
        c2_sub: "L'Élégance au Quotidien",
        c3_title: "Lumière",
        c3_sub: "Déclarations Audacieuses",
        c4_title: "Héritage",
        c4_sub: "Les Archives",
        c5_title: "Homme",
        c5_sub: "Masculinité Moderne",

        craft_label: "Savoir-Faire",
        craft_title_1: "L'Art de",
        craft_title_2: "l'Alchimie",
        craft_list_1: "Éléments d'Origine Éthique",
        craft_list_2: "Techniques Générationnelles",
        craft_list_3: "Finition Forgée à la Main",
        craft_list_4: "Inspection Intransigeante",
        craft_cta: "Commander sur Mesure",
        stat_1: "Années d'Excellence",
        stat_2: "Maîtres Artisans",

        test_label: "Client Privé",
        test_title_1: "Murmures de",
        test_title_2: "Perfection",
        test_quote: `"La compréhension profonde du poids, de la symétrie et de la lumière sépare la Maison Dorée de simples bijoutiers. Ce sont des architectes de l'or."`,
        test_author_sub: "Commission Exclusive",

        contact_label: "Visite Privée",
        contact_title_1: "Entrez dans",
        contact_title_2: "l'Atelier",
        contact_boutique: "Boutique",
        contact_direct: "Direct",

        form_title: "Réserver un Rendez-vous",
        form_name: "Nom",
        form_email: "Email du Client",
        form_inquiry: "Détails de la Demande",
        form_placeholder: "Pièces qui vous intéressent ou vision sur mesure...",
        form_submit: "Soumettre",

        foot_tagline_1: "Qualité intransigeante.",
        foot_tagline_2: "Exécution intemporelle.",
        foot_link1_header: "Collections",
        foot_link1_1: "Lumière",
        foot_link1_2: "Éternel",
        foot_link1_3: "Héritage",
        foot_link1_4: "Mariage",
        foot_link2_header: "Maison",
        foot_link2_3: "Journal",
        foot_link2_4: "Presse",
        foot_link3_header: "Service Client",
        foot_link3_1: "Visite de l'Atelier",
        foot_link3_2: "Création Sur Mesure",
        foot_link3_3: "Guide d'Entretien",
        foot_copy: "© 2026 Maison Dorée. Tous droits réservés."
    },
    zh: {
        seo_title: "Maison Dorée | 顶级纯金珠宝与高端典藏系列",
        seo_desc: "探索 Maison Dorée 独家手工打造的纯金珠宝。通过纯金这一永恒的材质重新定义现代奢华。立即预约您的专属私人品鉴。",
        
        alt_hero_1: "Lumiere 典藏系列纯金戒指",
        alt_hero_2: "Eternel 典藏系列黄金项链",
        alt_hero_3: "Heritage 传承系列婚礼钻石金戒指",
        alt_feat_1: "Aurora 极光 22K 黄金标志性吊坠",
        alt_story_1: "Maison Dorée 艺术大师精工制作高级珠宝",
        alt_story_2: "手工捶打金饰工艺细节特写",
        alt_col_1: "婚礼系列 永恒承诺的珠宝",
        alt_col_2: "Eternel 系列 日常优雅黄金",
        alt_col_3: "Lumiere 系列 大胆风格金戒指",
        alt_col_4: "Heritage 传承档案 经典复古风格金饰",
        alt_col_5: "Homme 系列 现代男士纯金首饰",
        alt_craft: "高级珠宝手工锻造与修饰工艺特写",

        nav_collections: "典藏",
        nav_heritage: "传承",
        nav_savoir: "精湛工艺",
        nav_atelier: "工坊",
        nav_cta: "预约咨询",
        
        hero_collection_title: "光芒 (Lumière)",
        hero_collection_sub: "全新标志性组合",
        hero_eternel_title: "永恒 (Éternel)",
        hero_eternel_sub: "黄金的永恒优雅",
        hero_heritage_title: "传承 (Héritage)",
        hero_heritage_sub: "世代传承之作",
        hero_desc: "通过纯金这一永恒的材质重新定义现代奢华。每件作品在精致对称与大胆本色之间达到完美平衡。",
        hero_action: "探索典藏",
        scroll_text: "发现",
        
        featured_badge: "标志之作",
        featured_label: "主打单品",
        featured_title: "极光吊坠",
        featured_desc: "22K纯金通过大师级手工敲击，完美捕捉光线空灵的流动感。展现别具一格的精致与品味。",
        spec_mat: "材质",
        spec_mat_val: "22K 黄金",
        spec_weight: "重量",
        spec_weight_val: "18.5克",
        featured_cta: "查询库存",
        
        story_label: "黄金交响曲",
        story_title_1: "纯粹的",
        story_title_2: "传承",
        story_p1: "Maison Dorée 于1987年在珠宝区的中心地带创立，始终是不懈追求完美的殿堂。我们的工匠驾驭纯金的内在美，将原始元素化作深刻的宣言。",
        story_quote: `"真正的奢华是自然优雅的静默伴侣，从不喧哗，只作低语。"`,
        story_founder: "艺术总监与创始人",
        
        col_header: "典藏组合",
        col_sub: "为眼光独到者准备的惊世之作.",
        col_cta: "查看完整目录",
        c1_title: "新娘",
        c1_sub: "永恒的承诺",
        c2_title: "永恒",
        c2_sub: "日常优雅",
        c3_title: "光芒",
        c3_sub: "大胆宣言",
        c4_title: "传承",
        c4_sub: "百年档案",
        c5_title: "男士",
        c5_sub: "现代阳刚",

        craft_label: "精湛工艺",
        craft_title_1: "无尽的",
        craft_title_2: "工匠炼金术",
        craft_list_1: "合乎道德的原材料",
        craft_list_2: "世代相传的技术",
        craft_list_3: "手工锻造表面",
        craft_list_4: "严格无妥协的质量检查",
        craft_cta: "定制委托",
        stat_1: "卓越岁月",
        stat_2: "工艺大师",

        test_label: "私人客户",
        test_title_1: "完美的",
        test_title_2: "低语",
        test_quote: `"对重量、对称性和光线的深刻理解使 Maison Dorée 脱颖而出，他们不是单纯的珠宝商，而是黄金建筑师。"`,
        test_author_sub: "专属委托",

        contact_label: "尊享品鉴",
        contact_title_1: "步入",
        contact_title_2: "私人工坊",
        contact_boutique: "精品店",
        contact_direct: "直线联系",

        form_title: "预约品鉴",
        form_name: "姓名",
        form_email: "客户邮箱",
        form_inquiry: "咨询详情",
        form_placeholder: "您感兴的单品或定制愿景...",
        form_submit: "提交请求",

        foot_tagline_1: "品质绝不妥协。",
        foot_tagline_2: "跨越时间的执行力。",
        foot_link1_header: "典藏",
        foot_link1_1: "光芒 (Lumière)",
        foot_link1_2: "永恒 (Éternel)",
        foot_link1_3: "传承 (Héritage)",
        foot_link1_4: "新娘",
        foot_link2_header: "品牌",
        foot_link2_3: "期刊",
        foot_link2_4: "媒体",
        foot_link3_header: "客户关怀",
        foot_link3_1: "工坊品鉴",
        foot_link3_2: "高级定制",
        foot_link3_3: "保养指南",
        foot_copy: "© 2026 Maison Dorée. 保留所有权利."
    },
    id: {
        seo_title: "Maison Dorée | Perhiasan Emas Murni & Koleksi Eksklusif",
        seo_desc: "Eksplorasi koleksi perhiasan emas hasil buatan tangan di Maison Dorée. Mendefinisikan ulang kemewahan modern lewat kreasi emas. Pesan layanan kunjungan privat Anda.",
        
        alt_hero_1: "Cincin Emas Murni Koleksi Lumiere",
        alt_hero_2: "Kalung Emas Koleksi Eternel",
        alt_hero_3: "Cincin Emas Berlian Pengantin Heritage",
        alt_feat_1: "Liontin Ikonik Aurora Emas Kuning 22K",
        alt_story_1: "Master Artisan Sedang Merakit Perhiasan Fine Jewelry",
        alt_story_2: "Detail Ketokan Tangan Tempa Pada Perhiasan Emas",
        alt_col_1: "Koleksi Pernikahan Perhiasan Janji Abadi",
        alt_col_2: "Koleksi Eternel Emas Keanggunan Harian",
        alt_col_3: "Koleksi Lumiere Cincin Emas Mewah",
        alt_col_4: "Arsip Heritage Desain Emas Klasik Vintage",
        alt_col_5: "Koleksi Homme Perhiasan Emas Modern Pria",
        alt_craft: "Tampilan Dekat Proses Tempa Tangan Finishing Jewelry",

        nav_collections: "Koleksi",
        nav_heritage: "Warisan",
        nav_savoir: "Savoir-Faire",
        nav_atelier: "Atelier",
        nav_cta: "Jadwalkan Konsultasi",
        
        hero_collection_title: "Lumière",
        hero_collection_sub: "Koleksi terbaru andalan kami",
        hero_eternel_title: "Éternel",
        hero_eternel_sub: "Keanggunan emas abadi",
        hero_heritage_title: "Héritage",
        hero_heritage_sub: "Dibuat untuk lintasan generasi",
        hero_desc: "Mendefinisikan ulang kemewahan modern melalui emas murni yang abadi. Setiap desain menyeimbangkan simetri yang halus dengan karakter yang tegas.",
        hero_action: "Eksplorasi Koleksi",
        scroll_text: "Temukan",
        
        featured_badge: "Ikonik",
        featured_label: "Karya Unggulan",
        featured_title: "Liontin Aurora",
        featured_desc: "Emas 22 karat yang ditempa ahli secara manual menangkap pergerakan cahaya yang halus dan memukau. Ketegasan estetika kemewahan tingkat tinggi yang tak terbantahkan.",
        spec_mat: "Material",
        spec_mat_val: "Emas Kuning 22K",
        spec_weight: "Berat",
        spec_weight_val: "18.5g",
        featured_cta: "Cek Ketersediaan",
        
        story_label: "Simfoni Emas",
        story_title_1: "Warisan",
        story_title_2: "Kemurnian",
        story_p1: "Didirikan di jantung distrik perhiasan pada tahun 1987, Maison Dorée tetap menjadi tempat perlindungan bagi kesempurnaan. Para pengrajin kami memanfaatkan keindahan intrinsik emas murni, mengubah elemen mentah menjadi bentuk berekspresi.",
        story_quote: `"Kemewahan sejati adalah pendamping damai bagi keanggunan alami, ia tidak pernah berteriak, hanya berbisik."`,
        story_founder: "Master Goldsmith & Pendiri",
        
        col_header: "Koleksi",
        col_sub: "Karya agung kuratorial khusus bagi mereka yang mengerti seni.",
        col_cta: "Lihat Buku Koleksi",
        c1_title: "Pernikahan",
        c1_sub: "Janji Suci",
        c2_title: "Éternel",
        c2_sub: "Keanggunan Harian",
        c3_title: "Lumière",
        c3_sub: "Simbol Ketegasan",
        c4_title: "Héritage",
        c4_sub: "Arsip Bersejarah",
        c5_title: "Pria",
        c5_sub: "Maskulinitas Modern",

        craft_label: "Savoir-Faire",
        craft_title_1: "Seni dari",
        craft_title_2: "Alkimia",
        craft_list_1: "Elemen Bersumber Etis",
        craft_list_2: "Teknik Turun Temurun",
        craft_list_3: "Hasil Tempa Tangan",
        craft_list_4: "Inspeksi Tanpa Kompromi",
        craft_cta: "Pesan Desain Khusus",
        stat_1: "Tahun Keunggulan",
        stat_2: "Master Artisan",

        test_label: "Klien Privat",
        test_title_1: "Bisikan dari",
        test_title_2: "Kesempurnaan",
        test_quote: `"Pemahaman mendalam tentang berat, simetri, dan cahaya memisahkan Maison Dorée dari pembuat perhiasan biasa. Mereka adalah arsitek emas."`,
        test_author_sub: "Komisi Eksklusif",

        contact_label: "Layanan Privat",
        contact_title_1: "Masuki Ruang",
        contact_title_2: "Atelier",
        contact_boutique: "Butik",
        contact_direct: "Kontak Langsung",

        form_title: "Reservasi Perjanjian",
        form_name: "Nama Jelas",
        form_email: "Email Klien",
        form_inquiry: "Detail Permintaan",
        form_placeholder: "Koleksi yang menarik minat Anda atau rencana desain khusus...",
        form_submit: "Kirim Permintaan",

        foot_tagline_1: "Kualitas tanpa kompromi.",
        foot_tagline_2: "Eksekusi yang melintasi waktu.",
        foot_link1_header: "Koleksi",
        foot_link1_1: "Lumière",
        foot_link1_2: "Éternel",
        foot_link1_3: "Héritage",
        foot_link1_4: "Bridal",
        foot_link2_header: "Maison",
        foot_link2_3: "Jurnal",
        foot_link2_4: "Pers",
        foot_link3_header: "Layanan Klien",
        foot_link3_1: "Kunjungan Atelier",
        foot_link3_2: "Desain Privat",
        foot_link3_3: "Panduan Perawatan",
        foot_copy: "© 2026 Maison Dorée. Hak Cipta Dilindungi."
    }
};

let currentLang = 'en';

// Detect or Load language
function initLanguage() {
    const savedLang = localStorage.getItem('maison_lang');
    if (savedLang && translations[savedLang]) {
        currentLang = savedLang;
    } else {
        const browserLang = navigator.language.slice(0, 2).toLowerCase();
        if (translations[browserLang]) {
            currentLang = browserLang;
        }
    }
    applyLanguage(currentLang);
}

// Update DOM elements based on translations dict
function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('maison_lang', lang);
    document.documentElement.lang = lang;
    
    // Update active state in drop downs
    document.querySelectorAll('[data-lang]').forEach(btn => {
        btn.classList.toggle('active-lang', btn.dataset.lang === lang);
    });
    
    // Update the main toggle button text logically
    const toggleBtn = document.getElementById('langToggleMain');
    if(toggleBtn) {
        toggleBtn.textContent = lang.toUpperCase(); 
        if(lang === 'zh') toggleBtn.textContent = '中文';
    }

    // Apply translations
    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            el.innerHTML = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        if (dict[key]) {
            el.placeholder = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const key = el.getAttribute('data-i18n-alt');
        if (dict[key]) {
            el.alt = dict[key];
        }
    });

    // Dynamic SEO Metadata Updates
    if (dict.seo_title) {
        document.title = dict.seo_title;
        const ogTitle = document.getElementById('og_title');
        if(ogTitle) ogTitle.content = dict.seo_title;
    }
    if (dict.seo_desc) {
        const metaDesc = document.getElementById('seo_desc');
        const ogDesc = document.getElementById('og_desc');
        if(metaDesc) metaDesc.content = dict.seo_desc;
        if(ogDesc) ogDesc.content = dict.seo_desc;
    }

    // Refresh current heroic active slide text dynamically using keys
    const activeSlide = document.querySelector('.hero-slide.active');
    if(activeSlide) {
        const titleKey = activeSlide.dataset.titleKey;
        const subKey = activeSlide.dataset.subKey;
        
        const heroTitle = document.getElementById('heroTitle');
        const heroSubtitle = document.getElementById('heroSubtitle');
        
        if(heroTitle && dict[titleKey]) {
            heroTitle.innerHTML = `<em data-i18n="${titleKey}">${dict[titleKey]}</em>`;
        }
        if(heroSubtitle && dict[subKey]) {
            heroSubtitle.textContent = dict[subKey];
            heroSubtitle.setAttribute('data-i18n', subKey);
        }
    }
}

// Language Switcher Dropdown UI Logic
const langSwitcherWrapper = document.querySelector('.lang-switcher');
const langToggleBtn = document.getElementById('langToggleMain');

if(langToggleBtn && langSwitcherWrapper) {
    langToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langSwitcherWrapper.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!langSwitcherWrapper.contains(e.target)) {
            langSwitcherWrapper.classList.remove('active');
        }
    });
}

// Listen to language switcher clicks
document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        applyLanguage(e.target.dataset.lang);
        
        // Close desktop dropdown
        if(langSwitcherWrapper) {
            langSwitcherWrapper.classList.remove('active');
        }

        // If mobile nav, close on selection
        if(mobileNav && mobileNav.classList.contains('active')) {
            toggleMobileNav();
        }
    });
});

// Run Init
document.addEventListener('DOMContentLoaded', initLanguage);


// ==========================================
// SCROLL, NAV & UI INTERACTIONS
// ==========================================

// Header scroll effect & Glassmorphism
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
   if (window.scrollY > 50) {
      header.classList.add('scrolled');
   } else {
      header.classList.remove('scrolled');
   }
});

// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

function toggleMobileNav() {
    const isActive = mobileNav.classList.contains('active');
    
    if (isActive) {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset toggle button animation
        menuToggle.children[0].style.transform = 'none';
        menuToggle.children[1].style.transform = 'none';
        menuToggle.children[1].style.opacity = '1';
    } else {
        mobileNav.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animate toggle button into an X
        menuToggle.children[0].style.transform = 'translateY(3.5px) rotate(45deg)';
        menuToggle.children[1].style.transform = 'translateY(-3.5px) rotate(-45deg)';
    }
}

menuToggle.addEventListener('click', toggleMobileNav);

mobileNavLinks.forEach(link => {
   link.addEventListener('click', () => {
       if (mobileNav.classList.contains('active')) {
           toggleMobileNav();
       }
   });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
   anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      if (href === '#') {
         window.scrollTo({
            top: 0,
            behavior: 'smooth'
         });
         return;
      }
      const target = document.querySelector(href);
      if (target) {
         const headerHeight = header.offsetHeight;
         const targetPosition = target.offsetTop - headerHeight;
         window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
         });
      }
   });
});

// Hero image & Text slideshow
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

function changeSlide() {
   slides[currentSlide].classList.remove('active');
   currentSlide = (currentSlide + 1) % slides.length;

   const heroTitle = document.getElementById('heroTitle');
   const heroSubtitle = document.getElementById('heroSubtitle');

   // Fade out text
   if(heroTitle) heroTitle.style.opacity = '0';
   if(heroSubtitle) heroSubtitle.style.opacity = '0';

   setTimeout(() => {
      const activeSlide = slides[currentSlide];
      const titleKey = activeSlide.dataset.titleKey;
      const subKey = activeSlide.dataset.subKey;
      const dict = translations[currentLang];
      
      if(heroTitle && dict[titleKey]) {
          heroTitle.innerHTML = `<em data-i18n="${titleKey}">${dict[titleKey]}</em>`;
          heroTitle.style.opacity = '1';
      }
      
      if(heroSubtitle && dict[subKey]) {
          heroSubtitle.textContent = dict[subKey];
          heroSubtitle.setAttribute('data-i18n', subKey);
          heroSubtitle.style.opacity = '1';
      }
   }, 600);

   slides[currentSlide].classList.add('active');
}

setInterval(changeSlide, 5000);

// Form submission
const form = document.getElementById('appointmentForm');
if(form) {
    form.addEventListener('submit', function (e) {
       e.preventDefault();
       alert('Thank you for your interest. A Maison Dorée specialist will contact you privately within 24 hours to schedule your viewing.');
       form.reset();
    });
}

// Intersection Observer for slow, luxurious reveal animations
const observerOptions = {
   threshold: 0.15,
   rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
   entries.forEach(entry => {
      if (entry.isIntersecting) {
         entry.target.classList.add('in-view');
         // Stop observing once animated
         observer.unobserve(entry.target);
      }
   });
}, observerOptions);

// Observe all fade-up elements
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-up-element').forEach((el, index) => {
        // Add staggered delay to hero elements since they are already in view
        if(el.closest('.hero-content')) {
            el.style.transitionDelay = `${index * 0.2}s`;
            // Trigger immediately for hero
            setTimeout(() => {
                el.classList.add('in-view');
            }, 100);
        } else {
            observer.observe(el);
        }
    });
});