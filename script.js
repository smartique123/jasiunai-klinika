const SUPABASE_URL = "https://ntbfsioxvkbbnazrktuf.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ZLxD4mYVDaiuL3WLtpTEXw_JR9rhgXj";

const sb = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

const STORAGE_KEY = "jasiunu_klinika_cloud_cache_v1";
const LANG_KEY = "jasiunu_klinika_lang";
const WINTER_THEME_ENABLED = true; // Поставьте false после праздников, чтобы выключить зимний дизайн

const DEFAULT_DATA = {
  doctors: [
    {
      id: "d1",
      name: "Šeimos gydytojas",
      role: "Suaugusiųjų ir vaikų konsultacijos, e.receptai, siuntimai",
      hours: "I–V: 07:00 – 18:00",
      vacation: "",
      workingToday: true,
      todayShift: "07:00 – 18:00",
      todayNote: "Pirminė asmens sveikatos priežiūra, profilaktika, pažymos."
    },
    {
      id: "d2",
      name: "Medicinos gydytojas",
      role: "Pirminės sveikatos priežiūros konsultacijos",
      hours: "Pagal grafiką • Tel. +370 667 25724",
      vacation: "",
      workingToday: true,
      todayShift: "Pagal grafiką",
      todayNote: "Konsultacijos ir sveikatos patikrinimai."
    },
    {
      id: "d3",
      name: "Vaikų ligų gydytojas",
      role: "Kūdikių ir vaikų konsultacijos, profilaktika, skiepai",
      hours: "Pagal grafiką • Tel. +370 667 25724",
      vacation: "",
      workingToday: true,
      todayShift: "Pagal grafiką",
      todayNote: "Vaikų ligų diagnostika, gydymas ir skiepų planas."
    },
    {
      id: "d4",
      name: "Akušeris ginekologas",
      role: "Moterų sveikatos priežiūra ir profilaktiniai patikrinimai",
      hours: "Pagal grafiką • Tel. +370 667 25724",
      vacation: "",
      workingToday: true,
      todayShift: "Pagal grafiką",
      todayNote: "Registracija konsultacijai tel. +370 667 25724."
    },
    {
      id: "d5",
      name: "Bendrosios praktikos slaugytojai",
      role: "Procedūrų kabinetas • Kraujo tyrimai, lašinės, EKG, skiepai, perrišimai",
      hours: "I–V 07:00 – 18:00, VI 08:00 – 11:00",
      vacation: "",
      workingToday: true,
      todayShift: "I–V 07:00 – 18:00, VI 08:00 – 11:00",
      todayNote: "Procedūrų kabinetas šeštadieniais dirba 08:00–11:00. Medicina Practica tyrimai, EKG, Holteris 24 val."
    },
    {
      id: "d6",
      name: "Bendrosios praktikos slaugytojų padėjėjos",
      role: "Slaugos pagalba, procedūrų paruošimas ir pacientų priežiūra",
      hours: "I–V 07:00 – 18:00, VI 08:00 – 11:00",
      vacation: "",
      workingToday: true,
      todayShift: "I–V 07:00 – 18:00, VI 08:00 – 11:00",
      todayNote: "Pagalba procedūrų kabinete (VI 08:00–11:00) ir slaugos paslaugos."
    },
    {
      id: "d7",
      name: "Chirurgas ir echoskopuotojas (vidaus pilvo organų)",
      role: "Vidaus pilvo organų echoskopija, chirurginės konsultacijos, žaizdų priežiūra",
      hours: "Pagal grafiką • Tel. +370 667 25724",
      vacation: "",
      workingToday: true,
      todayShift: "Pagal grafiką",
      todayNote: "Vidaus pilvo organų echoskopija ir chirurginės konsultacijos."
    },
    {
      id: "d8",
      name: "Ergoterapeutas",
      role: "Funkcinių gebėjimų atkūrimas ir lavinimas",
      hours: "Pagal grafiką • Tel. +370 667 25724",
      vacation: "",
      workingToday: true,
      todayShift: "Pagal grafiką",
      todayNote: "Ergoterapijos užsiėmimai ir konsultacijos."
    },
    {
      id: "d9",
      name: "Kineziterapeutas",
      role: "Judamojo aparato reabilitacija ir gydomoji mankšta",
      hours: "Pagal grafiką • Tel. +370 667 25724",
      vacation: "",
      workingToday: true,
      todayShift: "Pagal grafiką",
      todayNote: "Individualios kineziterapijos konsultacijos."
    },
    {
      id: "d10",
      name: "Neurologas",
      role: "Nervų sistemos ligų diagnostika ir gydymas",
      hours: "Pagal grafiką • Tel. +370 667 25724",
      vacation: "",
      workingToday: true,
      todayShift: "Pagal grafiką",
      todayNote: "Registracija telefonu +370 667 25724."
    },
    {
      id: "d11",
      name: "Oftalmologas",
      role: "Akių ligų diagnostika ir regėjimo patikra",
      hours: "Pagal grafiką • Tel. +370 667 25724",
      vacation: "",
      workingToday: true,
      todayShift: "Pagal grafiką",
      todayNote: "Registracija telefonu +370 667 25724."
    },
    {
      id: "d12",
      name: "Socialinis darbuotojas",
      role: "Socialinė pagalba, konsultavimas ir dokumentų tvarkymas",
      hours: "Pagal grafiką • Tel. +370 667 25724",
      vacation: "",
      workingToday: true,
      todayShift: "Pagal grafiką",
      todayNote: "Pagalba pacientams ir jų šeimoms socialiniais klausimais."
    }
  ],
  posts: [
    {
      id: "p1",
      category: "Aktualijos",
      pinned: true,
      date: "2026-12-09",
      author: "Klinikos administracija",
      translations: {
        lt: {
          title: "Laboratoriniai kraujo tyrimai (Medicina Practica) ir greitieji testai",
          body: "Klinikoje atliekami biocheminiai, bendrieji, mikrobiologiniai, alergenų, genetiniai, infekcijų sukėlėjų DNR ir hormonų tyrimai (laboratorija Medicina Practica), taip pat greitieji testai (D-dimerai, Troponinas, SARS-CoV-2, Grip A+B, RSV Ag, Streptokokas A, Enterovirusas). Procedūrų kabinetas VI dirba 08:00–11:00. Tel. +370 667 25724."
        },
        ru: {
          title: "Лабораторные анализы крови (Medicina Practica) и экспресс-тесты",
          body: "В клинике выполняются биохимические, общие, микробиологические, аллергенные, генетические, ДНК-инфекций и гормональные анализы (Medicina Practica), а также экспресс-тесты. Процедурный кабинет в субботу работает 08:00–11:00. Тел. +370 667 25724."
        },
        pl: {
          title: "Badania laboratoryjne krwi (Medicina Practica) i szybkie testy",
          body: "W klinice wykonywane są badania biochemiczne, ogólne, mikrobiologiczne, alergenowe, genetyczne, DNA infekcji i hormonalne (Medicina Practica) oraz szybkie testy. Gabinet zabiegowy w soboty czynny 08:00–11:00. Tel. +370 667 25724."
        },
        en: {
          title: "Laboratory Blood Tests (Medicina Practica) & Rapid Diagnostic Tests",
          body: "We perform biochemical, general, microbiological, allergen, genetic, infectious DNA, and hormone tests (Medicina Practica), plus rapid tests. Procedure room Saturday hours: 08:00–11:00. Call +370 667 25724."
        }
      }
    },
    {
      id: "p2",
      category: "Skiepai",
      pinned: false,
      date: "2026-12-05",
      author: "Klinikos administracija",
      translations: {
        lt: {
          title: "Skiepai vaikams ir suaugusiems bei skiepų paso išdavimas",
          body: "Klinikoje skiepijame nuo erkinio encefalito (Ticovac 0,25 ml / 0,5 ml), meningokoko B (Bexsero), hepatito B (Engerix-B), MMR (Mmr Waxpro), pasiutligės (Verorab), ŽPV (Gardasil-9), difterijos/stabligės/kokliušo (Adacel, Pentaxim, Imovax Td), rotaviruso (Rotateq), pneumokoko (Prevenar20) ir gripo (Vaxigrip)."
        },
        ru: {
          title: "Вакцинация детей и взрослых и выдача прививочного паспорта",
          body: "В клинике проводится вакцинация от клещевого энцефалита (Ticovac), менингококка B (Bexsero), гепатита B (Engerix-B), КПК (Mmr Waxpro), бешенства (Verorab), ВПЧ (Gardasil-9), дифтерии/столбняка/коклюша (Adacel, Pentaxim, Imovax Td), ротавируса (Rotateq), пневмококка (Prevenar20) и гриппа (Vaxigrip)."
        },
        pl: {
          title: "Szczepienia dla dzieci i dorosłych oraz wydawanie paszportu szczepień",
          body: "Szczepimy przeciwko kleszczowemu zapaleniu mózgu (Ticovac), meningokokom B (Bexsero), WZW B (Engerix-B), MMR (Mmr Waxpro), wściekliźnie (Verorab), HPV (Gardasil-9), błonicy/tężcowi/krztuścowi (Adacel, Pentaxim, Imovax Td), rotawirusom (Rotateq), pneumokokom (Prevenar20) i grypie (Vaxigrip)."
        },
        en: {
          title: "Child & Adult Vaccinations and Vaccination Passport Issuance",
          body: "We offer vaccines against tick-borne encephalitis (Ticovac), meningococcal B (Bexsero), hepatitis B (Engerix-B), MMR (Mmr Waxpro), rabies (Verorab), HPV (Gardasil-9), DTaP/Td (Adacel, Pentaxim, Imovax Td), rotavirus (Rotateq), pneumococcal (Prevenar20), and flu (Vaxigrip)."
        }
      }
    }
  ],
  urgentNotice: {
    active: true,
    type: "urgent",
    popupOnOpen: false,
    updatedAt: "2026-12-09 09:00",
    updatedBy: "Administracija",
    translations: {
      lt: {
        title: "Registracija ir informacija telefonu +370 667 25724",
        body: "Klinikos darbo laikas: I–V 07:00–18:00, VI 08:00–14:00 (procedūrų kabinetas VI 08:00–11:00), VII Nedirbame. Ne darbo metu kreipkitės į VšĮ Šalčininkų ligoninę (+370 38051434) arba tel. 113."
      },
      ru: {
        title: "Запись и информация по телефону +370 667 25724",
        body: "Часы работы клиники: Пн–Пт 07:00–18:00, Сб 08:00–14:00 (процедурный кабинет Сб 08:00–11:00), Вс закрыто. В нерабочее время: VšĮ Šalčininkų ligoninė (+370 38051434) или 113."
      },
      pl: {
        title: "Rejestracja i informacja pod nr +370 667 25724",
        body: "Godziny pracy kliniki: Pon–Pt 07:00–18:00, Sob 08:00–14:00 (gabinet zabiegowy Sob 08:00–11:00), Nd nieczynne. Poza godzinami: VšĮ Šalčininkų ligoninė (+370 38051434) lub 113."
      },
      en: {
        title: "Appointments & Information at +370 667 25724",
        body: "Clinic hours: Mon–Fri 07:00–18:00, Sat 08:00–14:00 (procedure room Sat 08:00–11:00), Sun closed. After hours: Šalčininkai Hospital (+370 38051434) or 113."
      }
    }
  },
  inquiries: []
};

