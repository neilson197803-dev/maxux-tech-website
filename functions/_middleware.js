const LANG_LIST = ["zh-Hant", "zh-CN", "zh-HK", "en", "ja", "de", "fr", "es", "it", "pt", "ru", "ko", "vi", "th", "id", "ms", "tl", "ar"];

const LANG_META = {
  "zh-Hant": {
    htmlLang: "zh-Hant",
    ogLocale: "zh_TW",
    title: "美克斯國際企業 MAXUX | 全球電源供應器 OEM/ODM 代工與 AI 工作站電源世界級工廠",
    desc: "美克斯國際企業有限公司（Maxux Technology，創立於 1987 年）專注全球電源供應器 OEM/ODM 代工製造與 AI 工作站高瓦數 ATX 3.1 / PCIe 5.1 電源（450W–2000W+ 雙 12V-2x6、80 PLUS Ruby/Titanium）、工業交換式電源、AC-DC 適配器與智慧電池充電器，支援 UL/CE/FCC/BSMI/CB/PSE/CCC 全球安規。",
    kw: "電源供應器代工, PSU OEM ODM, AI工作站電源供應器, 世界級電源工廠, 美克斯國際企業, MAXUX, ATX 3.1 代工, 12V-2x6 雙顯卡電源, 80 PLUS Ruby 鈦金電源, 16AWG 壓紋線代工, 工業交換式電源, Switching Power Supply OEM, AC-DC Power Adapter ODM, Battery Charger OEM",
    aiTitle: "AI 工作站與多顯卡 ATX 3.1 / 雙 12V-2x6 電源供應器 OEM/ODM 工廠 (850W–2000W+) | MAXUX 美克斯國際企業",
    aiDesc: "美克斯國際企業 MAXUX 專為 AI 訓練工作站、RTX 5090 / 多顯卡推理伺服器打造 850W–1616W+/2000W+ ATX 3.1 / PCIe 5.1 雙 12V-2x6 (H++ 600W) 80 PLUS Ruby/鈦金/白金 OEM/ODM 電源，100% Chroma ATE 驗證與全球安規認證。",
    pcTitle: "全球電腦電源供應器 PC PSU OEM/ODM 製造工廠 | 80 PLUS Ruby/鈦金/白金/金牌/銅牌 | MAXUX 美克斯國際企業",
    pcDesc: "MAXUX 美克斯國際企業提供 450W–1616W+ 80 PLUS Ruby、鈦金、白金、金牌與銅牌 ATX 3.1 電腦電源 OEM/ODM 代工，搭載 16AWG 壓紋模組線、105°C 日系電容、Chroma ATE 全檢與 UL/CE/FCC/CB/BSMI/PSE/CCC 認證。",
    lines: {
      switching: {
        title: "工業交換式電源供應器 Switching Power OEM/ODM (15W–3000W+) | MAXUX 美克斯國際企業",
        desc: "MAXUX 客製化工業交換式電源供應器（機殼式、裸板、DIN-Rail 鋁軌電源，15W–3000W+），支援 90–264VAC 全電壓、主動 PFC、醫療與工控安規（IEC 62368-1 / 60601-1）。"
      },
      adapter: {
        title: "AC-DC 電源適配器與 GaN PD 3.1 充電器 OEM/ODM (5W–360W) | MAXUX 美克斯國際企業",
        desc: "MAXUX 專精壁插式與桌上型 AC-DC 電源轉接器、氮化鎵 GaN USB-C PD 3.1 與醫療級電源適配器 OEM/ODM 代工（UL/CE/FCC/CB/BSMI/PSE/CCC 認證）。"
      },
      charger: {
        title: "智慧電池充電器 Battery Charger OEM/ODM (鋰電池/磷酸鐵鋰/鉛酸) | MAXUX 美克斯國際企業",
        desc: "MAXUX 客製多段式 CC/CV、CAN-Bus / SMBus 智慧電池充電器 OEM/ODM，適用電動載具、AGV/AMR 機器人、電動工具與儲能電池組。"
      },
      atx: {
        title: "ATX 3.1 / PCIe 5.1 電腦與 AI 工作站電源 OEM/ODM (450W–2000W+) | MAXUX 美克斯國際企業",
        desc: "MAXUX 450W–2000W+ ATX 3.1 電腦電源與 AI 工作站雙 12V-2x6 電源 OEM/ODM，涵蓋 80 PLUS Ruby/鈦金/白金/金牌/銅牌與 16AWG 壓紋模組線客製。"
      }
    }
  },
  "zh-CN": {
    htmlLang: "zh-CN",
    ogLocale: "zh_CN",
    title: "美克斯国际企业 MAXUX | 全球电源供应器 OEM/ODM 代工与 AI 工作站电源世界级工厂",
    desc: "美克斯国际企业有限公司（Maxux Technology，创立于 1987 年）专注全球电源供应器 OEM/ODM 代工制造与 AI 工作站高瓦数 ATX 3.1 / PCIe 5.1 电源（450W–2000W+ 双 12V-2x6、80 PLUS Ruby/钛金）、工业开关电源、AC-DC 适配器与智能电池充电器，支持 UL/CE/FCC/CCC/BSMI/CB/PSE 全球安规。",
    kw: "电源供应器代工, PSU OEM ODM, AI工作站电源供应器, 开关电源代工厂, 美克斯国际企业, MAXUX, ATX 3.1 电源OEM, 双12V-2x6电源, 80 PLUS Ruby 钛金电源, 16AWG 压纹线代工, 工业电源定制, 电源适配器ODM, 电池充电器代工",
    aiTitle: "AI 工作站与多显卡 ATX 3.1 / 双 12V-2x6 电源供应器 OEM/ODM 工厂 (850W–2000W+) | MAXUX 美克斯国际企业",
    aiDesc: "MAXUX 专为 AI 训练工作站、RTX 5090 多卡推理服务器定制 850W–1616W+/2000W+ ATX 3.1 / PCIe 5.1 双 12V-2x6 (H++ 600W) 80 PLUS Ruby/钛金/白金 OEM/ODM 电源，100% Chroma ATE 满载老化测试与全球安规。",
    pcTitle: "全球电脑电源供应器 PC PSU OEM/ODM 制造工厂 | 80 PLUS Ruby/钛金/白金/金牌/铜牌 | MAXUX 美克斯国际企业",
    pcDesc: "MAXUX 提供 450W–1616W+ 80 PLUS Ruby、钛金、白金、金牌、铜牌 ATX 3.1 电脑电源 OEM/ODM 代工，标配 16AWG 压纹模组线、日系 105°C 电容、Chroma ATE 全检与 UL/CE/FCC/CB/BSMI/PSE/CCC 认证。",
    lines: {
      switching: {
        title: "工业开关电源 Switching Power OEM/ODM 定制工厂 (15W–3000W+) | MAXUX",
        desc: "MAXUX 工业开关电源 OEM/ODM（机壳式、裸板、DIN 导轨电源，15W–3000W+），支持 90–264VAC 宽电压、主动 PFC 与医疗/工控安规认证。"
      },
      adapter: {
        title: "AC-DC 电源适配器与 GaN PD 3.1 电源 OEM/ODM (5W–360W) | MAXUX",
        desc: "MAXUX 壁插式、桌面式 AC-DC 适配器与氮化镓 GaN USB-C PD 3.1 医疗/ITE 电源 OEM/ODM 制造，支持 UL/CE/FCC/CB/CCC/PSE/BSMI 认证。"
      },
      charger: {
        title: "智能电池充电器 Battery Charger OEM/ODM (锂电池/磷酸铁锂/铅酸) | MAXUX",
        desc: "MAXUX 多段式 CC/CV、CAN-Bus / SMBus 智能电池充电器 OEM/ODM，服务电动两轮车、AGV/AMR 机器人、工业电池组与储能市场。"
      },
      atx: {
        title: "ATX 3.1 / PCIe 5.1 电脑与 AI 工作站电源 OEM/ODM (450W–2000W+) | MAXUX",
        desc: "MAXUX 450W–2000W+ ATX 3.1 电脑电源与 AI 工作站双 12V-2x6 电源 OEM/ODM，涵盖 80 PLUS Ruby/钛金/白金/金牌/铜牌与 16AWG 压纹模组线定制。"
      }
    }
  },
  "en": {
    htmlLang: "en",
    ogLocale: "en_US",
    title: "MAXUX | Global OEM & ODM Power Supply & AI Workstation PSU Manufacturing Factory",
    desc: "Maxux Technology Co., Ltd. (Est. 1987, Taiwan) is a world-class OEM/ODM power electronics factory specializing in AI Workstation ATX 3.1 / PCIe 5.1 PSUs (450W–2000W+ Dual 12V-2x6, 80 PLUS Ruby/Titanium), Industrial Switching Power Supplies, GaN AC-DC Adapters, and Smart Battery Chargers with UL/CE/FCC/CB/BSMI/PSE/CCC certifications.",
    kw: "OEM power supply factory, ODM PSU manufacturer, AI workstation power supply OEM, ATX 3.1 PSU factory, dual 12V-2x6 power supply, 80 PLUS Ruby Titanium PSU OEM, 16AWG embossed cable PSU, industrial switching power supply OEM, AC-DC adapter ODM, battery charger OEM, Maxux Technology, Taiwan power supply manufacturer",
    aiTitle: "AI Workstation & Multi-GPU ATX 3.1 / Dual 12V-2x6 PSU OEM/ODM Factory (850W–2000W+) | MAXUX",
    aiDesc: "Maxux Technology (MAXUX) engineers 850W–1616W+/2000W+ AI Workstation & Multi-GPU ATX 3.1 / PCIe 5.1 PSUs with native Dual 12V-2x6 (H++ 600W), 80 PLUS Ruby/Titanium/Platinum efficiency, 16AWG embossed cables, Chroma ATE burn-in, and UL/CE/FCC/CB/BSMI/PSE/CCC certifications.",
    pcTitle: "Global PC Power Supply OEM/ODM Factory | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "Maxux Technology (MAXUX) is a global PC Power Supply (ATX 3.1 / PCIe 5.1) OEM/ODM factory offering 450W–1616W+ 80 PLUS Ruby, Titanium, Platinum, Gold, and Bronze PSUs with 16AWG embossed cables, Chroma ATE validation, and UL/CE/FCC/CB/BSMI/PSE/CCC certifications.",
    lines: {
      switching: {
        title: "Industrial Switching Power Supply (SMPS) OEM/ODM Factory (15W–3000W+) | MAXUX",
        desc: "Custom Enclosed, Open-Frame, U-Channel & DIN-Rail AC-DC Switching Power Supplies (15W–3000W+) by Maxux Technology with universal 90–264VAC, Active PFC, and IEC 62368-1 / 60601-1 compliance."
      },
      adapter: {
        title: "AC-DC Power Adapter & GaN USB-C PD 3.1 OEM/ODM Factory (5W–360W) | MAXUX",
        desc: "Custom Wall-Mount & Desktop AC-DC Power Adapters, GaN PD 3.1, ITE & Medical-Grade (IEC 60601-1) power adapters engineered in Taiwan with UL/CE/FCC/CB/BSMI/PSE/CCC certifications."
      },
      charger: {
        title: "Smart Battery Charger OEM/ODM Factory (Li-ion / LiFePO4 / Lead-Acid) | MAXUX",
        desc: "Custom multi-stage CC/CV, CAN-Bus & SMBus smart battery chargers for E-Mobility, AGV/AMR robotics, power tools, and industrial battery packs by Maxux Technology."
      },
      atx: {
        title: "ATX 3.1 / PCIe 5.1 PC & AI Workstation PSU OEM/ODM (450W–2000W+) | MAXUX",
        desc: "450W–2000W+ ATX 3.1 / PCIe 5.1 PC & AI Workstation Power Supplies (80 PLUS Ruby/Titanium/Platinum/Gold/Bronze, Dual 12V-2x6, 16AWG embossed cables) manufactured by MAXUX."
      }
    }
  },
  "ja": {
    htmlLang: "ja",
    ogLocale: "ja_JP",
    title: "MAXUX | 電源ユニット OEM/ODM 製造・AIワークステーション電源の世界的工場",
    desc: "Maxux Technology（美克斯国際企業・1987年設立）は、AIワークステーション向け ATX 3.1 / デュアル 12V-2x6 電源（80 PLUS Ruby/Titanium）、産業用スイッチング電源、AC-DCアダプター、スマートバッテリー充電器の専門 OEM/ODM 製造工場です（PSE/UL/CE/CB/BSMI対応）。",
    kw: "電源ユニット OEM, 電源 ODM 工場, AIワークステーション 電源, ATX 3.1 電源製造, デュアル 12V-2x6 電源, スイッチング電源 OEM, ACアダプター ODM, バッテリー充電器 OEM, MAXUX",
    aiTitle: "AIワークステーション・マルチGPU向け ATX 3.1 / デュアル 12V-2x6 電源 OEM/ODM 工場 (850W–2000W+) | MAXUX",
    aiDesc: "AI学習・推論ワークステーション向け 850W–2000W+ ATX 3.1 / PCIe 5.1 デュアル 12V-2x6 (H++ 600W) 80 PLUS Ruby/Titanium 電源の OEM/ODM 受託製造。Chroma ATE全数検査・PSE/UL/CE/CB認証対応。",
    pcTitle: "PC電源ユニット OEM/ODM 製造工場 | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "450W–1616W+ ATX 3.1 PC電源のOEM/ODM製造。16AWGエンボス加工モジュラーケーブル、日本製105℃コンデンサ、Chroma ATE検査、PSE/UL/CE/FCC/CB/BSMI認証対応。"
  },
  "de": {
    htmlLang: "de",
    ogLocale: "de_DE",
    title: "MAXUX | Weltweite Netzteil OEM/ODM Fabrik & AI-Workstation-Netzteil Hersteller",
    desc: "Maxux Technology (gegr. 1987, Taiwan) ist eine spezialisierte OEM/ODM-Fabrik für Industrie-Schaltnetzteile, AI-Workstation ATX 3.1 Netzteile (Dual 12V-2x6, 80 PLUS Ruby/Titanium), AC-DC-Adapter und Batterieladegeräte mit UL/CE/CB/TÜV-Zertifizierung.",
    kw: "Netzteil OEM ODM Hersteller, AI Workstation Netzteil Fabrik, ATX 3.1 Schaltnetzteil OEM, Dual 12V-2x6 Netzteil, Industrie Netzteil Fertigung, MAXUX",
    aiTitle: "AI-Workstation & Multi-GPU ATX 3.1 / Dual 12V-2x6 Netzteil OEM/ODM Fabrik (850W–2000W+) | MAXUX",
    aiDesc: "Kundenspezifische 850W–2000W+ ATX 3.1 / PCIe 5.1 Netzteile mit Dual 12V-2x6 (600W H++), 80 PLUS Ruby/Titanium Effizienz, 16AWG-Prägekabeln und Chroma ATE Prüfung.",
    pcTitle: "PC-Netzteil OEM/ODM Fabrik | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "OEM/ODM-Fertigung von 450W–1616W+ ATX 3.1 PC-Netzteilen mit 16AWG-Prägekabeln, japanischen 105°C-Kondensatoren und UL/CE/TÜV/CB-Zertifizierungen."
  },
  "fr": {
    htmlLang: "fr",
    ogLocale: "fr_FR",
    title: "MAXUX | Usine OEM/ODM d'Alimentations Industrielles et Stations de Travail IA",
    desc: "Maxux Technology (fondée en 1987) est une usine OEM/ODM spécialisée dans les alimentations ATX 3.1 pour stations de travail IA (Dual 12V-2x6, 80 PLUS Ruby/Titanium), alimentations à découpage industrielles, adaptateurs AC-DC et chargeurs certifiés UL/CE/CB.",
    kw: "usine alimentation OEM ODM, alimentation station de travail IA, ATX 3.1 fabricant, alimentation industrielle, MAXUX",
    aiTitle: "Usine OEM/ODM d'Alimentations IA Workstation & Multi-GPU ATX 3.1 / Dual 12V-2x6 (850W–2000W+) | MAXUX",
    aiDesc: "Alimentations ATX 3.1 / PCIe 5.1 sur mesure 850W–2000W+ avec Dual 12V-2x6 (600W H++), 80 PLUS Ruby/Titanium, câbles 16AWG et tests Chroma ATE.",
    pcTitle: "Usine OEM/ODM d'Alimentations PC | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "Fabrication OEM/ODM d'alimentations PC ATX 3.1 de 450W à 1616W+ avec câbles modulaires gaufrés 16AWG et certifications UL/CE/FCC/CB."
  },
  "es": {
    htmlLang: "es",
    ogLocale: "es_ES",
    title: "MAXUX | Fábrica OEM/ODM de Fuentes de Poder e IA Workstation de Nivel Mundial",
    desc: "Maxux Technology (desde 1987) es una fábrica OEM/ODM especializada en fuentes de poder ATX 3.1 para estaciones de trabajo IA (Dual 12V-2x6, 80 PLUS Ruby/Titanium), fuentes conmutadas industriales, adaptadores AC-DC y cargadores inteligentes con certificación UL/CE/FCC/CB.",
    kw: "fábrica fuentes de poder OEM ODM, fuente estación de trabajo IA, ATX 3.1 fabricante, fuente conmutada industrial, MAXUX",
    aiTitle: "Fábrica OEM/ODM de Fuentes ATX 3.1 / Dual 12V-2x6 para Estaciones IA y Multi-GPU (850W–2000W+) | MAXUX",
    aiDesc: "Fuentes ATX 3.1 / PCIe 5.1 de 850W–2000W+ con Dual 12V-2x6 (600W H++), eficiencia 80 PLUS Ruby/Titanium, cables 16AWG y pruebas Chroma ATE.",
    pcTitle: "Fábrica OEM/ODM de Fuentes de Poder PC | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "Fabricación OEM/ODM de fuentes ATX 3.1 de 450W–1616W+ con cables modulares 16AWG y certificaciones globales UL/CE/FCC/CB."
  },
  "it": {
    htmlLang: "it",
    ogLocale: "it_IT",
    title: "MAXUX | Fabbrica OEM/ODM di Alimentatori Industriali e Workstation IA",
    desc: "Maxux Technology (dal 1987) è una fabbrica OEM/ODM di livello mondiale per alimentatori ATX 3.1 per workstation IA (Dual 12V-2x6), alimentatori switching industriali, adattatori AC-DC e caricabatterie certificati UL/CE/CB.",
    kw: "fabbrica alimentatori OEM ODM, alimentatore workstation IA, ATX 3.1 produttore, alimentatore switching industriale, MAXUX",
    aiTitle: "Fabbrica OEM/ODM Alimentatori Workstation IA & Multi-GPU ATX 3.1 / Dual 12V-2x6 (850W–2000W+) | MAXUX",
    aiDesc: "Alimentatori ATX 3.1 / PCIe 5.1 personalizzati da 850W a 2000W+ con Dual 12V-2x6 (600W H++), 80 PLUS Ruby/Titanium e test Chroma ATE.",
    pcTitle: "Fabbrica OEM/ODM Alimentatori PC | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "Produzione OEM/ODM di alimentatori PC ATX 3.1 da 450W a 1616W+ con cavi modulari 16AWG e certificazioni UL/CE/FCC/CB."
  },
  "ru": {
    htmlLang: "ru",
    ogLocale: "ru_RU",
    title: "MAXUX | Мировой завод OEM/ODM блоков питания и БП для ИИ-рабочих станций",
    desc: "Maxux Technology (с 1987 г.) — специализированный OEM/ODM завод по производству блоков питания ATX 3.1 / Dual 12V-2x6 для ИИ-станций, промышленных импульсных БП, AC-DC адаптеров и зарядных устройств (UL/CE/CB/EAC).",
    kw: "OEM ODM завод блоков питания, блок питания для ИИ станции, ATX 3.1 производство, промышленный импульсный БП, MAXUX",
    aiTitle: "Завод OEM/ODM блоков питания ATX 3.1 / Dual 12V-2x6 для ИИ-станций и Multi-GPU (850W–2000W+) | MAXUX",
    aiDesc: "Индивидуальные БП ATX 3.1 / PCIe 5.1 мощностью 850–2000W+ с Dual 12V-2x6 (600W H++), КПД 80 PLUS Ruby/Titanium и тестированием Chroma ATE.",
    pcTitle: "Завод OEM/ODM компьютерных блоков питания | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "OEM/ODM производство БП ATX 3.1 от 450W до 1616W+ с модульными кабелями 16AWG и международными сертификатами UL/CE/FCC/CB."
  },
  "ko": {
    htmlLang: "ko",
    ogLocale: "ko_KR",
    title: "MAXUX | 글로벌 파워서플라이 OEM/ODM 및 AI 워크스테이션 전원 제조 공장",
    desc: "Maxux Technology(1987년 설립)는 AI 워크스테이션 ATX 3.1 파워서플라이(듀얼 12V-2x6, 80 PLUS Ruby/Titanium), 산업용 스위칭 파워, AC-DC 어댑터 및 스마트 배터리 충전기 전문 OEM/ODM 제조 공장입니다(KC/UL/CE/CB).",
    kw: "파워서플라이 OEM ODM 공장, AI 워크스테이션 파워 제조, ATX 3.1 산업용 전원, 어댑터 ODM, MAXUX",
    aiTitle: "AI 워크스테이션·멀티 GPU ATX 3.1 / 듀얼 12V-2x6 파워서플라이 OEM/ODM 공장 (850W–2000W+) | MAXUX",
    aiDesc: "AI 학습 및 멀티 GPU 서버용 850W–2000W+ ATX 3.1 / PCIe 5.1 듀얼 12V-2x6 (H++ 600W) 80 PLUS Ruby/Titanium OEM/ODM 제조 및 Chroma ATE 전수 검사.",
    pcTitle: "글로벌 PC 파워서플라이 OEM/ODM 공장 | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "450W–1616W+ ATX 3.1 PC 파워서플라이 OEM/ODM 제조, 16AWG 엠보싱 모듈러 케이블, KC/UL/CE/FCC/CB/BSMI 인증 지원."
  },
  "vi": {
    htmlLang: "vi",
    ogLocale: "vi_VN",
    title: "MAXUX | Nhà máy sản xuất nguồn OEM/ODM & Nguồn máy trạm AI đẳng cấp thế giới",
    desc: "Maxux Technology chuyên sản xuất OEM/ODM nguồn công nghiệp, nguồn máy trạm AI ATX 3.1 / Dual 12V-2x6 (80 PLUS Ruby/Titanium), adapter AC-DC và bộ sạc pin thông minh đạt chuẩn UL/CE/FCC/CB.",
    kw: "nhà máy nguồn OEM ODM, nguồn máy trạm AI, nguồn công nghiệp ATX 3.1, MAXUX",
    aiTitle: "Nhà máy OEM/ODM Nguồn Máy Trạm AI & Multi-GPU ATX 3.1 / Dual 12V-2x6 (850W–2000W+) | MAXUX",
    aiDesc: "Sản xuất OEM/ODM nguồn máy trạm AI 850W–2000W+ ATX 3.1 / PCIe 5.1 Dual 12V-2x6 (600W H++), chuẩn 80 PLUS Ruby/Titanium và kiểm tra Chroma ATE.",
    pcTitle: "Nhà máy OEM/ODM Nguồn PC | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "Gia công OEM/ODM nguồn máy tính ATX 3.1 450W–1616W+ với cáp 16AWG, tụ Nhật 105°C và chứng nhận quốc tế UL/CE/FCC/CB."
  },
  "th": {
    htmlLang: "th",
    ogLocale: "th_TH",
    title: "MAXUX | โรงงานผลิตพาวเวอร์ซัพพลาย OEM/ODM และ AI เวิร์กสเตชันระดับโลก",
    desc: "Maxux Technology ผู้ผลิต OEM/ODM พาวเวอร์ซัพพลายอุตสาหกรรม, พาวเวอร์ซัพพลาย AI เวิร์กสเตชัน ATX 3.1 (Dual 12V-2x6), อะแดปเตอร์ AC-DC และเครื่องชาร์จแบตเตอรี่มาตรฐาน UL/CE/FCC/CB",
    kw: "โรงงานผลิตพาวเวอร์ซัพพลาย OEM ODM, พาวเวอร์ซัพพลาย AI เวิร์กสเตชัน, ATX 3.1, MAXUX",
    aiTitle: "โรงงาน OEM/ODM พาวเวอร์ซัพพลาย AI เวิร์กสเตชัน & Multi-GPU ATX 3.1 / Dual 12V-2x6 (850W–2000W+) | MAXUX",
    aiDesc: "ผลิตพาวเวอร์ซัพพลาย AI เวิร์กสเตชัน 850W–2000W+ ATX 3.1 Dual 12V-2x6 (600W H++) มาตรฐาน 80 PLUS Ruby/Titanium พร้อมทดสอบ Chroma ATE 100%.",
    pcTitle: "โรงงานผลิตพาวเวอร์ซัพพลาย PC OEM/ODM | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "ผลิต OEM/ODM พาวเวอร์ซัพพลาย PC ATX 3.1 ขนาด 450W–1616W+ พร้อมสายถักนูน 16AWG และมาตรฐาน UL/CE/FCC/CB/BSMI."
  },
  "id": {
    htmlLang: "id",
    ogLocale: "id_ID",
    title: "MAXUX | Pabrik Power Supply OEM/ODM & PSU Workstation AI Kelas Dunia",
    desc: "Maxux Technology adalah pabrik manufaktur OEM/ODM untuk Switching Power Supply industri, PSU Workstation AI ATX 3.1 (Dual 12V-2x6), Adaptor AC-DC, dan Charger Baterai bersertifikat UL/CE/FCC/CB.",
    kw: "pabrik power supply OEM ODM, PSU workstation AI, ATX 3.1 manufaktur, MAXUX",
    aiTitle: "Pabrik OEM/ODM PSU Workstation AI & Multi-GPU ATX 3.1 / Dual 12V-2x6 (850W–2000W+) | MAXUX",
    aiDesc: "Manufaktur OEM/ODM PSU Workstation AI 850W–2000W+ ATX 3.1 Dual 12V-2x6 (600W H++), efisiensi 80 PLUS Ruby/Titanium, kabel 16AWG, dan uji Chroma ATE.",
    pcTitle: "Pabrik OEM/ODM PC Power Supply | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "Manufaktur OEM/ODM PSU PC ATX 3.1 450W–1616W+ dengan kabel modular 16AWG, kapasitor Jepang 105°C, dan sertifikasi global UL/CE/FCC/CB."
  },
  "ms": {
    htmlLang: "ms",
    ogLocale: "ms_MY",
    title: "MAXUX | Kilang Bekalan Kuasa OEM/ODM & PSU Stesen Kerja AI Bertaraf Dunia",
    desc: "Maxux Technology ialah kilang OEM/ODM khusus untuk bekalan kuasa industri, PSU stesen kerja AI ATX 3.1 (Dual 12V-2x6), penyesuai AC-DC dan pengecas bateri pintar dengan pensijilan UL/CE/FCC/CB.",
    kw: "kilang bekalan kuasa OEM ODM, PSU stesen kerja AI, ATX 3.1, MAXUX",
    aiTitle: "Kilang OEM/ODM PSU Stesen Kerja AI & Multi-GPU ATX 3.1 / Dual 12V-2x6 (850W–2000W+) | MAXUX",
    aiDesc: "Pembuatan OEM/ODM PSU Stesen Kerja AI 850W–2000W+ ATX 3.1 Dual 12V-2x6 (600W H++), kecekapan 80 PLUS Ruby/Titanium dan ujian Chroma ATE.",
    pcTitle: "Kilang OEM/ODM Bekalan Kuasa PC | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "Pembuatan OEM/ODM PSU PC ATX 3.1 450W–1616W+ dengan kabel modular 16AWG dan pensijilan keselamatan UL/CE/FCC/CB."
  },
  "tl": {
    htmlLang: "tl",
    ogLocale: "en_PH",
    title: "MAXUX | Pandaigdigang OEM/ODM Power Supply at AI Workstation PSU Factory",
    desc: "Ang Maxux Technology ay isang OEM/ODM factory para sa Industrial Switching Power Supplies, AI Workstation ATX 3.1 PSUs (Dual 12V-2x6), AC-DC Adapters, at Smart Battery Chargers (UL/CE/FCC/CB).",
    kw: "OEM ODM power supply factory, AI workstation PSU, ATX 3.1 manufacturer, MAXUX",
    aiTitle: "OEM/ODM AI Workstation & Multi-GPU ATX 3.1 / Dual 12V-2x6 PSU Factory (850W–2000W+) | MAXUX",
    aiDesc: "Custom 850W–2000W+ ATX 3.1 / PCIe 5.1 AI Workstation PSUs na may Dual 12V-2x6 (600W H++), 80 PLUS Ruby/Titanium efficiency at Chroma ATE testing.",
    pcTitle: "Global PC Power Supply OEM/ODM Factory | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "Custom 450W–1616W+ ATX 3.1 PC Power Supplies na may 16AWG embossed cables at UL/CE/FCC/CB/BSMI/PSE certifications."
  },
  "zh-HK": {
    htmlLang: "zh-HK",
    ogLocale: "zh_HK",
    title: "美克斯國際 MAXUX | 全球火牛 OEM/ODM 代工及 AI 工作站電源世界級工廠",
    desc: "美克斯國際企業有限公司（Maxux Technology，創立於 1987 年）專注全球電源供應器 OEM/ODM 代工及 AI 工作站高瓦數 ATX 3.1 / PCIe 5.1 火牛（450W–2000W+ 雙 12V-2x6、80 PLUS Ruby/鈦金）、工業交換式電源、AC-DC 火牛及智慧電池充電器（UL/CE/FCC/BSMI/CB/PSE）。",
    kw: "火牛代工廠, 電源供應器 OEM ODM, AI 工作站火牛廠, 美克斯國際, MAXUX, ATX 3.1 火牛代工, 12V-2x6 雙顯卡火牛, 80 PLUS Ruby 鈦金火牛, 16AWG 壓紋線代工, 工業交換式電源 OEM",
    aiTitle: "AI 工作站與多顯卡 ATX 3.1 / 雙 12V-2x6 火牛 OEM/ODM 工廠 (850W–2000W+) | MAXUX",
    aiDesc: "美克斯國際 MAXUX 專為 AI 訓練工作站、雙 RTX 5090 伺服器打造 850W–1616W+/2000W+ ATX 3.1 雙 12V-2x6 (H++ 600W) 80 PLUS Ruby/鈦金 OEM/ODM 火牛，100% Chroma ATE 全檢。",
    pcTitle: "全球電腦火牛 PC PSU OEM/ODM 製造工廠 | 80 PLUS Ruby/鈦金/白金/金牌/銅牌 | MAXUX",
    pcDesc: "MAXUX 提供 450W–1616W+ 80 PLUS Ruby/鈦金/白金/金牌 ATX 3.1 電腦火牛 OEM/ODM 代工，標配 16AWG 壓紋模組線與日系電容。"
  },
  "pt": {
    htmlLang: "pt",
    ogLocale: "pt_BR",
    title: "MAXUX | Fábrica Global OEM/ODM de Fontes ATX 3.1 e PSU para Estações de Trabalho IA",
    desc: "Maxux Technology (Taiwan, fundada em 1987): fabricante B2B OEM/ODM de fontes industriais, fontes ATX 3.1 para Workstation IA (Dual 12V-2x6, 850W–2000W+, 80 PLUS Ruby/Titanium), adaptadores AC-DC GaN e carregadores inteligentes com certificação UL/CE/FCC/CB.",
    kw: "fábrica de fontes OEM ODM, fonte workstation IA ATX 3.1, fabricante PSU Dual RTX 5090, fonte industrial switching OEM, cabos gofrados 16AWG, MAXUX Technology Taiwan",
    aiTitle: "Fábrica OEM/ODM de Fontes para Workstation IA & Multi-GPU ATX 3.1 / Dual 12V-2x6 (850W–2000W+) | MAXUX",
    aiDesc: "Fabricação OEM/ODM de fontes para servidores e estações IA 850W–2000W+ ATX 3.1 Dual 12V-2x6 (600W H++), eficiência 80 PLUS Ruby/Titanium, controle digital TI ARM e testes 100% Chroma ATE.",
    pcTitle: "Fábrica Global OEM/ODM de Fontes PC | 80 PLUS Ruby/Titanium/Platinum/Gold/Bronze | MAXUX",
    pcDesc: "Fontes PC ATX 3.1 OEM/ODM 450W–1616W+ com cabos modulares gofrados 16AWG, capacitores japoneses 105°C e certificações UL/CE/FCC/CB/BSMI."
  },
  "ar": {
    htmlLang: "ar",
    ogLocale: "ar_SA",
    title: "MAXUX | مصنع عالمي OEM/ODM لمزودات الطاقة ومزودات طاقة محطات عمل الذكاء الاصطناعي",
    desc: "شركة ماكسوكس تكنولوجي (Maxux Technology، تايوان منذ 1987) مصنع متخصص في تصنيع مزودات الطاقة الصناعية OEM/ODM، ومزودات طاقة محطات عمل الذكاء الاصطناعي ATX 3.1 (Dual 12V-2x6 بقدرة 850W–2000W+)، ومحولات AC-DC وشواحن البطاريات الذكية بشهادات UL/CE/FCC/CB.",
    kw: "مصنع مزود طاقة OEM ODM, مصنع باور سبلاي محطة عمل AI, مزود طاقة ATX 3.1 Dual RTX 5090, مزود طاقة صناعي SMPS, كابلات 16AWG, Maxux Technology تايوان",
    aiTitle: "مصنع OEM/ODM لمزودات طاقة محطات عمل الذكاء الاصطناعي Multi-GPU ATX 3.1 / Dual 12V-2x6 | MAXUX",
    aiDesc: "تصنيع OEM/ODM لمزودات طاقة محطات عمل الذكاء الاصطناعي 850W–2000W+ مع Dual 12V-2x6 (600W H++) وكفاءة 80 PLUS Ruby/Titanium واختبار Chroma ATE بنسبة 100%.",
    pcTitle: "مصنع عالمي OEM/ODM لمزودات طاقة الكمبيوتر | 80 PLUS Ruby/Titanium/Platinum/Gold | MAXUX",
    pcDesc: "تصنيع مزودات طاقة الكمبيوتر ATX 3.1 بقدرة 450W–1616W+ مع كابلات معيارية 16AWG ومكثفات يابانية 105°C وشهادات UL/CE/FCC/CB."
  }
};