const I18N = {
  lt: {
    top_addr: "Saulėtoji g. 29-2, Jašiūnai, Lietuva",
    brand_sub: "Pirminė sveikatos priežiūra",
    nav_home: "Pradžia",
    nav_services_doctors: "Paslaugos ir gydytojai",
    nav_patients: "Pacientams",
    nav_contacts: "Kontaktai",
    btn_staff_login: "Darbuotojams",
    btn_call_reg: "📞 Tel. +370 667 25724",
    btn_contacts_link: "Darbo laikas ir adresas",
    hero_eyebrow: "UAB Jašiūnų Šeimos Klinika • Saulėtoji g. 29-2",
    hero_title: "Rūpestinga šeimos medicinos ir specialistų priežiūra suaugusiems ir vaikams",
    hero_desc: "UAB „Jašiūnų Šeimos Klinika“ teikia nemokamas PSDF lėšomis apmokamas pirminės sveikatos priežiūros paslaugas prisirašiusiems pacientams, specialistų konsultacijas, laboratorinius tyrimus (Medicina Practica) ir skiepus.",
    stat_hours: "Klinika: I–V 07:00–18:00, VI 08:00–14:00 (Procedūrų kab. VI 08:00–11:00)",
    stat_psdf_title: "Nemokamas prisirašymas",
    stat_psdf_desc: "PSDF finansuojamos paslaugos prisirašiusiems",
    stat_kids_title: "Suaugusiems ir vaikams",
    stat_kids_desc: "Šeimos gydytojai, pediatras, specialistai ir skiepai",
    photo_badge: "UAB Jašiūnų Šeimos Klinika • Saulėtoji g. 29-2",
    photo_cap_title: "Jauki ir moderni klinika Jašiūnuose",
    photo_cap_sub: "Saulėtoji g. 29-2 • Šeimos gydytojas, pediatras ir specialistai",
    sat_badge: "Šeštadieniais: klinika 08:00–14:00",
    today_title: "Kas šiandien dirba klinikoje",
    today_sub: "Šiandien pacientus priimantys gydytojai, specialistai ir slaugos personalas.",
    why_kicker: "Mūsų privalumai",
    why_title: "Kodėl pacientai renkasi UAB Jašiūnų Šeimos Kliniką",
    why_sub: "Platus specialistų ratas, Medicina Practica laboratoriniai kraujo tyrimai, skiepai vaikams ir suaugusiems bei dėmesys kiekvienam pacientui.",
    why_1_t: "Nemokamas prisirašymas ir PSDF priežiūra",
    why_1_d: "Prisirašius prie klinikos galėsite registruotis pas šeimos gydytoją, gauti konsultacijas, prevencinius patikrinimus ir siuntimus pas specialistus nemokamai.",
    why_2_t: "Medicina Practica kraujo tyrimai",
    why_2_d: "Biocheminiai, bendrieji, mikrobiologiniai, alergenų, genetiniai, infekcijų sukėlėjų DNR ir hormonų tyrimai bei greitieji testai.",
    why_3_t: "Plati klinikos specialistų komanda",
    why_3_d: "Šeimos ir medicinos gydytojai, vaikų ligų gydytojas, akušeris ginekologas, chirurgas echoskopuotojas, neurologas, oftalmologas, kineziterapeutas, ergoterapeutas ir soc. darbuotojas.",
    why_4_t: "Skiepai vaikams ir suaugusiems",
    why_4_d: "Platus vakcinų pasirinkimas nuo erkinio encefalito, meningokoko B, ŽPV, pneumokoko, gripo, rotaviruso ir kt. bei skiepų paso išdavimas.",
    srv_page_title: "Paslaugos suaugusiems, paslaugos vaikams ir klinikos specialistai",
    srv_page_sub: "Aiškiai atskirtos paslaugos suaugusiems ir vaikams, vakcinų sąrašas, Medicina Practica kraujo tyrimai bei 5 PSDF prevencinės programos.",
    pat_page_title: "Svarbi informacija klinikos pacientams",
    pat_page_sub: "Nemokamo prisirašymo tvarka, pasirengimas tyrimams, skubi pagalba ne darbo metu ir dažniausiai užduodami klausimai.",
    cnt_page_title: "Kontaktai, darbo laikas ir oficialūs rekvizitai",
    cnt_page_sub: "Susisiekite tel. +370 667 25724 arba el. paštu jasiunuseimosklinika@gmail.com. Klinika: I–V 07:00–18:00, VI 08:00–14:00 (procedūrų kabinetas VI 08:00–11:00), VII Nedirbame.",
    em_badge: "Ne darbo metu ir švenčių dienomis",
    em_title: "Skubi būtinoji pagalba",
    em_desc: "Klinikos ne darbo metu bei švenčių dienomis visi ūmiai susirgę pacientai (prisirašę prie Jašiūnų Šeimos Klinikos) gali kreiptis į skubiosios pagalbos priėmimo skyrius Vilniaus ar Šalčininkų mieste. Šeštadienį, sekmadienį ir švenčių dienomis ūmiai susirgus priima VšĮ Šalčininkų ligoninė (Tel. +370 38051434).",
    em_112: "Skubi medicinos pagalba",
    em_1808: "VšĮ Šalčininkų ligoninė",
    cnt_kicker: "Kontaktai ir rekvizitai",
    cnt_title: "UAB Jašiūnų Šeimos Klinika — rekvizitai ir darbo laikas",
    btn_copy_req: "Kopijuoti rekvizitus",
    r_name: "Įmonės pavadinimas",
    r_code: "Įmonės kodas",
    r_addr: "Adresas",
    r_phone: "Registratūros telefonas",
    r_email: "El. paštas",
    r_hours: "Klinikos darbo laikas",
    r_hours_val: "Klinika: I–V 07:00–18:00, VI 08:00–14:00 (Procedūrų kabinetas: VI 08:00–11:00), VII Nedirbame",
    r_tests: "Laboratorija",
    r_tests_val: "Medicina Practica kraujo tyrimai ir greitieji testai",
    r_online: "Skubi pagalba savaitgaliais",
    open_map: "Atidaryti didelį žemėlapį →",
    doc_kicker: "Komanda",
    doc_title: "Klinikos specialistai",
    doc_sub: "Dėl vizitų ir tyrimų kreipkitės registratūros tel. nr. +370 667 25724.",
    btn_understood: "Supratau",
    staff_login_title: "Darbuotojų prisijungimas",
    lbl_email: "Darbuotojo el. paštas",
    lbl_pass: "Slaptažodis",
    btn_login_go: "Prisijungti prie portalo"
  },
  ru: {
    top_addr: "ул. Саулетойи 29-2, Яшюнай, Литва",
    brand_sub: "Первичная медицинская помощь",
    nav_home: "Главная",
    nav_services_doctors: "Услуги и врачи",
    nav_patients: "Пациентам",
    nav_contacts: "Контакты",
    btn_staff_login: "Персоналу",
    btn_call_reg: "📞 Тел. +370 667 25724",
    btn_contacts_link: "Часы работы и адрес",
    hero_eyebrow: "UAB Jašiūnų Šeimos Klinika • ул. Саулетойи 29-2",
    hero_title: "Заботливая семейная медицина и консультации специалистов для взрослых и детей",
    hero_desc: "UAB «Jašiūnų Šeimos Klinika» оказывает бесплатные первичные медицинские услуги за счёт PSDF прикреплённым пациентам, консультации специалистов, лабораторные анализы (Medicina Practica) и вакцинацию.",
    stat_hours: "Клиника: Пн–Пт 07:00–18:00, Сб 08:00–14:00 (Процедурный Сб 08:00–11:00)",
    stat_psdf_title: "Бесплатное прикрепление",
    stat_psdf_desc: "Услуги за счёт средств PSDF для прикреплённых",
    stat_kids_title: "Для взрослых и детей",
    stat_kids_desc: "Семейные врачи, педиатр, специалисты и прививки",
    photo_badge: "UAB Jašiūnų Šeimos Klinika • ул. Саулетойи 29-2",
    photo_cap_title: "Уютная и современная клиника в Яшюнай",
    photo_cap_sub: "ул. Саулетойи 29-2 • Семейный врач, педиатр и специалисты",
    sat_badge: "По субботам: клиника 08:00–14:00",
    today_title: "Кто сегодня работает в клинике",
    today_sub: "Врачи, специалисты и сестринский персонал, принимающие сегодня.",
    why_kicker: "Наши преимущества",
    why_title: "Почему пациенты выбирают UAB Jašiūnų Šeimos Klinika",
    why_sub: "Широкий круг специалистов, лабораторные анализы крови Medicina Practica, вакцинация детей и взрослых и внимание к каждому пациенту.",
    why_1_t: "Бесплатное прикрепление и уход по PSDF",
    why_1_d: "После прикрепления к клинике вы сможете записываться к семейному врачу, получать консультации, профилактические осмотры и направления к специалистам бесплатно.",
    why_2_t: "Анализы крови Medicina Practica",
    why_2_d: "Биохимические, общие, микробиологические, аллергенные, генетические, ДНК-инфекций и гормональные исследования, а также экспресс-тесты.",
    why_3_t: "Широкая команда специалистов клиники",
    why_3_d: "Семейные и медицинские врачи, педиатр, акушер-гинеколог, хирург-узист, невролог, офтальмолог, кинезитерапевт, эрготерапевт и соц. работник.",
    why_4_t: "Прививки детям и взрослым",
    why_4_d: "Широкий выбор вакцин от клещевого энцефалита, менингококка B, ВПЧ, пневмококка, гриппа, ротавируса и др., выдача прививочного паспорта.",
    srv_page_title: "Услуги для взрослых, услуги для детей и специалисты клиники",
    srv_page_sub: "Чётко разделённые услуги для взрослых и детей, список вакцин, анализы крови Medicina Practica и 5 программ профилактики PSDF.",
    pat_page_title: "Важная информация для пациентов клиники",
    pat_page_sub: "Порядок бесплатного прикрепления, подготовка к анализам, неотложная помощь в нерабочее время и ответы на вопросы.",
    cnt_page_title: "Контакты, часы работы и официальные реквизиты",
    cnt_page_sub: "Свяжитесь по тел. +370 667 25724 или по эл. почте jasiunuseimosklinika@gmail.com. Клиника: Пн–Пт 07:00–18:00, Сб 08:00–14:00 (процедурный кабинет Сб 08:00–11:00), Вс не работаем.",
    em_badge: "В нерабочее время и праздничные дни",
    em_title: "Скорая неотложная помощь",
    em_desc: "В нерабочее время клиники и в праздничные дни все остро заболевшие пациенты (прикреплённые к Jašiūnų Šeimos Klinika) могут обращаться в приёмные отделения скорой помощи в Вильнюсе или Шальчининкай. В субботу, воскресенье и праздники при остром заболевании принимает VšĮ Šalčininkų ligoninė (Тел. +370 38051434).",
    em_112: "Скорая медицинская помощь",
    em_1808: "VšĮ Šalčininkų ligoninė",
    cnt_kicker: "Контакты и реквизиты",
    cnt_title: "UAB Jašiūnų Šeimos Klinika — реквизиты и часы работы",
    btn_copy_req: "Скопировать реквизиты",
    r_name: "Наименование предприятия",
    r_code: "Код предприятия",
    r_addr: "Адрес",
    r_phone: "Телефон регистратуры",
    r_email: "Эл. почта",
    r_hours: "Часы работы клиники",
    r_hours_val: "Клиника: Пн–Пт 07:00–18:00, Сб 08:00–14:00 (Процедурный кабинет: Сб 08:00–11:00), Вс не работаем",
    r_tests: "Лаборатория",
    r_tests_val: "Анализы крови Medicina Practica и экспресс-тесты",
    r_online: "Неотложная помощь в выходные",
    open_map: "Открыть большую карту →",
    doc_kicker: "Команда",
    doc_title: "Специалисты клиники",
    doc_sub: "По вопросам приёма и анализов звоните в регистратуру по тел. +370 667 25724.",
    btn_understood: "Понятно",
    staff_login_title: "Вход для сотрудников",
    lbl_email: "Email сотрудника",
    lbl_pass: "Пароль",
    btn_login_go: "Войти в портал"
  },
  pl: {
    top_addr: "ul. Saulėtoji 29-2, Jaszuny, Litwa",
    brand_sub: "Podstawowa opieka zdrowotna",
    nav_home: "Strona główna",
    nav_services_doctors: "Usługi i lekarze",
    nav_patients: "Dla pacjentów",
    nav_contacts: "Kontakt",
    btn_staff_login: "Dla personelu",
    btn_call_reg: "📞 Tel. +370 667 25724",
    btn_contacts_link: "Godziny pracy i adres",
    hero_eyebrow: "UAB Jašiūnų Šeimos Klinika • ul. Saulėtoji 29-2",
    hero_title: "Troskliwa medycyna rodzinna i opieka specjalistów dla dorosłych i dzieci",
    hero_desc: "UAB „Jašiūnų Šeimos Klinika” świadczy bezpłatne usługi podstawowej opieki zdrowotnej finansowane przez PSDF dla zapisanych pacjentów, konsultacje specjalistów, badania laboratoryjne (Medicina Practica) oraz szczepienia.",
    stat_hours: "Klinika: Pon–Pt 07:00–18:00, Sob 08:00–14:00 (Gabinet zab. Sob 08:00–11:00)",
    stat_psdf_title: "Bezpłatny zapis",
    stat_psdf_desc: "Usługi finansowane przez PSDF dla zapisanych",
    stat_kids_title: "Dla dorosłych i dzieci",
    stat_kids_desc: "Lekarze rodzinni, pediatra, specjaliści i szczepienia",
    photo_badge: "UAB Jašiūnų Šeimos Klinika • ul. Saulėtoji 29-2",
    photo_cap_title: "Przytulna i nowoczesna klinika w Jaszunach",
    photo_cap_sub: "ul. Saulėtoji 29-2 • Lekarz rodzinny, pediatra i specjaliści",
    sat_badge: "W soboty: klinika 08:00–14:00",
    today_title: "Kto dziś przyjmuje w klinice",
    today_sub: "Lekarze, specjaliści i personel pielęgniarski przyjmujący dzisiaj.",
    why_kicker: "Nasze atuty",
    why_title: "Dlaczego pacjenci wybierają UAB Jašiūnų Šeimos Klinika",
    why_sub: "Szeroki zespół specjalistów, badania krwi Medicina Practica, szczepienia dla dzieci i dorosłych oraz troska o każdego pacjenta.",
    why_1_t: "Bezpłatny zapis i opieka PSDF",
    why_1_d: "Po zapisaniu się do kliniki możesz bezpłatnie rejestrować się do lekarza rodzinnego, korzystać z konsultacji, badań profilaktycznych i skierowań.",
    why_2_t: "Badania krwi Medicina Practica",
    why_2_d: "Badania biochemiczne, ogólne, mikrobiologiczne, alergenowe, genetyczne, DNA infekcji i hormonalne oraz szybkie testy diagnostyczne.",
    why_3_t: "Szeroki zespół specjalistów kliniki",
    why_3_d: "Lekarze rodzinni i medycyny, pediatra, położnik-ginekolog, chirurg-ultrasonografista, neurolog, okulista, fizjoterapeuta, terapeuta zajęciowy i pracownik socjalny.",
    why_4_t: "Szczepienia dla dzieci i dorosłych",
    why_4_d: "Szeroki wybór szczepionek przeciw kleszczowemu zapaleniu mózgu, meningokokom B, HPV, pneumokokom, grypie, rotawirusom itp. oraz paszport szczepień.",
    srv_page_title: "Usługi dla dorosłych, usługi dla dzieci i specjaliści kliniki",
    srv_page_sub: "Wyraźnie podzielone usługi dla dorosłych i dzieci, lista szczepionek, badania Medicina Practica oraz 5 programów profilaktycznych PSDF.",
    pat_page_title: "Ważne informacje dla pacjentów kliniki",
    pat_page_sub: "Zasady bezpłatnego zapisu, pomoc doraźna poza godzinami pracy i najczęstsze pytania.",
    cnt_page_title: "Kontakt, godziny pracy i oficjalne dane",
    cnt_page_sub: "Tel. +370 667 25724, e-mail: jasiunuseimosklinika@gmail.com. Klinika: Pon–Pt 07:00–18:00, Sob 08:00–14:00 (gabinet zabiegowy Sob 08:00–11:00), Nd nieczynne.",
    em_badge: "Poza godzinami pracy i w święta",
    em_title: "Pomoc doraźna i nagła",
    em_desc: "Poza godzinami pracy kliniki oraz w dni świąteczne pacjenci z nagłym zachorowaniem mogą zgłaszać się na oddziały ratunkowe w Wilnie lub Solecznikach. W soboty, niedziele i święta przyjmuje VšĮ Šalčininkų ligoninė (Tel. +370 38051434).",
    em_112: "Pogotowie ratunkowe",
    em_1808: "VšĮ Šalčininkų ligoninė",
    cnt_kicker: "Kontakt i dane",
    cnt_title: "UAB Jašiūnų Šeimos Klinika — dane i godziny pracy",
    btn_copy_req: "Kopiuj dane",
    r_name: "Nazwa firmy",
    r_code: "Kod firmy",
    r_addr: "Adres",
    r_phone: "Telefon rejestracji",
    r_email: "E-mail",
    r_hours: "Godziny pracy kliniki",
    r_hours_val: "Klinika: Pon–Pt 07:00–18:00, Sob 08:00–14:00 (Gabinet zabiegowy: Sob 08:00–11:00), Nd nieczynne",
    r_tests: "Laboratorium",
    r_tests_val: "Badania krwi Medicina Practica i szybkie testy",
    r_online: "Pomoc doraźna w weekendy",
    open_map: "Otwórz dużą mapę →",
    doc_kicker: "Zespół",
    doc_title: "Specjaliści kliniki",
    doc_sub: "W sprawie wizyt i badań prosimy dzwonić pod nr +370 667 25724.",
    btn_understood: "Rozumiem",
    staff_login_title: "Logowanie personelu",
    lbl_email: "E-mail pracownika",
    lbl_pass: "Hasło",
    btn_login_go: "Zaloguj się do portalu"
  },
  en: {
    top_addr: "Saulėtoji g. 29-2, Jašiūnai, Lithuania",
    brand_sub: "Primary Healthcare Clinic",
    nav_home: "Home",
    nav_services_doctors: "Services & Doctors",
    nav_patients: "For Patients",
    nav_contacts: "Contacts",
    btn_staff_login: "Staff Portal",
    btn_call_reg: "📞 Tel. +370 667 25724",
    btn_contacts_link: "Hours & Address",
    hero_eyebrow: "UAB Jašiūnų Šeimos Klinika • Saulėtoji g. 29-2",
    hero_title: "Caring family medicine and specialist healthcare for adults and children",
    hero_desc: "UAB “Jašiūnų Šeimos Klinika” provides free PSDF-funded primary healthcare services for enrolled patients, specialist consultations, laboratory blood tests (Medicina Practica), and vaccinations.",
    stat_hours: "Clinic: Mon–Fri 07:00–18:00, Sat 08:00–14:00 (Procedure room Sat 08:00–11:00)",
    stat_psdf_title: "Free Enrollment",
    stat_psdf_desc: "PSDF-funded primary healthcare for enrolled patients",
    stat_kids_title: "For Adults & Children",
    stat_kids_desc: "Family physicians, pediatrician, specialists & vaccines",
    photo_badge: "UAB Jašiūnų Šeimos Klinika • Saulėtoji g. 29-2",
    photo_cap_title: "Welcoming and modern clinic in Jašiūnai",
    photo_cap_sub: "Saulėtoji g. 29-2 • Family doctor, pediatrician & specialists",
    sat_badge: "Saturdays: clinic 08:00–14:00",
    today_title: "Who Is Working at the Clinic Today",
    today_sub: "Doctors, specialists, and nursing staff serving patients today.",
    why_kicker: "Our Advantages",
    why_title: "Why Patients Choose UAB Jašiūnų Šeimos Klinika",
    why_sub: "A wide team of specialists, Medicina Practica blood tests, child and adult vaccinations, and personal care for every patient.",
    why_1_t: "Free Enrollment & PSDF Care",
    why_1_d: "Once enrolled at the clinic, you can book family doctor visits, consultations, preventive check-ups, and specialist referrals free of charge.",
    why_2_t: "Medicina Practica Blood Tests",
    why_2_d: "Biochemical, general, microbiological, allergen, genetic, infectious DNA, and hormone laboratory tests plus rapid diagnostic tests.",
    why_3_t: "Wide Team of Clinic Specialists",
    why_3_d: "Family and medical doctors, pediatrician, OB/GYN, surgeon & ultrasound specialist, neurologist, ophthalmologist, physiotherapist, occupational therapist & social worker.",
    why_4_t: "Child & Adult Vaccinations",
    why_4_d: "Wide selection of vaccines against tick-borne encephalitis, meningococcal B, HPV, pneumococcal disease, flu, rotavirus, and vaccination passport issuance.",
    srv_page_title: "Adult Services, Pediatric Services & Clinic Specialists",
    srv_page_sub: "Clearly separated services for adults and children, full vaccination list, Medicina Practica blood tests, and 5 PSDF prevention programs.",
    pat_page_title: "Important Information for Clinic Patients",
    pat_page_sub: "Free enrollment procedure, after-hours emergency care rules, and FAQ.",
    cnt_page_title: "Contacts, Opening Hours & Official Details",
    cnt_page_sub: "Phone: +370 667 25724, email: jasiunuseimosklinika@gmail.com. Clinic: Mon–Fri 07:00–18:00, Sat 08:00–14:00 (procedure room Sat 08:00–11:00), Sun closed.",
    em_badge: "After Hours & Public Holidays",
    em_title: "Emergency Medical Care",
    em_desc: "Outside clinic hours and on public holidays, acutely ill patients enrolled at Jašiūnų Šeimos Klinika may visit emergency departments in Vilnius or Šalčininkai. On Saturdays, Sundays, and holidays acute patients are received by VšĮ Šalčininkų ligoninė (Tel. +370 38051434).",
    em_112: "Emergency Medical Services",
    em_1808: "VšĮ Šalčininkų ligoninė",
    cnt_kicker: "Contacts & Details",
    cnt_title: "UAB Jašiūnų Šeimos Klinika — Details & Hours",
    btn_copy_req: "Copy details",
    r_name: "Company name",
    r_code: "Company code",
    r_addr: "Address",
    r_phone: "Reception phone",
    r_email: "Email",
    r_hours: "Clinic hours",
    r_hours_val: "Clinic: Mon–Fri 07:00–18:00, Sat 08:00–14:00 (Procedure room: Sat 08:00–11:00), Sun closed",
    r_tests: "Laboratory",
    r_tests_val: "Medicina Practica blood tests & rapid tests",
    r_online: "Weekend urgent care",
    open_map: "Open full map →",
    doc_kicker: "Team",
    doc_title: "Clinic Specialists",
    doc_sub: "For appointments and lab test pricing, call reception at +370 667 25724.",
    btn_understood: "Understood",
    staff_login_title: "Staff Login",
    lbl_email: "Staff Email",
    lbl_pass: "Password",
    btn_login_go: "Log in to portal"
  }
};

const NAVIGATOR_CASES = {
  enroll: {
    lt: {
      title: "Prisirašymas pas šeimos gydytoją (nemokamai)",
      steps: [
        "1. Norint prisirašyti prie klinikos ir pasirinkti šeimos gydytoją, reikia užpildyti prašymą dėl pirminės sveikatos priežiūros paslaugų teikimo.",
        "2. Prisirašius prie klinikos galėsite registruotis pas šeimos gydytoją, gauti konsultacijas, atlikti profilaktinius patikrinimus ir gauti siuntimus pas specialistus.",
        "3. Prisirašymas yra nemokamas. Klausimais skambinkite +370 667 25724 arba rašykite jasiunuseimosklinika@gmail.com."
      ],
      where: "Registratūra (Saulėtoji g. 29-2) arba esveikata.lt",
      btnText: "📞 Skambinti +370 667 25724"
    },
    ru: {
      title: "Прикрепление к семейному врачу (бесплатно)",
      steps: [
        "1. Для прикрепления к клинике и выбора семейного врача необходимо заполнить заявление на оказание первичных медицинских услуг.",
        "2. После прикрепления вы сможете записываться к семейному врачу, получать консультации, проходить профилактические осмотры и получать направления к специалистам.",
        "3. Прикрепление бесплатное. По вопросам звоните +370 667 25724 или пишите на jasiunuseimosklinika@gmail.com."
      ],
      where: "Регистратура (ул. Саулетойи 29-2) или esveikata.lt",
      btnText: "📞 Позвонить +370 667 25724"
    },
    pl: {
      title: "Zapis do lekarza rodzinnego (bezpłatnie)",
      steps: [
        "1. Aby zapisać się do kliniki i wybrać lekarza rodzinnego, należy wypełnić wniosek o świadczenie podstawowej opieki zdrowotnej.",
        "2. Po zapisaniu można rejestrować się do lekarza rodzinnego, korzystać z konsultacji, badań profilaktycznych i skierowań do specjalistów.",
        "3. Zapis jest bezpłatny. Tel. +370 667 25724, e-mail: jasiunuseimosklinika@gmail.com."
      ],
      where: "Rejestracja (ul. Saulėtoji 29-2) lub esveikata.lt",
      btnText: "📞 Zadzwoń +370 667 25724"
    },
    en: {
      title: "Enrolling with a Family Doctor (Free)",
      steps: [
        "1. To enroll at the clinic and choose a family doctor, complete a primary healthcare application form.",
        "2. Once enrolled, you can book family doctor visits, receive consultations, preventive check-ups, and specialist referrals.",
        "3. Enrollment is free of charge. Call +370 667 25724 or email jasiunuseimosklinika@gmail.com."
      ],
      where: "Reception (Saulėtoji g. 29-2) or esveikata.lt",
      btnText: "📞 Call +370 667 25724"
    }
  },
  rx: {
    lt: {
      title: "Konsultacijos ir e.receptai",
      steps: [
        "1. Dėl nuolatinių vaistų e.recepto pratęsimo ar gydytojo konsultacijos skambinkite tel. +370 667 25724.",
        "2. Klinikoje konsultuoja šeimos gydytojas, medicinos gydytojas, vaikų ligų gydytojas ir kiti specialistai.",
        "3. Išrašytus e.receptus ir siuntimus matysite sistemoje esveikata.lt."
      ],
      where: "Registratūra tel. +370 667 25724",
      btnText: "📞 Skambinti +370 667 25724"
    },
    ru: {
      title: "Консультации и е-рецепты",
      steps: [
        "1. Для продления е-рецепта на постоянные препараты или записи на консультацию звоните по тел. +370 667 25724.",
        "2. В клинике принимают семейный врач, медицинский врач, педиатр и другие специалисты.",
        "3. Выписанные е-рецепты и направления доступны на портале esveikata.lt."
      ],
      where: "Регистратура тел. +370 667 25724",
      btnText: "📞 Позвонить +370 667 25724"
    },
    pl: {
      title: "Konsultacje i e-recepty",
      steps: [
        "1. W sprawie przedłużenia e-recepty lub konsultacji zadzwoń pod nr +370 667 25724.",
        "2. W klinice przyjmują lekarz rodzinny, lekarz medycyny, pediatra oraz inni specjaliści.",
        "3. Wystawione e-recepty i skierowania widoczne są w systemie esveikata.lt."
      ],
      where: "Rejestracja tel. +370 667 25724",
      btnText: "📞 Zadzwoń +370 667 25724"
    },
    en: {
      title: "Consultations & E-Prescriptions",
      steps: [
        "1. For ongoing e-prescription renewals or consultations, call +370 667 25724.",
        "2. Consultations are provided by family physicians, medical doctors, pediatricians, and specialists.",
        "3. Issued e-prescriptions and referrals are visible on esveikata.lt."
      ],
      where: "Reception tel. +370 667 25724",
      btnText: "📞 Call +370 667 25724"
    }
  },
  sick: {
    lt: {
      title: "Ūmus susirgimas ir skubi pagalba",
      steps: [
        "1. Klinikos darbo metu (I–V 07:00–18:00, VI 08:00–14:00; procedūrų kabinetas VI 08:00–11:00) skambinkite tel. +370 667 25724.",
        "2. Ne darbo metu, šeštadieniais po 14:00, sekmadieniais ir švenčių dienomis ūmiai susirgus kreipkitės į VšĮ Šalčininkų ligoninę (+370 38051434) arba Vilniaus / Šalčininkų skubiosios pagalbos skyrius.",
        "3. Skubios medicinos pagalbos numeris — 113."
      ],
      where: "Tel. +370 667 25724 • Savaitgaliais: VšĮ Šalčininkų ligoninė (+370 38051434)",
      btnText: "🚨 Skubi pagalba (113)"
    },
    ru: {
      title: "Острое заболевание и неотложная помощь",
      steps: [
        "1. В рабочее время клиники (Пн–Пт 07:00–18:00, Сб 08:00–14:00; процедурный кабинет Сб 08:00–11:00) звоните по тел. +370 667 25724.",
        "2. В нерабочее время, в субботу после 14:00, в воскресенье и праздники при остром заболевании обращайтесь в VšĮ Šalčininkų ligoninė (+370 38051434) или в приёмные отделения Вильнюса / Шальчининкай.",
        "3. Единый номер скорой медицинской помощи — 113."
      ],
      where: "Тел. +370 667 25724 • В выходные: VšĮ Šalčininkų ligoninė (+370 38051434)",
      btnText: "🚨 Скорая помощь (113)"
    },
    pl: {
      title: "Nagłe zachorowanie i pomoc doraźna",
      steps: [
        "1. W godzinach pracy kliniki (Pon–Pt 07:00–18:00, Sob 08:00–14:00; gabinet zabiegowy Sob 08:00–11:00) dzwoń pod nr +370 667 25724.",
        "2. Poza godzinami pracy, w soboty po 14:00, niedziele i święta w nagłych przypadkach zgłoś się do VšĮ Šalčininkų ligoninė (+370 38051434) lub oddziałów ratunkowych w Wilnie / Solecznikach.",
        "3. Numer pogotowia ratunkowego — 113."
      ],
      where: "Tel. +370 667 25724 • W weekendy: VšĮ Šalčininkų ligoninė (+370 38051434)",
      btnText: "🚨 Pomoc doraźna (113)"
    },
    en: {
      title: "Acute Illness & Urgent Care",
      steps: [
        "1. During clinic hours (Mon–Fri 07:00–18:00, Sat 08:00–14:00; procedure room Sat 08:00–11:00) call +370 667 25724.",
        "2. After hours, on Saturdays after 14:00, Sundays, and holidays, visit VšĮ Šalčininkų ligoninė (+370 38051434) or Vilnius / Šalčininkai emergency departments.",
        "3. Emergency medical number — 113."
      ],
      where: "Tel. +370 667 25724 • Weekends: VšĮ Šalčininkų ligoninė (+370 38051434)",
      btnText: "🚨 Urgent Care (113)"
    }
  },
  cert: {
    lt: {
      title: "Sveikatos patikrinimai ir medicininės pažymos",
      steps: [
        "1. Klinikoje išduodamos: medicininė darbo pažyma, vairuotojo sveikatos medicininė pažyma, mokslo ir sporto medicininė pažyma.",
        "2. Dėl sveikatos patikrinimo laiko kreipkitės registratūros tel. +370 667 25724.",
        "3. Su savimi turėkite asmens tapatybės dokumentą."
      ],
      where: "UAB Jašiūnų Šeimos Klinika • Tel. +370 667 25724",
      btnText: "📞 Skambinti +370 667 25724"
    },
    ru: {
      title: "Медосмотры и медицинские справки",
      steps: [
        "1. В клинике оформляются: медицинская справка для работы, водительская медицинская справка, медицинская справка для учёбы и спорта.",
        "2. Для записи на медосмотр звоните в регистратуру по тел. +370 667 25724.",
        "3. Возьмите с собой документ, удостоверяющий личность."
      ],
      where: "UAB Jašiūnų Šeimos Klinika • Тел. +370 667 25724",
      btnText: "📞 Позвонить +370 667 25724"
    },
    pl: {
      title: "Badania profilaktyczne i zaświadczenia lekarskie",
      steps: [
        "1. W klinice wydawane są: zaświadczenie lekarskie do pracy, dla kierowców oraz do nauki i sportu.",
        "2. W sprawie badania zadzwoń do rejestracji pod nr +370 667 25724.",
        "3. Zabierz ze sobą dokument tożsamości."
      ],
      where: "UAB Jašiūnų Šeimos Klinika • Tel. +370 667 25724",
      btnText: "📞 Zadzwoń +370 667 25724"
    },
    en: {
      title: "Health Check-Ups & Medical Certificates",
      steps: [
        "1. We issue occupational health certificates, driver medical fitness certificates, and school/sports medical certificates.",
        "2. Call reception at +370 667 25724 to schedule your check-up.",
        "3. Please bring your personal ID document."
      ],
      where: "UAB Jašiūnų Šeimos Klinika • Tel. +370 667 25724",
      btnText: "📞 Call +370 667 25724"
    }
  },
  tests: {
    lt: {
      title: "Medicina Practica kraujo tyrimai ir greitieji testai",
      steps: [
        "1. Atliekami biocheminiai, bendrieji, mikrobiologiniai, alergenų, genetiniai, infekcijų sukėlėjų DNR ir hormonų tyrimai (Medicina Practica).",
        "2. Greitieji testai suaugusiems ir vaikams: D-dimerai, Troponinas, SARS-CoV-2, Grip A+B, RSV Ag, Streptokokas A, Enterovirusas.",
        "3. Procedūrų kabinetas dirba I–V 07:00–18:00, VI 08:00–11:00. Dėl kainų kreiptis tel. +370 667 25724."
      ],
      where: "Procedūrų kabinetas (VI 08:00–11:00) • Tel. +370 667 25724",
      btnText: "📞 Skambinti +370 667 25724"
    },
    ru: {
      title: "Анализы крови Medicina Practica и экспресс-тесты",
      steps: [
        "1. Выполняются биохимические, общие, микробиологические, аллергенные, генетические, ДНК-инфекций и гормональные исследования (Medicina Practica).",
        "2. Экспресс-тесты для взрослых и детей: D-димеры, Тропонин, SARS-CoV-2, Грипп A+B, RSV Ag, Стрептококк A, Энтеровирус.",
        "3. Процедурный кабинет работает Пн–Пт 07:00–18:00, Сб 08:00–11:00. По ценам звоните +370 667 25724."
      ],
      where: "Процедурный кабинет (Сб 08:00–11:00) • Тел. +370 667 25724",
      btnText: "📞 Позвонить +370 667 25724"
    },
    pl: {
      title: "Badania krwi Medicina Practica i szybkie testy",
      steps: [
        "1. Wykonywane są badania biochemiczne, ogólne, mikrobiologiczne, alergenowe, genetyczne, DNA infekcji i hormonalne (Medicina Practica).",
        "2. Szybkie testy dla dorosłych i dzieci: D-dimery, Troponina, SARS-CoV-2, Grypa A+B, RSV Ag, Paciorkowiec A, Enterowirus.",
        "3. Gabinet zabiegowy czynny Pon–Pt 07:00–18:00, Sob 08:00–11:00. Ceny pod nr +370 667 25724."
      ],
      where: "Gabinet zabiegowy (Sob 08:00–11:00) • Tel. +370 667 25724",
      btnText: "📞 Zadzwoń +370 667 25724"
    },
    en: {
      title: "Medicina Practica Blood Tests & Rapid Tests",
      steps: [
        "1. We offer biochemical, general, microbiological, allergen, genetic, infectious DNA, and hormone tests (Medicina Practica).",
        "2. Rapid tests for adults and children: D-dimers, Troponin, SARS-CoV-2, Flu A+B, RSV Ag, Strep A, Enterovirus.",
        "3. Procedure room hours: Mon–Fri 07:00–18:00, Sat 08:00–11:00. For pricing call +370 667 25724."
      ],
      where: "Procedure room (Sat 08:00–11:00) • Tel. +370 667 25724",
      btnText: "📞 Call +370 667 25724"
    }
  }
};

let currentLang = localStorage.getItem(LANG_KEY) || "lt";
let activeCase = "enroll";
let activeServiceAudience = "adults";
let currentStaffUser = null;

function loadLocalCache() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_DATA));
    const parsed = JSON.parse(raw);
    return {
      doctors: Array.isArray(parsed.doctors) && parsed.doctors.length ? parsed.doctors : DEFAULT_DATA.doctors,
      posts: Array.isArray(parsed.posts) ? parsed.posts : DEFAULT_DATA.posts,
      urgentNotice: parsed.urgentNotice || DEFAULT_DATA.urgentNotice,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : []
    };
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

let appState = loadLocalCache();

function saveLocalCache() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      doctors: appState.doctors,
      posts: appState.posts,
      urgentNotice: appState.urgentNotice
    })
  );
}