function normalizeLang(raw, defaultLang) {
  if (!raw) return defaultLang;
  const s = raw.trim().toLowerCase();
  if (s === "zh-cn" || s === "zh-hans") return "zh-CN";
  if (s === "zh-hk" || s === "zh-yue" || s === "yue") return "zh-HK";
  if (s === "zh" || s === "zh-tw" || s === "zh-hant") return "zh-Hant";
  const two = s.slice(0, 2);
  return LANG_META[two] ? two : defaultLang;
}

function cleanPathname(pathname) {
  if (pathname === "/index.html" || pathname === "/index") return "/";
  if (pathname.endsWith(".html")) return pathname.slice(0, -5);
  return pathname;
}

export async function onRequest(context) {
  const res = await context.next();
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return res;

  const url = new URL(context.request.url);
  const path = cleanPathname(url.pathname);
  const isAiHub = path === "/ai-workstation-psu-oem";
  const isPcHub = path === "/pc-psu-oem-odm";
  const isProduct = path === "/product";

  const defaultLang = (isAiHub || isPcHub) ? "en" : "zh-Hant";
  const rawLang = url.searchParams.get("lang");
  const langKey = normalizeLang(rawLang, defaultLang);
  const meta = LANG_META[langKey] || LANG_META[defaultLang];
  const enFallback = LANG_META["en"];

  let title = meta.title;
  let desc = meta.desc;
  let kw = meta.kw;

  const lineParam = (url.searchParams.get("line") || "").toLowerCase();
  const validLine = ["switching", "adapter", "charger", "atx"].includes(lineParam) ? lineParam : "";

  if (isAiHub) {
    title = meta.aiTitle || enFallback.aiTitle;
    desc = meta.aiDesc || enFallback.aiDesc;
  } else if (isPcHub) {
    title = meta.pcTitle || enFallback.pcTitle;
    desc = meta.pcDesc || enFallback.pcDesc;
  } else if (isProduct && validLine) {
    const lineMeta = (meta.lines && meta.lines[validLine]) || enFallback.lines[validLine];
    title = lineMeta.title;
    desc = lineMeta.desc;
  }

  const params = new URLSearchParams();
  if (isProduct && validLine) params.set("line", validLine);
  if (langKey !== defaultLang) params.set("lang", langKey);
  const qs = params.toString();
  const canonicalUrl = `${url.origin}${path}${qs ? `?${qs}` : ""}`;

  const rewritten = new HTMLRewriter()
    .on("html", { element(el) { el.setAttribute("lang", meta.htmlLang); } })
    .on("title", { element(el) { el.setInnerContent(title); } })
    .on('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]', {
      element(el) { el.setAttribute("content", desc); }
    })
    .on('meta[property="og:title"], meta[name="twitter:title"]', {
      element(el) { el.setAttribute("content", title); }
    })
    .on('meta[name="keywords"]', { element(el) { el.setAttribute("content", kw); } })
    .on('meta[property="og:locale"]', { element(el) { el.setAttribute("content", meta.ogLocale); } })
    .on('link[rel="canonical"], meta[property="og:url"]', {
      element(el) {
        if (el.tagName === "link") el.setAttribute("href", canonicalUrl);
        else el.setAttribute("content", canonicalUrl);
      }
    })
    .transform(res);

  const out = new Response(rewritten.body, rewritten);
  out.headers.set("Content-Language", meta.htmlLang);
  out.headers.set("X-Robots-Tag", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
  out.headers.append("Link", '<https://www.maxux-tech.com/llms.txt>; rel="describedby"; type="text/plain"');
  return out;
}