async function syncPublicDataFromSupabase() {
  if (!sb) return;
  try {
    const { data, error } = await sb
      .from("clinic_state")
      .select("data")
      .eq("id", "main")
      .maybeSingle();

    if (!error && data && data.data) {
      if (Array.isArray(data.data.doctors) && data.data.doctors.length > 0) {
        appState.doctors = data.data.doctors;
      }
      if (Array.isArray(data.data.posts)) {
        appState.posts = data.data.posts;
      }
      if (data.data.urgentNotice) {
        appState.urgentNotice = data.data.urgentNotice;
      }
      saveLocalCache();
      renderUrgentBanner();
      renderTodayStaff();
      renderPosts();
      renderDoctors();
    }
  } catch (err) {
    console.warn("Supabase sync warning:", err);
  }
}

async function savePublicDataToSupabase() {
  saveLocalCache();
  if (!sb) return;
  try {
    const { error } = await sb.from("clinic_state").upsert({
      id: "main",
      data: {
        doctors: appState.doctors,
        posts: appState.posts,
        urgentNotice: appState.urgentNotice
      },
      updated_at: new Date().toISOString()
    });
    if (error) {
      alert("❌ Nepavyko išsaugoti duomenų serveryje: " + error.message);
    }
  } catch (err) {
    alert("❌ Ryšio klaida išsaugant: " + (err?.message || err));
  }
}

async function fetchInquiriesFromSupabase() {
  if (!sb || !currentStaffUser) return;
  try {
    const { data, error } = await sb
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && Array.isArray(data)) {
      appState.inquiries = data.map((row) => ({
        id: row.id,
        name: row.name,
        phone: row.phone,
        question: row.question,
        status: row.status || "Naujas",
        createdAt: new Date(row.created_at).toLocaleString("lt-LT", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        })
      }));
      syncStaffSessionBar();
    }
  } catch (err) {
    console.warn("Inquiries load error:", err);
  }
}

async function restoreAuthSession() {
  if (!sb) return;
  try {
    const { data } = await sb.auth.getSession();
    if (data && data.session && data.session.user) {
      const email = data.session.user.email || "darbuotojas@klinika.lt";
      currentStaffUser = {
        id: data.session.user.id,
        email,
        login: email.split("@")[0],
        name: email,
        roleLabel: "Klinikos darbuotojas"
      };
      await fetchInquiriesFromSupabase();
      syncStaffSessionBar();
    }
  } catch {}
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getLithuaniaTimestamp() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Vilnius",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).formatToParts(now);

  const get = (type) => parts.find((p) => p.type === type)?.value || "00";
  return `${get("year")}-${get("month")}-${get("day")} ${get("hour")}:${get("minute")}`;
}

function isValidPhoneNumber(rawPhone) {
  const cleaned = String(rawPhone || "").replace(/[\s\-()]/g, "");
  if (/^\+370[0-9]{8}$/.test(cleaned)) return true;
  if (/^[08][0-9]{8}$/.test(cleaned)) return true;
  if (/^\+[1-9][0-9]{7,13}$/.test(cleaned)) return true;
  return false;
}

function getLocalizedObj(translationsObj) {
  if (!translationsObj) return { title: "", body: "" };
  return (
    translationsObj[currentLang] ||
    translationsObj.lt ||
    translationsObj.ru ||
    translationsObj.en ||
    { title: "", body: "" }
  );
}

function closeAnyModal(modalEl) {
  if (!modalEl) return;
  modalEl.classList.remove("active");
  modalEl.classList.add("hidden");
  if (modalEl.style && modalEl.style.display === "flex") {
    modalEl.style.display = "none";
  }
}

function openAnyModal(modalEl) {
  if (!modalEl) return;
  modalEl.classList.remove("hidden");
  modalEl.classList.add("active");
  if (modalEl.style && modalEl.style.display === "none") {
    modalEl.style.display = "";
  }
}

async function autoTranslateAllLanguages(sourceLang, title, body) {
  const langs = ["lt", "ru", "pl", "en"];
  const result = {};
  result[sourceLang] = { title, body };

  async function translateText(text, from, to) {
    if (!text.trim() || from === to) return text;
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data && data.responseData && data.responseData.translatedText) {
        return data.responseData.translatedText;
      }
    } catch {}
    return text;
  }

  for (const targetLang of langs) {
    if (targetLang === sourceLang) continue;
    const [trTitle, trBody] = await Promise.all([
      translateText(title, sourceLang, targetLang),
      translateText(body, sourceLang, targetLang)
    ]);
    result[targetLang] = { title: trTitle, body: trBody };
  }
  return result;
}

function ensureFaviconAndTitle() {
  document.title = "UAB Jašiūnų Šeimos Klinika";
  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0f766e"/><path d="M27 16h10v11h11v10H37v11H27V37H16V27h11V16z" fill="#ffffff"/></svg>`;
  link.type = "image/svg+xml";
  link.href = "data:image/svg+xml," + encodeURIComponent(svgIcon);
}

function injectTopEmergencyButtonAndModal() {
  const staffBtn = document.getElementById("staffLoginOpenBtn");
  if (staffBtn && !document.getElementById("topSkubiPagalbaBtn")) {
    const redBtn = document.createElement("button");
    redBtn.type = "button";
    redBtn.id = "topSkubiPagalbaBtn";
    redBtn.className = "skubi-top-btn";
    redBtn.textContent = "🚨 Skubi pagalba";
    staffBtn.parentNode.insertBefore(redBtn, staffBtn);
  }

  const redBtn = document.getElementById("topSkubiPagalbaBtn");
  if (redBtn) {
    const labels = {
      lt: "🚨 Skubi pagalba",
      ru: "🚨 Скорая помощь",
      pl: "🚨 Pomoc doraźna",
      en: "🚨 Urgent Care"
    };
    redBtn.textContent = labels[currentLang] || labels.lt;
  }

  if (!document.getElementById("skubiPagalbaModal")) {
    const modal = document.createElement("div");
    modal.id = "skubiPagalbaModal";
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <div class="modal-card skubi-modal-card">
        <button type="button" class="close-modal" data-close-modal="skubiPagalbaModal">✕</button>
        <div class="skubi-modal-header">
          <span class="skubi-pill">🚨 SKUBI BŪTINOJI PAGALBA</span>
          <h2>Kur kreiptis klinikos ne darbo metu ir švenčių dienomis</h2>
          <p>Klinikos ne darbo metu (I–V po 18:00, šeštadieniais po 14:00, sekmadieniais) bei švenčių dienomis visi ūmiai susirgę pacientai (prisirašę prie <strong>Jašiūnų Šeimos Klinikos</strong>) gali kreiptis į skubiosios pagalbos priėmimo skyrius Vilniaus ar Šalčininkų mieste.</p>
        </div>

        <div class="skubi-contacts-grid">
          <a href="tel:113" class="skubi-call-card danger">
            <span class="skubi-call-tag">Skubi medicinos pagalba</span>
            <strong>📞 113</strong>
            <span>Greitoji medicinos pagalba visą parą</span>
          </a>
          <a href="tel:+37038051434" class="skubi-call-card teal">
            <span class="skubi-call-tag">Šeštadienį, sekmadienį ir švenčių dienomis</span>
            <strong>🏥 VšĮ Šalčininkų ligoninė</strong>
            <span>Tel. +370 38051434 (ūmiai susirgus*)</span>
          </a>
          <div class="skubi-call-card">
            <span class="skubi-call-tag">Psichikos sveikatos paslaugos</span>
            <strong>Psichikos ir Sveikatos Centras</strong>
            <span>Žirmūnų g. 67A • <a href="tel:+37067254232">+370 672 54232</a>, <a href="tel:+37060414591">+370 604 14591</a></span>
          </div>
          <div class="skubi-call-card">
            <span class="skubi-call-tag">Odontologijos paslaugos</span>
            <strong>Domsana</strong>
            <span>Aušros g. 4, Šalčininkai • <a href="tel:+37069033337">+370 690 33337</a></span>
          </div>
        </div>

        <div class="skubi-legal-box">
          Skubi būtinoji pagalba teikiama LR sveikatos apsaugos ministerijos teisės aktuose nustatyta tvarka:
          <a href="https://eseimas.lrs.lt/portal/legalAct/lt/TAD/083263e2a77f11efaae6a4c601761171?jfwid=wdolvk4lx" target="_blank" rel="noopener">Atidaryti LR SAM teisės aktą →</a>
        </div>

        <div class="skubi-acute-tabs">
          <button type="button" class="skubi-tab-btn active" data-acute-tab="adult">Suaugusiems: kas laikoma ūmiu susirgimu*</button>
          <button type="button" class="skubi-tab-btn" data-acute-tab="child">Vaikams iki 18 m.: kas laikoma ūmiu susirgimu*</button>
        </div>

        <div id="acuteAdultList" class="skubi-acute-list">
          <ol>
            <li>Maksimaliomis geriamų medikamentų dozėmis nenumalšinamas skausmas;</li>
            <li>Daugiau nei 38 °C ir ilgiau nei 72 val. trunkantis karščiavimas;</li>
            <li>Anksčiau nei prieš 48 val. įvykusi trauma, didėjantis skausmas ir tinimas bei nedideli sumušimai, kai nereikia rentgeno, kompiuterinės tomografijos ar magnetinio rezonanso tomografijos tyrimų;</li>
            <li>Progresuojanti ūmi alerginė reakcija, kai pasireiškia bėrimas, tinimas ir niežulys (nesant dusulio, kraujospūdžio kritimo);</li>
            <li>Ūmus pykinimas, pasikartojantis vėmimas ar viduriavimas;</li>
            <li>Gyvūnų įkandimai ir įdrėskimai, kai nereikalingas chirurginis žaizdos sutvarkymas;</li>
            <li>Žaizdų perrišimas po chirurginių intervencijų, kai nereikalingas tolesnis chirurginis žaizdos sutvarkymas;</li>
            <li>Ilgiau nei 48 val. trunkantis širdies ritmo sutrikimas, nevartojant kraują skystinančių vaistų kai negalima atlikti ritmo atkūrimo;</li>
            <li>Paviršinės akių infekcinės ligos, prasidėjusios anksčiau nei prieš 48 val.;</li>
            <li>Paviršiniai svetimkūniai;</li>
            <li>Lengvi nudegimai, odos paraudimas ir patinimas;</li>
            <li>Laikino nedarbingumo pažymėjimo dėl ūmios būklės arba susirgusio vaiko slaugos išdavimas pirmą kartą.</li>
          </ol>
        </div>

        <div id="acuteChildList" class="skubi-acute-list hidden">
          <ol>
            <li>Daugiau nei 37,8 °C ir ilgiau nei 24 val. trunkantis karščiavimas, nepraeinantis skiriant karščiavimą mažinančius vaistus (išskyrus kūdikius);</li>
            <li>Naujai atsiradęs ir plintantis bėrimas, atsiradęs per 24 val.;</li>
            <li>Ūmus skausmas, nepraeinantis nuo analgetikų;</li>
            <li>Ūmus, pasikartojantis vėmimas ir/ar viduriavimas;</li>
            <li>Ūmus skausmas ir diskomfortas šlapinantis;</li>
            <li>Ūmi alerginė reakcija, kai pasireiškia bėrimas, tinimas ir niežulys (nesant dusulio, kraujospūdžio kritimo);</li>
            <li>Paviršinės žaizdos, kurios nereikalauja chirurginės intervencijos;</li>
            <li>Erkių įsisiurbimas kai įkandimas įvyko per pastarąsias 24 val., tačiau nėra jokių ankstyvųjų infekcijos požymių;</li>
            <li>Gyvūnų smulkūs įkandimai, kai nereikia chirurginės pagalbos ir nėra poreikio pasiutligės profilaktikai;</li>
            <li>Paviršinės akių infekcinės ligos, prasidėjusios anksčiau nei prieš 48 val.;</li>
            <li>Lengvi nudegimai, odos paraudimas ir patinimas;</li>
            <li>Laikino nedarbingumo pažymėjimo dėl ūmios būklės arba susirgusio vaiko slaugos išdavimas pirmą kartą.</li>
          </ol>
        </div>

        <div style="margin-top:18px; display:flex; justify-content:flex-end;">
          <button type="button" class="btn btn-secondary" data-close-modal="skubiPagalbaModal">Supratau</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }
}

function renderAudienceServices() {
  const box = document.getElementById("audienceServicesContainer");
  if (!box) return;

  if (activeServiceAudience === "adults") {
    box.innerHTML = `
      <div class="aud-grid">
        <article class="aud-card">
          <div class="aud-card-icon">🩺</div>
          <h3>Konsultacijos suaugusiems</h3>
          <p>Šeimos gydytojo, medicinos gydytojo, akušerio ginekologo, chirurgo ir echoskopuotojo (vidaus pilvo organų), neurologo, oftalmologo, kineziterapeuto, ergoterapeuto ir socialinio darbuotojo konsultacijos.</p>
        </article>

        <article class="aud-card">
          <div class="aud-card-icon">🔬</div>
          <h3>Procedūros ir tyrimai (VI 08:00–11:00)</h3>
          <ul class="aud-list">
            <li>Laboratoriniai kraujo tyrimai</li>
            <li>Elektrokardiograma (EKG) ir <strong>Holteris 24 val. EKG</strong></li>
            <li>Žaizdų perrišimai, pooperacinės žaizdos priežiūra: stebėjimas, gydymas, sutvarkymas, siūlų ištraukimas</li>
            <li><strong>Greitieji testai:</strong> D-dimerai, Troponinas, SARS-CoV-2, Grip A+B, RSV Ag, Streptokokas A</li>
          </ul>
        </article>

        <article class="aud-card">
          <div class="aud-card-icon">💧</div>
          <h3>Lašinės ir sveikatos patikrinimai</h3>
          <ul class="aud-list">
            <li>Lašinės infuzijos procedūrų kabinete</li>
            <li>Medicininė darbo pažyma</li>
            <li>Vairuotojo sveikatos medicininė pažyma</li>
            <li>Mokslo ir sporto medicininė pažyma</li>
          </ul>
        </article>

        <article class="aud-card aud-card-vaccines">
          <div class="aud-card-icon">💉</div>
          <h3>Skiepai suaugusiems</h3>
          <ul class="vaccine-list">
            <li><strong>Erkinio encefalito vakcina suaugusiems</strong> — Ticovac 0,5 ml</li>
            <li><strong>Pneumokokinė polisacharidinė konjuguota vakcina</strong> — Prevenar20</li>
            <li><strong>Difterijos, stabligės vakcina</strong> — Imovax Td adult</li>
            <li><strong>Gripo vakcina</strong> — Vaxigrip</li>
            <li>Skiepų paso išdavimas</li>
          </ul>
        </article>
      </div>
    `;
  } else {
    box.innerHTML = `
      <div class="aud-grid">
        <article class="aud-card">
          <div class="aud-card-icon">👶</div>
          <h3>Konsultacijos vaikams</h3>
          <ul class="aud-list">
            <li><strong>Šeimos gydytojas</strong> — profilaktiniai patikrinimai, ūmių ir lėtinių ligų gydymas</li>
            <li><strong>Vaikų ligų gydytojas</strong> — kūdikių ir vaikų sveikatos priežiūra</li>
            <li>Mokslo ir sporto medicininė pažyma vaikams</li>
          </ul>
        </article>

        <article class="aud-card">
          <div class="aud-card-icon">🧪</div>
          <h3>Procedūros ir tyrimai vaikams</h3>
          <ul class="aud-list">
            <li>Laboratoriniai kraujo ir kiti tyrimai (VI 08:00–11:00)</li>
            <li>Elektrokardiograma (EKG)</li>
            <li><strong>Greitieji testai:</strong> Grip A/B, Covid, RSV, Enterovirusas</li>
          </ul>
        </article>

        <article class="aud-card aud-card-vaccines" style="grid-column: 1 / -1;">
          <div class="aud-card-icon">💉</div>
          <h3>Skiepai vaikams ir skiepų paso išdavimas</h3>
          <ul class="vaccine-list vaccine-list-two-col">
            <li><strong>Erkinio encefalito vakcina vaikams</strong> — Ticovac 0,25 ml</li>
            <li><strong>Meningokoko B vakcina</strong> — Bexsero</li>
            <li><strong>Hepatito B vakcina</strong> — Engerix-B</li>
            <li><strong>Tymų, parotito, raudoniukės vakcina</strong> — Mmr Waxpro</li>
            <li><strong>Pasiutligės vakcina</strong> — Verorab</li>
            <li><strong>ŽPV vakcina</strong> — Gardasil-9</li>
            <li><strong>Difterijos, stabligės, kokliušo vakcina</strong> — Adacel</li>
            <li><strong>Difterijos, stabligės, kokliušo, poliomelito, B tipo Haemophilus vakcina</strong> — Pentaxim</li>
            <li><strong>Rotaviruso vakcina</strong> — Rotateq</li>
            <li><strong>Skiepų paso išdavimas</strong></li>
          </ul>
          <div style="margin-top:20px; padding-top:16px; border-top:1px solid #d5e6e0;">
            <strong style="display:block; margin-bottom:10px; color:#115e59;">📅 Lietuvos Respublikos vaikų profilaktinių skiepijimų kalendorius:</strong>
            <img src="vaikukalendorius.jpg" onerror="this.onerror=null; this.src='vaikukalendorius.png';" alt="Lietuvos Respublikos vaikų profilaktinių skiepijimų kalendorius" style="width:100%; max-width:920px; border-radius:14px; border:1px solid #cce3dc; display:block;">
          </div>
        </article>
      </div>
    `;
  }
}

function getNewInquiriesCount() {
  return (appState.inquiries || []).filter((q) => q.status !== "Atsakyta").length;
}

function syncStaffSessionBar() {
  const user = currentStaffUser;
  const loginBtn = document.getElementById("staffLoginOpenBtn");
  let dock = document.getElementById("staffSessionDock");

  if (!user) {
    if (loginBtn) {
      loginBtn.textContent = (I18N[currentLang] || I18N.lt).btn_staff_login;
      loginBtn.classList.remove("staff-logged-pill");
    }
    if (dock) dock.remove();
    return;
  }

  const newQCount = getNewInquiriesCount();
  const qBadge = newQCount > 0 ? ` (${newQCount})` : "";

  if (loginBtn) {
    loginBtn.textContent = `⚙️ ${user.login} • Valdymas${qBadge}`;
    loginBtn.classList.add("staff-logged-pill");
  }

  if (!dock) {
    dock = document.createElement("div");
    dock.id = "staffSessionDock";
    dock.className = "staff-session-dock";
    document.body.appendChild(dock);
  }

  dock.innerHTML = `
    <div class="container staff-dock-inner">
      <div class="staff-dock-info">
        <span class="staff-dock-dot"></span>
        <strong>${escapeHtml(user.email)}</strong>
      </div>
      <div class="staff-dock-actions">
        <button type="button" class="btn btn-secondary btn-sm" id="dockOpenInquiriesBtn">📩 Klausimai klinikai${qBadge}</button>
        <button type="button" class="btn btn-primary btn-sm" id="dockOpenAdminBtn">⚙️ Valdymo panelė</button>
        <button type="button" class="btn btn-danger btn-sm" id="dockLogoutBtn">Atsijungti</button>
      </div>
    </div>
  `;

  dock.querySelector("#dockOpenInquiriesBtn").onclick = async () => {
    await fetchInquiriesFromSupabase();
    openPortalOverlay(user, "inquiriesSection");
  };
  dock.querySelector("#dockOpenAdminBtn").onclick = async () => {
    await fetchInquiriesFromSupabase();
    openPortalOverlay(user);
  };
  dock.querySelector("#dockLogoutBtn").onclick = async () => {
    if (sb) await sb.auth.signOut();
    currentStaffUser = null;
    document.getElementById("dynamicStaffPortal")?.remove();
    syncStaffSessionBar();
  };
}

function updateLiveClinicStatus() {
  const el = document.getElementById("liveClinicStatus");
  if (!el) return;

  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();

  let isOpen = false;
  if (day >= 1 && day <= 5) {
    isOpen = minutes >= 7 * 60 && minutes < 18 * 60;
  } else if (day === 6) {
    isOpen = minutes >= 8 * 60 && minutes < 14 * 60;
  }

  const labels = {
    lt: isOpen ? "● Klinika dabar DIRBA" : "● Klinika dabar NEDIRBA",
    ru: isOpen ? "● Клиника сейчас ОТКРЫТА" : "● Клиника сейчас ЗАКРЫТА",
    pl: isOpen ? "● Klinika teraz OTWARTA" : "● Klinika teraz ZAMKNIĘTA",
    en: isOpen ? "● Clinic is OPEN now" : "● Clinic is CLOSED now"
  };

  el.textContent = labels[currentLang] || labels.lt;
  el.classList.toggle("closed", !isOpen);
}

function renderTodayStaff() {
  const grid = document.getElementById("todayStaffGrid");
  const countPill = document.getElementById("todayCountPill");
  const dateLabel = document.getElementById("todayDateLabel");
  if (!grid) return;

  const locales = { lt: "lt-LT", ru: "ru-RU", pl: "pl-PL", en: "en-GB" };
  if (dateLabel) {
    const todayStr = new Date().toLocaleDateString(locales[currentLang] || "lt-LT", {
      weekday: "long",
      month: "long",
      day: "numeric"
    });
    dateLabel.textContent = todayStr.charAt(0).toUpperCase() + todayStr.slice(1);
  }

  const allToday = appState.doctors.filter((d) => d.workingToday === true);

  const countLabels = {
    lt: `Šiandien dirba: ${allToday.length}`,
    ru: `Сегодня работают: ${allToday.length}`,
    pl: `Dziś pracuje: ${allToday.length}`,
    en: `Working today: ${allToday.length}`
  };
  if (countPill) countPill.textContent = countLabels[currentLang] || countLabels.lt;

  const shiftLabels = {
    lt: "Priėmimas šiandien:",
    ru: "Приём сегодня:",
    pl: "Przyjęcia dziś:",
    en: "Today's hours:"
  };

  const hintLabels = {
    lt: "← Slinkite į šoną arba spauskite rodykles →",
    ru: "← Листайте вбок или нажимайте стрелки →",
    pl: "← Przesuwaj w bok lub kliknij strzałki →",
    en: "← Swipe sideways or use arrows →"
  };

  if (!document.getElementById("todayCarouselControls") && grid.parentNode) {
    const controls = document.createElement("div");
    controls.id = "todayCarouselControls";
    controls.className = "today-carousel-controls";
    controls.innerHTML = `
      <span class="today-swipe-hint" id="todaySwipeHintText">${hintLabels[currentLang] || hintLabels.lt}</span>
      <div class="today-arrow-group">
        <button type="button" class="today-arrow-btn" id="todayPrevBtn" aria-label="Atgal">◀</button>
        <button type="button" class="today-arrow-btn" id="todayNextBtn" aria-label="Pirmyn">▶</button>
      </div>
    `;
    grid.parentNode.insertBefore(controls, grid);

    document.getElementById("todayPrevBtn").onclick = () => {
      grid.scrollBy({ left: -340, behavior: "smooth" });
    };
    document.getElementById("todayNextBtn").onclick = () => {
      grid.scrollBy({ left: 340, behavior: "smooth" });
    };
  } else {
    const hintEl = document.getElementById("todaySwipeHintText");
    if (hintEl) hintEl.textContent = hintLabels[currentLang] || hintLabels.lt;
  }

  if (allToday.length === 0) {
    grid.innerHTML = `<div class="today-staff-card"><p style="color:#064e3b; font-weight:600;">Ne darbo metu ūmiai susirgus kreipkitės į VšĮ Šalčininkų ligoninę (+370 38051434) arba tel. 113.</p></div>`;
    return;
  }

  grid.innerHTML = allToday
    .map((person) => {
      const initials = person.name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

      return `
        <article class="today-staff-card">
          <div>
            <div class="today-card-top">
              <div class="today-avatar">${escapeHtml(initials)}</div>
              <div>
                <h3>${escapeHtml(person.name)}</h3>
              </div>
            </div>
            <div class="today-shift-time">
              🕒 ${shiftLabels[currentLang] || shiftLabels.lt} ${escapeHtml(person.todayShift || person.hours)}
            </div>
            <p class="today-shift-note">${escapeHtml(person.todayNote || person.role)}</p>
          </div>
          <div class="today-card-footer">
            <span style="font-size:0.83rem; font-weight:600; color:#1f3d37;">📍 Saulėtoji g. 29-2</span>
            <a href="tel:+37066725724" class="btn btn-primary btn-sm">📞 +370 667 25724</a>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderNavigator() {
  const card = document.getElementById("navigResultCard");
  if (!card) return;

  const caseData = NAVIGATOR_CASES[activeCase] || NAVIGATOR_CASES.enroll;
  const content = caseData[currentLang] || caseData.lt;
  const whereLabel = {
    lt: "Kur kreiptis:",
    ru: "Куда обращаться:",
    pl: "Gdzie się zgłosić:",
    en: "Where to go:"
  };

  const btnHref = activeCase === "sick" ? "tel:113" : "tel:+37066725724";

  card.innerHTML = `
    <div>
      <h3>${escapeHtml(content.title)}</h3>
      <ul class="navig-steps-list">
        ${content.steps.map((s) => `<li><strong>✓</strong><span>${escapeHtml(s)}</span></li>`).join("")}
      </ul>
    </div>
    <div class="navig-side-box">
      <span>${whereLabel[currentLang] || whereLabel.lt}</span>
      <strong>${escapeHtml(content.where)}</strong>
      <a href="${btnHref}" class="btn btn-primary btn-full">${escapeHtml(content.btnText)}</a>
    </div>
  `;
}

function renderUrgentBanner() {
  const bar = document.getElementById("urgentNoticeBar");
  if (!bar) return;

  const u = appState.urgentNotice;
  const loc = getLocalizedObj(u.translations);
  if (!u || !u.active || !loc.title) {
    bar.classList.add("hidden");
    return;
  }

  bar.classList.remove("hidden", "type-warning", "type-urgent");
  if (u.type === "warning") bar.classList.add("type-warning");
  if (u.type === "urgent") bar.classList.add("type-urgent");

  const badges = {
    lt: { info: "Pranešimas", warning: "Dėmesio", urgent: "Skubu" },
    ru: { info: "Объявление", warning: "Внимание", urgent: "Срочно" },
    pl: { info: "Komunikat", warning: "Uwaga", urgent: "Pilne" },
    en: { info: "Notice", warning: "Attention", urgent: "Urgent" }
  };

  const badgeEl = document.getElementById("noticeBadge");
  const textEl = document.getElementById("noticeText");
  const metaEl = document.getElementById("noticeMeta");

  if (badgeEl) badgeEl.textContent = (badges[currentLang] || badges.lt)[u.type] || "Info";
  if (textEl) textEl.textContent = `${loc.title} — ${loc.body}`;
  if (metaEl) metaEl.textContent = `${u.updatedAt}`;
}

function checkAndShowUrgentPopup(force = false) {
  const modal = document.getElementById("urgentPopupModal");
  if (!modal) return;

  const u = appState.urgentNotice;
  const loc = getLocalizedObj(u.translations);
  if (!u || !u.active || !loc.title) return;
  if (!force && !u.popupOnOpen) return;

  document.getElementById("urgentPopupTitle").textContent = loc.title;
  document.getElementById("urgentPopupBody").textContent = loc.body;
  document.getElementById("urgentPopupMeta").textContent = `${u.updatedAt} • ${u.updatedBy}`;
  openAnyModal(modal);
}

function renderPosts() {
  const grid = document.getElementById("postsGrid");
  if (!grid) return;

  const sorted = [...appState.posts].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  grid.innerHTML = sorted
    .map((post) => {
      const loc = getLocalizedObj(post.translations);
      return `
        <article class="post-card ${post.pinned ? "pinned" : ""}">
          <div>
            <div class="post-top">
              <span class="post-category">${escapeHtml(post.category)}</span>
              <span class="post-date">${escapeHtml(post.date)}</span>
            </div>
            <h3>${escapeHtml(loc.title)}</h3>
            <p class="post-body">${escapeHtml(loc.body)}</p>
          </div>
          <div class="post-footer">
            <span>${escapeHtml(post.author)}</span>
            <span>${post.pinned ? "📌" : ""}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderDoctors() {
  const grid = document.getElementById("doctorsGrid");
  if (!grid) return;

  grid.innerHTML = appState.doctors
    .map((doc) => {
      const initials = doc.name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

      const statusChip = doc.workingToday
        ? `<span style="display:inline-block;margin-top:8px;background:#dcfce7;color:#166534;padding:3px 9px;border-radius:8px;font-size:0.78rem;font-weight:700;">🟢 Šiandien dirba</span>`
        : `<span style="display:inline-block;margin-top:8px;background:#f1f5f9;color:#475569;padding:3px 9px;border-radius:8px;font-size:0.78rem;font-weight:700;">⚪ Pagal grafiką</span>`;

      return `
        <article class="doctor-card">
          <div class="doctor-banner-header">
            <div class="doctor-monogram">${escapeHtml(initials)}</div>
            <div>
              <h3>${escapeHtml(doc.name)}</h3>
              <span>${escapeHtml(doc.role)}</span>
            </div>
          </div>
          <div class="doctor-card-body">
            <div>
              <div class="doctor-hours-box">🕒 ${escapeHtml(doc.hours || doc.todayShift || "")}</div>
              ${statusChip}
              ${doc.vacation ? `<div class="doctor-vacation-badge">⚠️ ${escapeHtml(doc.vacation)}</div>` : ""}
            </div>
            <div class="doctor-card-actions">
              <span style="font-size:0.83rem; color:#4b5e59;">📍 Saulėtoji g. 29-2</span>
              <a href="tel:+37066725724" class="btn btn-primary btn-sm">📞 +370 667 25724</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  const dict = I18N[lang] || I18N.lt;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] && el.children.length === 0) {
      el.textContent = dict[key];
    }
  });

  const santaBubble = document.getElementById("winterSantaBubble");
  if (santaBubble) {
    const santaTexts = {
      lt: "Kalėdų Senelis • Klauskite!",
      ru: "Дед Мороз • Спросите!",
      pl: "Św. Mikołaj • Zapytaj!",
      en: "Santa Claus • Ask us!"
    };
    santaBubble.textContent = santaTexts[lang] || santaTexts.lt;
  }

  injectTopEmergencyButtonAndModal();
  renderAudienceServices();
  syncStaffSessionBar();
  updateLiveClinicStatus();
  renderUrgentBanner();
  renderTodayStaff();
  renderNavigator();
  renderPosts();
  renderDoctors();
}

function initGlobalDelegation() {
  document.addEventListener("click", async (e) => {
    const target = e.target;

    if (target.closest("#topSkubiPagalbaBtn")) {
      e.preventDefault();
      openAnyModal(document.getElementById("skubiPagalbaModal"));
      return;
    }

    const acuteTabBtn = target.closest(".skubi-tab-btn");
    if (acuteTabBtn) {
      document.querySelectorAll(".skubi-tab-btn").forEach((b) => b.classList.remove("active"));
      acuteTabBtn.classList.add("active");
      const mode = acuteTabBtn.dataset.acuteTab;
      document.getElementById("acuteAdultList")?.classList.toggle("hidden", mode !== "adult");
      document.getElementById("acuteChildList")?.classList.toggle("hidden", mode !== "child");
      return;
    }

    const audBtn = target.closest(".aud-btn");
    if (audBtn && audBtn.dataset.aud) {
      document.querySelectorAll(".aud-btn").forEach((b) => b.classList.remove("active"));
      audBtn.classList.add("active");
      activeServiceAudience = audBtn.dataset.aud;
      renderAudienceServices();
      return;
    }

    const closeTrigger = target.closest("[data-close-modal]");
    if (closeTrigger) {
      e.preventDefault();
      const modalId = closeTrigger.getAttribute("data-close-modal");
      const modal = document.getElementById(modalId) || closeTrigger.closest(".modal-backdrop");
      closeAnyModal(modal);
      return;
    }

    const modalWrapper = target.closest(".modal-backdrop");
    if (modalWrapper) {
      if (target === modalWrapper) {
        closeAnyModal(modalWrapper);
        return;
      }
      const btn = target.closest("button");
      if (btn) {
        const txt = (btn.textContent || "").trim().toLowerCase();
        if (
          btn.classList.contains("close-modal") ||
          btn.id === "urgentPopupCloseX" ||
          txt === "supratau" ||
          txt === "понятно" ||
          txt === "rozumiem" ||
          txt === "understood"
        ) {
          e.preventDefault();
          closeAnyModal(modalWrapper);
          return;
        }
      }
    }

    if (target.closest("#staffLoginOpenBtn")) {
      e.preventDefault();
      if (currentStaffUser) {
        await fetchInquiriesFromSupabase();
        openPortalOverlay(currentStaffUser);
      } else {
        const modal = document.getElementById("loginModal");
        const emailInp = document.getElementById("loginEmail");
        const passInp = document.getElementById("loginPass");
        if (emailInp) {
          emailInp.value = "";
          emailInp.setAttribute("type", "email");
          emailInp.setAttribute("placeholder", "registratura@jasiunuklinika.lt");
        }
        if (passInp) passInp.value = "";
        openAnyModal(modal);
        setTimeout(() => emailInp?.focus(), 50);
      }
      return;
    }

    if (target.closest("#privacyOpenBtn")) {
      e.preventDefault();
      openAnyModal(document.getElementById("privacyModal"));
      return;
    }

    const langBtn = target.closest(".lang-btn");
    if (langBtn && langBtn.dataset.lang) {
      e.preventDefault();
      applyLanguage(langBtn.dataset.lang);
      return;
    }

    const navTab = target.closest(".navig-tab-btn");
    if (navTab && navTab.dataset.case) {
      document.querySelectorAll(".navig-tab-btn").forEach((b) => b.classList.remove("active"));
      navTab.classList.add("active");
      activeCase = navTab.dataset.case;
      renderNavigator();
      return;
    }

    if (target.closest("#burgerBtn")) {
      document.getElementById("navLinks")?.classList.toggle("open");
      return;
    }

    const faqBtn = target.closest(".faq-question");
    if (faqBtn) {
      faqBtn.closest(".faq-item")?.classList.toggle("open");
      return;
    }

    const copyBtn = target.closest("#copyRequisitesBtn");
    if (copyBtn) {
      const text =
        "UAB Jašiūnų Šeimos Klinika | Įmonės kodas: 305542876 | Adresas: Saulėtoji g. 29-2, Jašiūnai, Lietuva | Tel.: +370 667 25724 | El. paštas: jasiunuseimosklinika@gmail.com | Darbo laikas: Klinika I–V 07:00–18:00, VI 08:00–14:00 (Procedūrų kabinetas VI 08:00–11:00), VII Nedirbame";
      navigator.clipboard?.writeText(text);
      const old = copyBtn.textContent;
      copyBtn.textContent = "✓ Nukopijuota!";
      setTimeout(() => {
        copyBtn.textContent = old;
      }, 1800);
      return;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.active").forEach((m) => closeAnyModal(m));
    }
  });

  document.addEventListener("submit", async (e) => {
    const form = e.target;
    if (form && form.id === "loginForm") {
      e.preventDefault();
      const loginEl = form.querySelector("#loginEmail");
      const passEl = form.querySelector("#loginPass");
      const submitBtn = form.querySelector("button[type='submit']");
      const email = (loginEl?.value || "").trim();
      const password = (passEl?.value || "").trim();
      const errEl = document.getElementById("loginError");

      if (!sb) {
        if (errEl) errEl.textContent = "❌ Neužkrautas Supabase ryšys.";
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Jungiamasi...";
      }

      const { data, error } = await sb.auth.signInWithPassword({
        email,
        password
      });

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = (I18N[currentLang] || I18N.lt).btn_login_go;
      }

      if (error || !data.user) {
        if (errEl) {
          errEl.textContent = "❌ Neteisingas el. paštas arba slaptažodis.";
          errEl.style.color = "#be123c";
        }
        return;
      }

      if (errEl) errEl.textContent = "";
      if (loginEl) loginEl.value = "";
      if (passEl) passEl.value = "";

      const userEmail = data.user.email || email;
      currentStaffUser = {
        id: data.user.id,
        email: userEmail,
        login: userEmail.split("@")[0],
        name: userEmail,
        roleLabel: "Klinikos darbuotojas"
      };

      await fetchInquiriesFromSupabase();
      closeAnyModal(document.getElementById("loginModal"));
      syncStaffSessionBar();
      openPortalOverlay(currentStaffUser);
    }
  });
}

function initPatientTools() {
  const boxes = document.querySelectorAll(".prep-box");
  const counter = document.getElementById("prepCounter");
  const result = document.getElementById("prepResult");
  if (boxes.length && counter && result) {
    const updateChecklist = () => {
      const checked = Array.from(boxes).filter((b) => b.checked).length;
      counter.textContent = `${checked} / ${boxes.length}`;
      result.textContent =
        checked === boxes.length
          ? "✅ Puiku! Esate visiškai pasiruošę vizitui klinikoje."
          : checked > 0
          ? `Pažymėta: ${checked} iš ${boxes.length}`
          : "";
    };
    boxes.forEach((b) => b.addEventListener("change", updateChecklist));
  }

  const faqSearch = document.getElementById("faqSearchInput");
  if (faqSearch) {
    faqSearch.addEventListener("input", () => {
      const q = faqSearch.value.trim().toLowerCase();
      document.querySelectorAll("#faqList .faq-item").forEach((item) => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(q) ? "" : "none";
      });
    });
  }
}

function initScrollEffects() {
  const progress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTopBtn");

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      if (progress) {
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progress.style.width = `${pct}%`;
      }
      if (backToTop) {
        backToTop.classList.toggle("visible", scrollTop > 320);
      }
    },
    { passive: true }
  );

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
}

function openPortalOverlay(user, focusSectionId = null) {
  let portal = document.getElementById("dynamicStaffPortal");
  if (!portal) {
    portal = document.createElement("div");
    portal.id = "dynamicStaffPortal";
    portal.style.cssText =
      "position:fixed;inset:0;background:rgba(15,45,39,0.72);z-index:160;overflow-y:auto;padding:12px;";
    document.body.appendChild(portal);
  }

  const renderPortal = () => {
    const inquiries = appState.inquiries || [];
    const newCount = getNewInquiriesCount();

    portal.innerHTML = `
      <div class="container portal-section" style="background:#f3f7f5; border-radius:20px; padding:20px; box-shadow:0 16px 40px rgba(0,0,0,0.28); max-width:1240px;">
        <div class="portal-header">
          <div>
            <span class="role-badge">🔒 Saugus prisijungimas (Supabase)</span>
            <h2>${escapeHtml(user.email)}</h2>
            <p class="muted">Darbuotojų valdymo portalas • Visi pakeitimai išsaugomi debesijoje visiems lankytojams</p>
          </div>
          <div class="portal-header-actions">
            <button type="button" id="jumpToInquiriesBtn" class="btn btn-primary">📩 Klausimai klinikai (${newCount} nauji)</button>
            <button type="button" id="portalCloseBtn" class="btn btn-secondary">← Žiūrėti svetainę</button>
            <button type="button" id="portalLogoutBtn" class="btn btn-danger">Atsijungti</button>
          </div>
        </div>

        <div id="inquiriesSection" class="panel-box panel-box-highlight" style="border:2px solid #0f766e;">
          <div class="panel-box-head">
            <h3>📩 Klausimai klinikai • Naujų: ${newCount} / Viso: ${inquiries.length}</h3>
            <button type="button" id="refreshInquiriesBtn" class="btn btn-secondary btn-sm">↻ Atnaujinti sąrašą</button>
          </div>
          ${
            inquiries.length === 0
              ? `<p class="muted" style="padding:10px 0;">Šiuo metu gautų klausimų iš pacientų nėra.</p>`
              : `
            <div class="table-scroll">
              <table class="data-table">
                <thead>
                  <tr>
                    <th style="min-width:135px;">Data / Laikas</th>
                    <th style="min-width:160px;">Pacientas</th>
                    <th style="min-width:165px;">Telefonas atsakymui</th>
                    <th style="min-width:260px;">Užduotas klausimas</th>
                    <th style="min-width:130px;">Būsena</th>
                    <th style="min-width:210px;">Veiksmai</th>
                  </tr>
                </thead>
                <tbody>
                  ${inquiries
                    .map((q, idx) => {
                      const isAnswered = q.status === "Atsakyta";
                      const telClean = String(q.phone || "").replace(/[\s\-()]/g, "");
                      return `
                        <tr style="${isAnswered ? "background:#f0fdf4; opacity:0.86;" : "background:#fffbeb;"}">
                          <td style="font-size:0.84rem; color:#4b5e59;">${escapeHtml(q.createdAt || "")}</td>
                          <td><strong>${escapeHtml(q.name)}</strong></td>
                          <td>
                            <a href="tel:${escapeHtml(telClean)}" style="color:#0f766e; font-weight:700; text-decoration:none;">
                              📞 ${escapeHtml(q.phone)}
                            </a>
                          </td>
                          <td style="line-height:1.45; color:#132a24;">${escapeHtml(q.question)}</td>
                          <td>
                            ${
                              isAnswered
                                ? `<span style="display:inline-block; background:#dcfce7; color:#166534; padding:4px 10px; border-radius:8px; font-size:0.8rem; font-weight:700;">✓ Atsakyta</span>`
                                : `<span style="display:inline-block; background:#fef3c7; color:#92400e; padding:4px 10px; border-radius:8px; font-size:0.8rem; font-weight:700;">⏳ Naujas</span>`
                            }
                          </td>
                          <td style="display:flex; gap:6px; flex-wrap:wrap;">
                            <button type="button" class="inline-btn toggle-inq-answered" data-idx="${idx}" style="${
                              isAnswered ? "" : "background:#0f766e; color:#fff; border-color:#0f766e;"
                            }">
                              ${isAnswered ? "↺ Grąžinti į naujus" : "✓ Pažymėti kad atsakyta"}
                            </button>
                            <button type="button" class="inline-btn danger del-inq-btn" data-idx="${idx}">✕ Ištrinti</button>
                          </td>
                        </tr>
                      `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>
          `
          }
        </div>

        <div class="panel-box panel-box-emerald">
          <div class="panel-box-head">
            <h3>1. Klinikos specialistai (pažymėkite, kas dirba šiandien, keiskite grafiką arba pridėkite naują)</h3>
            <button type="button" id="resetDefaultDoctorsBtn" class="btn btn-secondary btn-sm">↺ Atstatyti visus 12 specialistų</button>
          </div>

          <form id="portalAddDoctorForm" class="inline-form-grid" style="margin-bottom:18px; background:#f0f8f5; padding:14px; border-radius:14px;">
            <div>
              <label class="muted">Pareigos arba vardas *</label>
              <input id="newDocName" placeholder="Pvz., Kardiologas" required>
            </div>
            <div>
              <label class="muted">Aprašymas / sritis *</label>
              <input id="newDocRole" placeholder="Pvz., Širdies ir kraujagyslių konsultacijos" required>
            </div>
            <div>
              <label class="muted">Darbo valandos *</label>
              <input id="newDocHours" placeholder="Pvz., II, IV: 09:00 – 15:00" required>
            </div>
            <div>
              <label class="muted">Dirba šiandien?</label>
              <select id="newDocToday">
                <option value="yes">🟢 Taip, dirba šiandien</option>
                <option value="no">⚪ Nedirba šiandien</option>
              </select>
            </div>
            <div>
              <button type="submit" class="btn btn-primary btn-full">+ Pridėti</button>
            </div>
          </form>

          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Specialistas / Pareigos</th>
                  <th style="min-width:185px;">Dirba šiandien?</th>
                  <th style="min-width:200px;">Priėmimo laikas</th>
                  <th style="min-width:160px;">Atostogos / pastaba</th>
                  <th>Veiksmai</th>
                </tr>
              </thead>
              <tbody>
                ${appState.doctors
                  .map(
                    (d, idx) => `
                  <tr>
                    <td>
                      <input class="inline-select" id="docName_${idx}" value="${escapeHtml(d.name)}" style="font-weight:700; margin-bottom:4px;">
                      <input class="inline-select" id="docRole_${idx}" value="${escapeHtml(d.role)}" style="font-size:0.82rem;">
                    </td>
                    <td>
                      <select class="inline-select instant-doc-work" data-idx="${idx}" id="docWork_${idx}">
                        <option value="yes" ${d.workingToday === true ? "selected" : ""}>🟢 Taip, dirba šiandien</option>
                        <option value="no" ${d.workingToday !== true ? "selected" : ""}>⚪ Nedirba šiandien</option>
                      </select>
                    </td>
                    <td><input class="inline-select" id="docHours_${idx}" value="${escapeHtml(d.hours)}"></td>
                    <td><input class="inline-select" id="docVac_${idx}" placeholder="Pvz., Atostogauja" value="${escapeHtml(d.vacation || "")}"></td>
                    <td style="display:flex; gap:6px; flex-wrap:wrap;">
                      <button type="button" class="inline-btn save-doc-full" data-idx="${idx}">Išsaugoti</button>
                      <button type="button" class="inline-btn danger del-doc-btn" data-idx="${idx}">✕</button>
                    </td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel-box panel-box-highlight">
          <div class="panel-box-head">
            <h3>2. „Skubu“ pranešimas viršuje ir iššokantis langas</h3>
          </div>
          <form id="portalUrgentForm" class="inline-form-grid">
            <div>
              <label class="muted">Būsena svetainėje</label>
              <select id="urgActive">
                <option value="yes" ${appState.urgentNotice.active ? "selected" : ""}>Įjungtas</option>
                <option value="no" ${!appState.urgentNotice.active ? "selected" : ""}>Išjungtas</option>
              </select>
            </div>
            <div>
              <label class="muted">Svarbos lygis</label>
              <select id="urgType">
                <option value="urgent" ${appState.urgentNotice.type === "urgent" ? "selected" : ""}>🔴 Skubu</option>
                <option value="warning" ${appState.urgentNotice.type === "warning" ? "selected" : ""}>🟠 Dėmesio</option>
                <option value="info" ${appState.urgentNotice.type === "info" ? "selected" : ""}>🟢 Pranešimas</option>
              </select>
            </div>
            <div>
              <label class="muted">Iššokantis langas atidarius</label>
              <select id="urgPopup">
                <option value="no" ${!appState.urgentNotice.popupOnOpen ? "selected" : ""}>Tik juosta viršuje</option>
                <option value="yes" ${appState.urgentNotice.popupOnOpen ? "selected" : ""}>Taip, iššoka atidarius</option>
              </select>
            </div>
            <div>
              <label class="muted">Antraštė</label>
              <input id="urgTitle" value="${escapeHtml(getLocalizedObj(appState.urgentNotice.translations).title)}" required>
            </div>
            <div>
              <label class="muted">Tekstas pacientams</label>
              <input id="urgBody" value="${escapeHtml(getLocalizedObj(appState.urgentNotice.translations).body)}" required>
            </div>
            <div>
              <button type="submit" class="btn btn-primary btn-full" id="urgSaveBtn">Išsaugoti ir išversti</button>
            </div>
          </form>
        </div>

        <div class="panel-box">
          <div class="panel-box-head">
            <h3>3. Skelbimai ir naujienos</h3>
          </div>
          <form id="portalNewPostForm" class="inline-form-grid" style="margin-bottom:18px;">
            <div>
              <label class="muted">Kategorija</label>
              <select id="newPostCat">
                <option value="Aktualijos">Aktualijos</option>
                <option value="Skiepai">Skiepai</option>
                <option value="Skubu">Skubu</option>
                <option value="Grafikas">Grafikas</option>
              </select>
            </div>
            <div>
              <label class="muted">Antraštė</label>
              <input id="newPostTitle" placeholder="Antraštė..." required>
            </div>
            <div>
              <label class="muted">Skelbimo tekstas</label>
              <input id="newPostBody" placeholder="Tekstas pacientams..." required>
            </div>
            <div>
              <label class="muted">Prisegti viršuje?</label>
              <select id="newPostPin">
                <option value="no">Ne</option>
                <option value="yes">📌 Taip</option>
              </select>
            </div>
            <div>
              <button type="submit" class="btn btn-primary btn-full" id="newPostBtn">Paskelbti</button>
            </div>
          </form>

          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Kategorija</th>
                  <th>Antraštė</th>
                  <th>Veiksmai</th>
                </tr>
              </thead>
              <tbody>
                ${appState.posts
                  .map(
                    (p, idx) => `
                  <tr>
                    <td>${escapeHtml(p.date)}</td>
                    <td><strong>${escapeHtml(p.category)}</strong></td>
                    <td>${p.pinned ? "📌 " : ""}${escapeHtml(getLocalizedObj(p.translations).title)}</td>
                    <td style="display:flex; gap:6px;">
                      <button type="button" class="inline-btn toggle-pin-post" data-idx="${idx}">${p.pinned ? "Atsegti" : "📌 Prisegti"}</button>
                      <button type="button" class="inline-btn danger delete-post-btn" data-idx="${idx}">Ištrinti</button>
                    </td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    portal.querySelector("#jumpToInquiriesBtn").onclick = () => {
      portal.querySelector("#inquiriesSection")?.scrollIntoView({ behavior: "smooth" });
    };

    portal.querySelector("#refreshInquiriesBtn").onclick = async () => {
      await fetchInquiriesFromSupabase();
      renderPortal();
    };

    portal.querySelector("#portalCloseBtn").onclick = () => {
      portal.remove();
      applyLanguage(currentLang);
    };

    portal.querySelector("#portalLogoutBtn").onclick = async () => {
      if (sb) await sb.auth.signOut();
      currentStaffUser = null;
      portal.remove();
      applyLanguage(currentLang);
    };

    portal.querySelectorAll(".toggle-inq-answered").forEach((btn) => {
      btn.onclick = async () => {
        const i = Number(btn.dataset.idx);
        const item = appState.inquiries[i];
        const nextStatus = item.status === "Atsakyta" ? "Naujas" : "Atsakyta";
        item.status = nextStatus;
        if (sb && item.id) {
          await sb.from("inquiries").update({ status: nextStatus }).eq("id", item.id);
        }
        syncStaffSessionBar();
        renderPortal();
      };
    });

    portal.querySelectorAll(".del-inq-btn").forEach((btn) => {
      btn.onclick = async () => {
        const i = Number(btn.dataset.idx);
        const item = appState.inquiries[i];
        if (sb && item && item.id) {
          await sb.from("inquiries").delete().eq("id", item.id);
        }
        appState.inquiries.splice(i, 1);
        syncStaffSessionBar();
        renderPortal();
      };
    });

    portal.querySelector("#resetDefaultDoctorsBtn").onclick = async () => {
      appState.doctors = JSON.parse(JSON.stringify(DEFAULT_DATA.doctors));
      await savePublicDataToSupabase();
      renderDoctors();
      renderTodayStaff();
      renderPortal();
    };

    portal.querySelector("#portalAddDoctorForm").onsubmit = async (e) => {
      e.preventDefault();
      const name = portal.querySelector("#newDocName").value.trim();
      const role = portal.querySelector("#newDocRole").value.trim();
      const hours = portal.querySelector("#newDocHours").value.trim();
      const workingToday = portal.querySelector("#newDocToday").value === "yes";

      appState.doctors.push({
        id: "d" + Date.now(),
        name,
        role,
        hours,
        vacation: "",
        workingToday,
        todayShift: hours,
        todayNote: role
      });
      await savePublicDataToSupabase();
      renderDoctors();
      renderTodayStaff();
      renderPortal();
    };

    portal.querySelectorAll(".instant-doc-work").forEach((sel) => {
      sel.onchange = async () => {
        const i = Number(sel.dataset.idx);
        appState.doctors[i].workingToday = sel.value === "yes";
        await savePublicDataToSupabase();
        renderDoctors();
        renderTodayStaff();
      };
    });

    portal.querySelectorAll(".save-doc-full").forEach((btn) => {
      btn.onclick = async () => {
        const i = Number(btn.dataset.idx);
        appState.doctors[i].name = portal.querySelector(`#docName_${i}`).value.trim();
        appState.doctors[i].role = portal.querySelector(`#docRole_${i}`).value.trim();
        appState.doctors[i].workingToday = portal.querySelector(`#docWork_${i}`).value === "yes";
        appState.doctors[i].hours = portal.querySelector(`#docHours_${i}`).value.trim();
        appState.doctors[i].todayShift = appState.doctors[i].hours;
        appState.doctors[i].todayNote = appState.doctors[i].role;
        appState.doctors[i].vacation = portal.querySelector(`#docVac_${i}`).value.trim();
        await savePublicDataToSupabase();
        btn.textContent = "✓";
        renderDoctors();
        renderTodayStaff();
      };
    });

    portal.querySelectorAll(".del-doc-btn").forEach((btn) => {
      btn.onclick = async () => {
        const i = Number(btn.dataset.idx);
        appState.doctors.splice(i, 1);
        await savePublicDataToSupabase();
        renderDoctors();
        renderTodayStaff();
        renderPortal();
      };
    });

    portal.querySelectorAll(".toggle-pin-post").forEach((btn) => {
      btn.onclick = async () => {
        const i = Number(btn.dataset.idx);
        appState.posts[i].pinned = !appState.posts[i].pinned;
        await savePublicDataToSupabase();
        renderPosts();
        renderPortal();
      };
    });

    portal.querySelectorAll(".delete-post-btn").forEach((btn) => {
      btn.onclick = async () => {
        const i = Number(btn.dataset.idx);
        appState.posts.splice(i, 1);
        await savePublicDataToSupabase();
        renderPosts();
        renderPortal();
      };
    });

    portal.querySelector("#portalUrgentForm").onsubmit = async (e) => {
      e.preventDefault();
      const btn = portal.querySelector("#urgSaveBtn");
      btn.disabled = true;
      btn.textContent = "Verčiama...";
      const title = portal.querySelector("#urgTitle").value.trim();
      const body = portal.querySelector("#urgBody").value.trim();
      const translations = await autoTranslateAllLanguages(currentLang, title, body);
      const showPopup = portal.querySelector("#urgPopup").value === "yes";

      appState.urgentNotice = {
        active: portal.querySelector("#urgActive").value === "yes",
        type: portal.querySelector("#urgType").value,
        popupOnOpen: showPopup,
        updatedAt: getLithuaniaTimestamp(),
        updatedBy: user.email,
        translations
      };
      await savePublicDataToSupabase();
      renderUrgentBanner();
      btn.disabled = false;
      btn.textContent = "✓ Išsaugota";
      if (appState.urgentNotice.active && showPopup) checkAndShowUrgentPopup(true);
    };

    portal.querySelector("#portalNewPostForm").onsubmit = async (e) => {
      e.preventDefault();
      const btn = portal.querySelector("#newPostBtn");
      btn.disabled = true;
      btn.textContent = "Verčiama...";
      const cat = portal.querySelector("#newPostCat").value;
      const title = portal.querySelector("#newPostTitle").value.trim();
      const body = portal.querySelector("#newPostBody").value.trim();
      const pinned = portal.querySelector("#newPostPin").value === "yes";
      const translations = await autoTranslateAllLanguages(currentLang, title, body);

      appState.posts.unshift({
        id: "p" + Date.now(),
        category: cat,
        pinned,
        date: getLithuaniaTimestamp().slice(0, 10),
        author: user.email,
        translations
      });
      await savePublicDataToSupabase();
      renderPosts();
      renderPortal();
    };
  };

  renderPortal();

  if (focusSectionId) {
    setTimeout(() => {
      portal.querySelector(`#${focusSectionId}`)?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  }
}

function initChatWidget() {
  const toggleBtn = document.getElementById("chatToggleBtn");
  const closeBtn = document.getElementById("chatCloseBtn");
  const win = document.getElementById("chatWindow");
  const msgs = document.getElementById("chatMessages");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const aiView = document.getElementById("chatAiView");
  const humanView = document.getElementById("chatHumanView");

  if (!toggleBtn || !win || !msgs) return;

  const addMsg = (text, who) => {
    const div = document.createElement("div");
    div.className = `msg-bubble ${who === "user" ? "msg-user" : "msg-ai"}`;
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  };

  addMsg(
    "Sveiki! Klinikos darbo laikas: I–V 07:00–18:00, VI 08:00–14:00 (procedūrų kabinetas VI 08:00–11:00). Klauskite apie Medicina Practica kraujo tyrimus, skiepus ar specialistus. Tel. +370 667 25724.",
    "ai"
  );

  const getBotReply = (q) => {
    const s = q.toLowerCase();
    if (s.includes("laik") || s.includes("darb") || s.includes("час") || s.includes("proced")) {
      return "Klinikos darbo laikas: I–V 07:00–18:00, VI 08:00–14:00, VII Nedirbame. Procedūrų kabinetas šeštadieniais dirba 08:00–11:00. Adresas: Saulėtoji g. 29-2, Jašiūnai. Tel. +370 667 25724.";
    }
    if (s.includes("tyrim") || s.includes("krauj") || s.includes("анализ")) {
      return "Atliekami Medicina Practica biocheminiai, bendrieji, mikrobiologiniai, alergenų, genetiniai, infekcijų sukėlėjų DNR ir hormonų tyrimai bei greitieji testai. Procedūrų kabinetas VI dirba 08:00–11:00. Tel. +370 667 25724.";
    }
    if (s.includes("skiep") || s.includes("vakcin") || s.includes("привив")) {
      return "Skiepijame vaikus ir suaugusius (Ticovac, Bexsero, Engerix-B, Mmr Waxpro, Verorab, Gardasil-9, Adacel, Pentaxim, Rotateq, Prevenar20, Imovax Td, Vaxigrip) bei išduodame skiepų pasą.";
    }
    if (s.includes("prisiraš") || s.includes("прикреп")) {
      return "Prisirašymas nemokamas — užpildykite prašymą registratūroje Saulėtoji g. 29-2 arba esveikata.lt. Tel. +370 667 25724.";
    }
    return "Dėl tikslios informacijos skambinkite registratūrai tel. +370 667 25724 arba rašykite jasiunuseimosklinika@gmail.com. Ne darbo metu skubios pagalbos tel. 113.";
  };

  toggleBtn.addEventListener("click", () => win.classList.toggle("hidden"));
  closeBtn?.addEventListener("click", () => win.classList.add("hidden"));

  document.querySelectorAll(".quick-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.dataset.q || chip.textContent;
      addMsg(q, "user");
      setTimeout(() => addMsg(getBotReply(q), "ai"), 260);
    });
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    addMsg(q, "user");
    input.value = "";
    setTimeout(() => addMsg(getBotReply(q), "ai"), 260);
  });

  document.getElementById("openHumanFormBtn")?.addEventListener("click", () => {
    aiView?.classList.add("hidden");
    humanView?.classList.remove("hidden");
  });

  document.getElementById("backToAiBtn")?.addEventListener("click", () => {
    humanView?.classList.add("hidden");
    aiView?.classList.remove("hidden");
  });

  const phoneInput = document.getElementById("inqPhone");
  const inquiryForm = document.getElementById("humanInquiryForm");
  const st = document.getElementById("inqStatus");
  const submitBtn = inquiryForm?.querySelector("button[type='submit']");

  if (phoneInput) {
    phoneInput.setAttribute("placeholder", "+370 6XX XXXXX arba 8 6XX XXXXX");
    phoneInput.setAttribute("required", "required");
    phoneInput.addEventListener("input", () => {
      if (submitBtn) submitBtn.disabled = false;
      if (st && st.textContent.startsWith("❌")) st.textContent = "";
    });
  }

  inquiryForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameVal = document.getElementById("inqName").value.trim();
    const phoneVal = document.getElementById("inqPhone").value.trim();
    const questionVal = document.getElementById("inqText").value.trim();
    const btn = e.target.querySelector("button[type='submit']");

    if (btn) btn.disabled = false;

    if (!nameVal || !questionVal) {
      if (st) {
        st.textContent = "❌ Užpildykite vardą ir klausimą.";
        st.style.color = "#be123c";
      }
      return;
    }

    if (!isValidPhoneNumber(phoneVal)) {
      if (st) {
        st.textContent =
          "❌ Įveskite teisingą telefono numerį (pvz., +370 612 34567 arba 8 612 34567).";
        st.style.color = "#be123c";
      }
      phoneInput?.focus();
      return;
    }

    if (btn) btn.disabled = true;
    if (st) {
      st.textContent = "Siunčiama...";
      st.style.color = "inherit";
    }

    let savedOk = false;
    try {
      if (sb) {
        const { error } = await sb.from("inquiries").insert([
          {
            name: nameVal,
            phone: phoneVal,
            question: questionVal,
            status: "Naujas"
          }
        ]);
        savedOk = !error;
      }
    } catch {
      savedOk = false;
    } finally {
      if (btn) btn.disabled = false;
    }

    if (savedOk) {
      if (currentStaffUser) {
        await fetchInquiriesFromSupabase();
      }
      if (st) {
        st.textContent = "✅ Žinutė perduota registratūrai! Atsakysime nurodytu telefonu.";
        st.style.color = "#115e59";
      }
      e.target.reset();
    } else if (st) {
      st.textContent = "❌ Nepavyko išsiųsti žinutės. Patikrinkite ryšį arba skambinkite +370 667 25724.";
      st.style.color = "#be123c";
    }
  });
}

function initWinterTheme() {
  if (!WINTER_THEME_ENABLED) return;

  const style = document.createElement("style");
  style.id = "winter-theme-styles";
  style.textContent = `
    body.winter-mode {
      background: linear-gradient(180deg, #e5f3f0 0%, #f2f9f7 30%, #e7f2ef 70%, #dfece8 100%) !important;
      position: relative;
      overflow-x: hidden;
    }

    /* Еловые ветки с шариками в верхних углах шапки */
    header, .site-header, .navbar {
      position: relative;
    }
    .winter-header-branch {
      position: fixed;
      top: 0;
      width: 210px;
      height: 115px;
      pointer-events: none;
      z-index: 120;
    }
    .winter-header-branch.left { left: 0; }
    .winter-header-branch.right { right: 0; transform: scaleX(-1); }

    /* Светящаяся гирлянда под шапкой */
    .winter-garland-strip {
      position: relative;
      width: 100%;
      height: 18px;
      pointer-events: none;
      z-index: 45;
      overflow: hidden;
      margin-top: -2px;
    }
    @keyframes bulbGlowA {
      0%, 100% { opacity: 1; filter: drop-shadow(0 0 5px currentColor); }
      50% { opacity: 0.4; filter: none; }
    }
    @keyframes bulbGlowB {
      0%, 100% { opacity: 0.4; filter: none; }
      50% { opacity: 1; filter: drop-shadow(0 0 5px currentColor); }
    }
    .w-bulb-1 { animation: bulbGlowA 2s infinite ease-in-out; }
    .w-bulb-2 { animation: bulbGlowB 2s infinite ease-in-out; }

    /* Большие нарядные ёлки с подарками по бокам Hero-секции */
    .hero, .hero-section, main > section:first-of-type {
      position: relative;
      overflow: visible !important;
    }
    .winter-big-tree {
      position: absolute;
      bottom: -8px;
      width: 128px;
      height: 175px;
      pointer-events: none;
      z-index: 8;
      filter: drop-shadow(0 8px 14px rgba(10, 54, 32, 0.14));
      animation: treeSwayGentle 5.5s infinite ease-in-out;
      transform-origin: bottom center;
    }
    .winter-big-tree.left { left: 4px; }
    .winter-big-tree.right { right: 4px; }

    /* Дополнительные ёлочки внизу страницы перед футером */
    footer, .footer {
      position: relative;
      overflow: visible !important;
    }
    .winter-footer-trees {
      position: absolute;
      top: -54px;
      right: 28px;
      width: 130px;
      height: 60px;
      pointer-events: none;
      z-index: 10;
    }

    @keyframes treeSwayGentle {
      0%, 100% { transform: rotate(0deg); }
      50% { transform: rotate(1.1deg); }
    }

    /* Снежные шапки и еловые веточки на карточках */
    .card, .post-card, .doctor-card, .why-card, .aud-card, .today-staff-card {
      position: relative;
    }
    .card::before, .post-card::before, .doctor-card::before, .today-staff-card::before {
      content: "";
      position: absolute;
      top: -5px;
      left: 16px;
      width: 58px;
      height: 14px;
      background: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 14"><path d="M0,14 Q12,3 28,6 T60,14 Z" fill="%23ffffff"/><path d="M4,13 Q15,5 30,8 T56,14 Z" fill="%23dff0ec"/></svg>') no-repeat;
      background-size: contain;
      pointer-events: none;
      z-index: 5;
    }

    /* ДЕД МОРОЗ: сидит над кнопкой, а при открытии чата — прямо на крышке окошка сверху! */
    #winterSantaChatWrapper {
      position: fixed;
      right: 22px;
      bottom: 72px;
      z-index: 1005;
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      user-select: none;
      transition: all 0.32s cubic-bezier(0.22, 1, 0.36, 1);
    }
    #winterSantaChatWrapper:hover {
      transform: translateY(-4px) scale(1.04);
    }

    /* Состояние, когда окно "Klauskite klinikos" открыто — Дед Мороз сидит сверху на окне */
    #winterSantaChatWrapper.on-chat-window {
      position: absolute;
      top: -68px;
      right: 36px;
      bottom: auto;
      z-index: 1010;
    }

    .santa-bubble {
      background: #ffffff;
      color: #064e3b;
      border: 1.5px solid #9fd3c5;
      box-shadow: 0 6px 18px rgba(13, 73, 62, 0.16);
      font-size: 11px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 999px;
      margin-bottom: -6px;
      white-space: nowrap;
      position: relative;
      animation: santaBubbleFloat 3s infinite ease-in-out;
    }
    #winterSantaChatWrapper.on-chat-window .santa-bubble {
      position: absolute;
      right: 78px;
      top: 16px;
      margin-bottom: 0;
    }

    @keyframes santaBubbleFloat {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-2px); }
    }
    @keyframes santaSitSwing {
      0%, 100% { transform: rotate(0deg); }
      30% { transform: rotate(-2.5deg); }
      70% { transform: rotate(2.5deg); }
    }
    .santa-character-svg {
      width: 86px;
      height: 86px;
      filter: drop-shadow(0 6px 12px rgba(6, 78, 59, 0.24));
      animation: santaSitSwing 3.6s infinite ease-in-out;
      transform-origin: bottom center;
    }

    /* Убедимся, что окно чата разрешает Деду Морозу сидеть на крышке */
    #chatWindow {
      overflow: visible !important;
    }

    /* Снег */
    #winterSnowCanvas {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 995;
    }

@media (max-width: 1380px) {
      .winter-header-branch,
      .winter-big-tree,
      .winter-footer-trees {
        display: none !important;
      }
    }

    @media (max-width: 768px) {
      #winterSantaChatWrapper { right: 12px; bottom: 64px; }
      #winterSantaChatWrapper.on-chat-window { top: -52px; right: 18px; }
      .santa-character-svg { width: 58px; height: 58px; }
      .santa-bubble { font-size: 10px; padding: 3px 8px; }
    }
  `;
  document.head.appendChild(style);
  document.body.classList.add("winter-mode");

  // 1. Еловые лапы с шариками в верхних углах экрана
  const branchSvg = `
    <svg viewBox="0 0 210 115" xmlns="http://www.w3.org/2000/svg">
      <path d="M-5,-5 Q75,28 155,12 T205,4" stroke="#064e3b" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-5,10 Q55,58 125,52" stroke="#0f5132" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M0,25 Q32,82 72,96" stroke="#14532d" stroke-width="6" fill="none" stroke-linecap="round"/>
      <!-- Хвоя -->
      <path d="M10,2 L32,26 M28,6 L52,32 M48,10 L74,34 M70,12 L96,34 M95,12 L122,30 M120,10 L146,24 M15,24 L42,56 M36,34 L66,64 M58,42 L90,68 M10,48 L36,84 M24,62 L52,96" stroke="#166534" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Снежок на ветках -->
      <ellipse cx="42" cy="14" rx="18" ry="6" fill="#ffffff" opacity="0.9"/>
      <ellipse cx="105" cy="15" rx="16" ry="5" fill="#ffffff" opacity="0.85"/>
      <ellipse cx="32" cy="48" rx="14" ry="5" fill="#ffffff" opacity="0.85"/>
      <!-- Новогодние шарики -->
      <circle cx="58" cy="36" r="7" fill="#ef4444"/>
      <circle cx="56" cy="34" r="2" fill="#fca5a5"/>
      <circle cx="112" cy="32" r="6.5" fill="#facc15"/>
      <circle cx="110" cy="30" r="2" fill="#fef9c3"/>
      <circle cx="158" cy="20" r="6" fill="#3b82f6"/>
      <circle cx="78" cy="66" r="6.5" fill="#ef4444"/>
      <circle cx="48" cy="92" r="6" fill="#facc15"/>
    </svg>`;

  if (!document.getElementById("winterBranchLeft")) {
    const bL = document.createElement("div");
    bL.id = "winterBranchLeft";
    bL.className = "winter-header-branch left";
    bL.innerHTML = branchSvg;
    document.body.appendChild(bL);

    const bR = document.createElement("div");
    bR.id = "winterBranchRight";
    bR.className = "winter-header-branch right";
    bR.innerHTML = branchSvg;
    document.body.appendChild(bR);
  }

  // 2. Светящаяся гирлянда под шапкой сайта
  const header = document.querySelector("header") || document.querySelector(".navbar");
  if (header && !document.getElementById("winterGarlandStrip")) {
    const strip = document.createElement("div");
    strip.id = "winterGarlandStrip";
    strip.className = "winter-garland-strip";
    let bulbs = "";
    const colors = ["#ef4444", "#facc15", "#10b981", "#3b82f6"];
    for (let i = 0; i < 48; i++) {
      const x = i * 42 + 14;
      const c = colors[i % colors.length];
      const cls = i % 2 === 0 ? "w-bulb-1" : "w-bulb-2";
      bulbs += `<circle cx="${x}" cy="9" r="4" fill="${c}" color="${c}" class="${cls}"/>`;
    }
    strip.innerHTML = `<svg viewBox="0 0 1920 18" preserveAspectRatio="none" style="width:100%;height:18px;display:block;">
      <path d="M0,2 Q21,11 42,2 T84,2 T126,2 T168,2 T210,2 T252,2 T294,2 T336,2 T378,2 T420,2 T462,2 T504,2 T546,2 T588,2 T630,2 T672,2 T714,2 T756,2 T798,2 T840,2 T882,2 T924,2 T966,2 T1008,2 T1050,2 T1092,2 T1134,2 T1176,2 T1218,2 T1260,2 T1302,2 T1344,2 T1386,2 T1428,2 T1470,2 T1512,2 T1554,2 T1596,2 T1638,2 T1680,2 T1722,2 T1764,2 T1806,2 T1848,2 T1890,2 T1920,2" fill="none" stroke="#064e3b" stroke-width="1.5"/>
      ${bulbs}
    </svg>`;
    header.insertAdjacentElement("afterend", strip);
  }

  // 3. Праздничные ёлки с подарками по бокам главного блока
  const firstSection = document.querySelector("main > section") || document.querySelector(".hero");
  if (firstSection && !firstSection.querySelector(".winter-big-tree")) {
    const richTreeSvg = `
      <svg viewBox="0 0 120 165" xmlns="http://www.w3.org/2000/svg">
        <!-- Снежный сугроб -->
        <ellipse cx="60" cy="152" rx="48" ry="10" fill="#ffffff"/>
        <ellipse cx="60" cy="152" rx="38" ry="7" fill="#dff0ec"/>
        <!-- Ствол -->
        <rect x="53" y="132" width="14" height="22" rx="3" fill="#6b3e1b"/>
        <!-- Ярусы ёлки -->
        <polygon points="60,14 24,58 96,58" fill="#0f5132"/>
        <polygon points="60,38 16,88 104,88" fill="#136941"/>
        <polygon points="60,64 10,116 110,116" fill="#0f462a"/>
        <polygon points="60,90 4,138 116,138" fill="#0a3620"/>
        <!-- Снег на лапах -->
        <path d="M60,14 L44,40 Q60,47 76,40 Z" fill="#ffffff" opacity="0.88"/>
        <path d="M60,38 L34,76 Q60,83 86,76 Z" fill="#ffffff" opacity="0.85"/>
        <path d="M60,64 L26,104 Q60,111 94,104 Z" fill="#ffffff" opacity="0.82"/>
        <!-- Золотая звезда -->
        <polygon points="60,2 64,11 74,11 66,17 69,26 60,20 51,26 54,17 46,11 56,11" fill="#fbbf24"/>
        <!-- Шары -->
        <circle cx="44" cy="50" r="4.2" fill="#ef4444"/>
        <circle cx="76" cy="52" r="4.2" fill="#38bdf8"/>
        <circle cx="48" cy="78" r="4.5" fill="#facc15"/>
        <circle cx="72" cy="80" r="4.5" fill="#ef4444"/>
        <circle cx="34" cy="108" r="4.8" fill="#38bdf8"/>
        <circle cx="62" cy="105" r="4.8" fill="#facc15"/>
        <circle cx="86" cy="109" r="4.8" fill="#ef4444"/>
        <circle cx="26" cy="130" r="5" fill="#facc15"/>
        <circle cx="92" cy="129" r="5" fill="#38bdf8"/>
        <!-- Гирлянда -->
        <path d="M36,48 Q60,60 84,48 M26,82 Q60,96 94,82 M18,114 Q60,130 102,114" fill="none" stroke="#fef08a" stroke-width="1.8" stroke-dasharray="3,3"/>
        <!-- Подарки под ёлкой -->
        <rect x="20" y="136" width="18" height="15" rx="2" fill="#ef4444"/>
        <rect x="27" y="136" width="4" height="15" fill="#facc15"/>
        <rect x="20" y="142" width="18" height="3.5" fill="#facc15"/>
        <rect x="80" y="138" width="16" height="13" rx="2" fill="#2563eb"/>
        <rect x="86" y="138" width="3.5" height="13" fill="#ffffff"/>
      </svg>`;

    const tL = document.createElement("div");
    tL.className = "winter-big-tree left";
    tL.innerHTML = richTreeSvg;
    firstSection.appendChild(tL);

    const tR = document.createElement("div");
    tR.className = "winter-big-tree right";
    tR.innerHTML = richTreeSvg;
    firstSection.appendChild(tR);
  }

  // Мини-ёлочки на футере
  const footer = document.querySelector("footer") || document.querySelector(".footer");
  if (footer && !footer.querySelector(".winter-footer-trees")) {
    const fTrees = document.createElement("div");
    fTrees.className = "winter-footer-trees";
    fTrees.innerHTML = `
      <svg viewBox="0 0 130 60" xmlns="http://www.w3.org/2000/svg">
        <polygon points="30,6 10,34 50,34" fill="#0f5132"/>
        <polygon points="30,20 6,54 54,54" fill="#0a3620"/>
        <circle cx="24" cy="30" r="2.5" fill="#ef4444"/>
        <circle cx="36" cy="44" r="2.5" fill="#facc15"/>
        <polygon points="85,12 68,36 102,36" fill="#136941"/>
        <polygon points="85,24 64,54 106,54" fill="#0f5132"/>
        <circle cx="80" cy="32" r="2.5" fill="#38bdf8"/>
        <circle cx="92" cy="45" r="2.5" fill="#ef4444"/>
      </svg>`;
    footer.appendChild(fTrees);
  }

  // 4. ДЕД МОРОЗ: сидит над кнопкой, а при открытии чата пересаживается сверху на окно!
  const chatBtn = document.getElementById("chatToggleBtn");
  const chatWin = document.getElementById("chatWindow");
  if (chatBtn && !document.getElementById("winterSantaChatWrapper")) {
    const santaTexts = {
      lt: "Kalėdų Senelis • Klauskite!",
      ru: "Дед Мороз • Спросите!",
      pl: "Św. Mikołaj • Zapytaj!",
      en: "Santa Claus • Ask us!"
    };

    const santa = document.createElement("div");
    santa.id = "winterSantaChatWrapper";
    santa.title = "Klauskite klinikos";
    santa.innerHTML = `
      <span class="santa-bubble" id="winterSantaBubble">${santaTexts[currentLang] || santaTexts.lt}</span>
      <svg class="santa-character-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <!-- Мешок с подарками -->
        <path d="M10,82 C8,65 26,64 28,82 Z" fill="#991b1b"/>
        <path d="M15,69 L19,63 L23,69" fill="none" stroke="#facc15" stroke-width="2"/>
        <!-- Шуба -->
        <path d="M22,86 C22,62 78,62 78,86 Z" fill="#dc2626"/>
        <rect x="46" y="64" width="8" height="22" fill="#ffffff"/>
        <rect x="23" y="79" width="54" height="6" rx="2.5" fill="#1f2937"/>
        <rect x="43" y="76" width="14" height="10" rx="2" fill="none" stroke="#facc15" stroke-width="2.2"/>
        <!-- Свешенные ножки и чёрные сапожки (сидит на краю окна!) -->
        <rect x="33" y="85" width="10" height="8" rx="3" fill="#dc2626"/>
        <rect x="57" y="85" width="10" height="8" rx="3" fill="#dc2626"/>
        <ellipse cx="36" cy="94" rx="8" ry="4.5" fill="#111827"/>
        <ellipse cx="64" cy="94" rx="8" ry="4.5" fill="#111827"/>
        <!-- Рукавицы -->
        <circle cx="20" cy="74" r="5" fill="#dc2626"/>
        <circle cx="80" cy="72" r="5" fill="#dc2626"/>
        <!-- Лицо -->
        <circle cx="50" cy="43" r="18" fill="#fed7aa"/>
        <circle cx="50" cy="45" r="4" fill="#f87171"/>
        <circle cx="43" cy="39" r="2.1" fill="#1e293b"/>
        <circle cx="57" cy="39" r="2.1" fill="#1e293b"/>
        <path d="M40,34 Q43,32 46,34 M54,34 Q57,32 60,34" stroke="#ffffff" stroke-width="2" fill="none"/>
        <!-- Пушистая борода -->
        <path d="M29,45 C27,71 73,71 71,45 C65,51 35,51 29,45 Z" fill="#ffffff"/>
        <path d="M36,48 Q43,43 50,48 Q57,43 64,48 Q57,54 50,51 Q43,54 36,48 Z" fill="#f8fafc"/>
        <!-- Шапка с помпоном -->
        <path d="M30,32 C33,10 65,9 75,30 L83,37 L68,36 C64,29 36,29 30,32 Z" fill="#dc2626"/>
        <rect x="28" y="29" width="44" height="8.5" rx="4" fill="#ffffff"/>
        <circle cx="84" cy="38" r="5.5" fill="#ffffff"/>
      </svg>
    `;
    santa.addEventListener("click", () => {
      if (chatWin && chatWin.classList.contains("hidden")) {
        chatBtn.click();
      }
    });
    document.body.appendChild(santa);

    // Следим за открытием/закрытием окна чата и пересаживаем Деда Мороза на крышку окна!
    const syncSantaPosition = () => {
      if (!chatWin) return;
      const isChatOpen = !chatWin.classList.contains("hidden");
      if (isChatOpen) {
        santa.classList.add("on-chat-window");
        if (santa.parentElement !== chatWin) {
          chatWin.appendChild(santa);
        }
      } else {
        santa.classList.remove("on-chat-window");
        if (santa.parentElement !== document.body) {
          document.body.appendChild(santa);
        }
      }
    };

    if (chatWin) {
      const observer = new MutationObserver(syncSantaPosition);
      observer.observe(chatWin, { attributes: true, attributeFilter: ["class", "style"] });
      syncSantaPosition();
    }
  }

  // 5. Падающий снег на фоне
  if (!document.getElementById("winterSnowCanvas")) {
    const canvas = document.createElement("canvas");
    canvas.id = "winterSnowCanvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const count = Math.min(75, Math.floor(w / 16));
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 3.2 + 1.3,
      speedY: Math.random() * 1.0 + 0.35,
      speedX: Math.random() * 0.6 - 0.3,
      opacity: Math.random() * 0.6 + 0.35
    }));

    function drawSnow() {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.shadowColor = "rgba(15, 118, 110, 0.28)";
        ctx.shadowBlur = 4;
        ctx.fill();

        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.y * 0.015) * 0.28;

        if (f.y > h + 5) {
          f.y = -5;
          f.x = Math.random() * w;
        }
        if (f.x > w + 5) f.x = -5;
        if (f.x < -5) f.x = w + 5;
      }
      requestAnimationFrame(drawSnow);
    }
    drawSnow();
  }
}


async function bootstrapApp() {
  ensureFaviconAndTitle();
  initGlobalDelegation();
  initPatientTools();
  applyLanguage(currentLang);
  initScrollEffects();
  initChatWidget();
  initWinterTheme();
  await syncPublicDataFromSupabase();
  await restoreAuthSession();
  checkAndShowUrgentPopup(false);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrapApp);
} else {
  bootstrapApp();
}