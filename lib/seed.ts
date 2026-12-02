import type { DatabaseSync } from "node:sqlite";
import { slugify } from "@/lib/utils";

type Category = {
  slug: string;
  fa: string;
  en: string;
  descFa: string;
  descEn: string;
  icon: string;
  prefix: string;
  brands: string[];
  items: Array<[string, string]>;
  variants: string[];
  specs: Array<[string, string]>;
  unit: [string, string];
  price: [number, number];
};

const CATEGORIES: Category[] = [
  {
    slug: "electrical",
    fa: "برق صنعتی",
    en: "Industrial Electrical",
    descFa:
      "کلیدهای حفاظتی، کنتاکتور، درایو و تجهیزات تابلو برق برای شبکه‌های توزیع و خطوط تولید.",
    descEn:
      "Protection devices, contactors, drives and switchgear components for distribution networks and production lines.",
    icon: "bolt",
    prefix: "EL",
    brands: ["Siemens", "Schneider Electric", "ABB", "Eaton"],
    items: [
      ["کلید اتوماتیک", "Molded case circuit breaker"],
      ["کلید مینیاتوری", "Miniature circuit breaker"],
      ["کنتاکتور", "Contactor"],
      ["رله حرارتی", "Thermal overload relay"],
      ["اینورتر", "Variable frequency drive"],
      ["سافت استارتر", "Soft starter"],
      ["منبع تغذیه سوئیچینگ", "Switching power supply"],
      ["کلید سلکتوری", "Selector switch"],
      ["چراغ سیگنال تابلو", "Panel indicator light"],
      ["ترانس جریان", "Current transformer"],
    ],
    variants: ["6A", "10A", "16A", "25A", "32A", "40A", "63A", "100A", "160A", "250A", "400A", "630A"],
    specs: [
      ["جریان نامی", "Rated current"],
      ["تعداد پل", "Poles"],
      ["ولتاژ کاری", "Operating voltage"],
      ["کلاس حفاظت", "Protection class"],
    ],
    unit: ["عدد", "pc"],
    price: [850000, 48000000],
  },
  {
    slug: "automation",
    fa: "اتوماسیون و کنترل",
    en: "Automation & Control",
    descFa:
      "PLC، HMI، سنسور و ماژول‌های کنترل برای طراحی و ارتقای سیستم‌های اتوماسیون صنعتی.",
    descEn:
      "PLCs, HMIs, sensors and control modules for designing and upgrading industrial automation systems.",
    icon: "chip",
    prefix: "AU",
    brands: ["Siemens", "Omron", "Delta", "Mitsubishi Electric"],
    items: [
      ["پی‌ال‌سی", "Programmable logic controller"],
      ["اچ‌ام‌آی", "Human machine interface"],
      ["سنسور مجاورتی", "Proximity sensor"],
      ["انکودر", "Rotary encoder"],
      ["ماژول ورودی خروجی", "I/O module"],
      ["کنترلر دما", "Temperature controller"],
      ["شمارنده دیجیتال", "Digital counter"],
      ["سرو درایو", "Servo drive"],
      ["سوئیچ شبکه صنعتی", "Industrial Ethernet switch"],
      ["ترمینال توزیع", "Terminal block"],
    ],
    variants: ["8DI", "12DI", "16DI", "24DI", "8DO", "16DO", "4AI", "8AI", "2AO", "32IO", "64IO", "128IO"],
    specs: [
      ["تعداد ورودی/خروجی", "I/O count"],
      ["ولتاژ تغذیه", "Supply voltage"],
      ["پروتکل ارتباطی", "Fieldbus protocol"],
      ["جنس بدنه", "Housing material"],
    ],
    unit: ["عدد", "pc"],
    price: [2400000, 210000000],
  },
  {
    slug: "instrumentation",
    fa: "ابزار دقیق",
    en: "Instrumentation",
    descFa:
      "گیج، ترانسمیتر، فلومتر و تجهیزات اندازه‌گیری دما و فشار با دقت آزمایشگاهی.",
    descEn:
      "Gauges, transmitters, flow meters and temperature/pressure measurement with laboratory-grade accuracy.",
    icon: "gauge",
    prefix: "IN",
    brands: ["WIKA", "Endress+Hauser", "Fluke", "Yokogawa"],
    items: [
      ["گیج فشار", "Pressure gauge"],
      ["ترانسمیتر فشار", "Pressure transmitter"],
      ["ترموکوپل", "Thermocouple"],
      ["فلومتر", "Flow meter"],
      ["ترانسمیتر دما", "Temperature transmitter"],
      ["گیج دما", "Thermometer"],
      ["سوئیچ فشار", "Pressure switch"],
      ["کالیبراتور", "Calibrator"],
      ["سطح‌سنج", "Level transmitter"],
      ["مولتی‌متر صنعتی", "Industrial multimeter"],
    ],
    variants: [
      "0–1 bar",
      "0–4 bar",
      "0–10 bar",
      "0–16 bar",
      "0–25 bar",
      "0–40 bar",
      "0–60 bar",
      "0–100 bar",
      "0–160 bar",
      "0–250 bar",
      "0–400 bar",
      "0–600 bar",
    ],
    specs: [
      ["بازه اندازه‌گیری", "Measuring range"],
      ["دقت", "Accuracy class"],
      ["نوع اتصال", "Process connection"],
      ["جنس بدنه", "Body material"],
    ],
    unit: ["عدد", "pc"],
    price: [1200000, 95000000],
  },
  {
    slug: "pneumatic",
    fa: "پنوماتیک",
    en: "Pneumatics",
    descFa: "سیلندر، شیر برقی، واحدهای FRL و اتصالات پنوماتیک برای اتوماسیون سبک و بسته‌بندی.",
    descEn: "Cylinders, solenoid valves, FRL units and fittings for light automation and packaging.",
    icon: "cylinder",
    prefix: "PN",
    brands: ["Festo", "SMC", "Parker", "Camozzi"],
    items: [
      ["سیلندر پنوماتیک", "Pneumatic cylinder"],
      ["شیر برقی", "Solenoid valve"],
      ["واحد FRL", "FRL unit"],
      ["شیر دستی", "Manual valve"],
      ["اتصال سریع", "Quick coupling"],
      ["شیلنگ پنوماتیک", "Pneumatic hose"],
      ["گیره پنوماتیک", "Pneumatic gripper"],
      ["شیر یک‌طرفه", "Check valve"],
      ["سایلنسر", "Pneumatic silencer"],
      ["مانومتر پنوماتیک", "Pneumatic gauge"],
    ],
    variants: ["Ø16", "Ø20", "Ø25", "Ø32", "Ø40", "Ø50", "Ø63", "Ø80", "Ø100", "Ø125", "Ø160", "Ø200"],
    specs: [
      ["قطر داخلی", "Bore size"],
      ["فشار کاری", "Working pressure"],
      ["نوع اتصال", "Port size"],
      ["جنس بدنه", "Body material"],
    ],
    unit: ["عدد", "pc"],
    price: [450000, 32000000],
  },
  {
    slug: "hydraulic",
    fa: "هیدرولیک",
    en: "Hydraulics",
    descFa: "پمپ، شیر، جک و واحدهای قدرت هیدرولیک برای ماشین‌آلات سنگین و پرس.",
    descEn: "Pumps, valves, cylinders and power units for heavy machinery and presses.",
    icon: "droplet",
    prefix: "HY",
    brands: ["Bosch Rexroth", "Parker", "Vickers", "Yuken"],
    items: [
      ["پمپ دنده‌ای", "Gear pump"],
      ["شیر فشارشکن", "Pressure relief valve"],
      ["جک هیدرولیک", "Hydraulic cylinder"],
      ["فیلتر هیدرولیک", "Hydraulic filter"],
      ["شیر جهت‌دهنده", "Directional valve"],
      ["واحد قدرت هیدرولیک", "Hydraulic power unit"],
      ["شیلنگ فشار قوی", "High-pressure hose"],
      ["آکومولاتور", "Accumulator"],
      ["کولر روغن", "Oil cooler"],
      ["شیر تناسبی", "Proportional valve"],
    ],
    variants: ["6 cc", "10 cc", "16 cc", "25 cc", "32 cc", "40 cc", "63 cc", "80 cc", "100 cc", "125 cc", "160 cc", "200 cc"],
    specs: [
      ["دبی", "Flow rate"],
      ["فشار کاری", "Working pressure"],
      ["نوع سیال", "Fluid type"],
      ["کلاس فیلتراسیون", "Filtration rating"],
    ],
    unit: ["عدد", "pc"],
    price: [1800000, 120000000],
  },
  {
    slug: "bearings",
    fa: "بلبرینگ و انتقال قدرت",
    en: "Bearings & Power Transmission",
    descFa: "بلبرینگ، تسمه، پولی، کوپلینگ و زنجیر با تحمل بار بالا برای شرایط پیوسته.",
    descEn: "Bearings, belts, pulleys, couplings and chains rated for continuous heavy duty.",
    icon: "bearing",
    prefix: "BR",
    brands: ["SKF", "NSK", "FAG", "Timken"],
    items: [
      ["بلبرینگ شیار عمیق", "Deep groove ball bearing"],
      ["رولبرینگ مخروطی", "Tapered roller bearing"],
      ["بلبرینگ خودتنظیم", "Self-aligning bearing"],
      ["تسمه تایم", "Timing belt"],
      ["تسمه شیاری", "V-belt"],
      ["پولی", "Pulley"],
      ["کوپلینگ", "Coupling"],
      ["زنجیر صنعتی", "Roller chain"],
      ["یاتاقان نشیمن", "Pillow block bearing"],
      ["چرخ‌دنده", "Spur gear"],
    ],
    variants: ["6000", "6202", "6204", "6206", "6208", "6210", "6304", "6306", "6308", "6310", "6312", "6314"],
    specs: [
      ["قطر داخلی", "Bore diameter"],
      ["قطر خارجی", "Outer diameter"],
      ["نوع آب‌بندی", "Seal type"],
      ["کلاس دقت", "Precision class"],
    ],
    unit: ["عدد", "pc"],
    price: [180000, 18000000],
  },
  {
    slug: "valves",
    fa: "شیرآلات صنعتی",
    en: "Industrial Valves",
    descFa: "شیر دروازه‌ای، توپی، پروانه‌ای و کنترل با اکچویتور برای خطوط سیال.",
    descEn: "Gate, ball, butterfly and control valves with actuators for process lines.",
    icon: "valve",
    prefix: "VL",
    brands: ["Kitz", "Danfoss", "Samson", "Cameron"],
    items: [
      ["شیر دروازه‌ای", "Gate valve"],
      ["شیر توپی", "Ball valve"],
      ["شیر پروانه‌ای", "Butterfly valve"],
      ["شیر دیافراگمی", "Diaphragm valve"],
      ["شیر اطمینان", "Safety relief valve"],
      ["شیر سوزنی", "Needle valve"],
      ["شیر یک‌طرفه", "Check valve"],
      ["اکچویتور برقی", "Electric actuator"],
      ["شیر کنترل", "Control valve"],
      ["استرینر", "Y-strainer"],
    ],
    variants: ["DN15", "DN20", "DN25", "DN32", "DN40", "DN50", "DN65", "DN80", "DN100", "DN150", "DN200", "DN250"],
    specs: [
      ["سایز اسمی", "Nominal size"],
      ["فشار نامی", "Pressure rating"],
      ["جنس بدنه", "Body material"],
      ["نوع اتصال", "End connection"],
    ],
    unit: ["عدد", "pc"],
    price: [650000, 85000000],
  },
  {
    slug: "pipes",
    fa: "لوله و اتصالات",
    en: "Pipes & Fittings",
    descFa: "لوله فولادی، فلنج، زانو و اتصالات جوشی و دنده‌ای مطابق استاندارد.",
    descEn: "Steel pipe, flanges, elbows and butt-weld or threaded fittings to standard.",
    icon: "pipe",
    prefix: "PP",
    brands: ["Tenaris", "Georg Fischer", "ArcelorMittal", "Mana"],
    items: [
      ["لوله مانیسمان", "Seamless steel pipe"],
      ["لوله درزدار", "Welded steel pipe"],
      ["فلنج", "Flange"],
      ["زانویی جوشی", "Butt-weld elbow"],
      ["سه‌راهی", "Tee"],
      ["تبدیل", "Reducer"],
      ["لوله گالوانیزه", "Galvanized pipe"],
      ["اتصال دنده‌ای", "Threaded fitting"],
      ["کپ", "Pipe cap"],
      ["گسکت", "Gasket"],
    ],
    variants: ['1/2"', '3/4"', '1"', '1.1/4"', '1.1/2"', '2"', '3"', '4"', '5"', '6"', '8"', '10"'],
    specs: [
      ["سایز اسمی", "Nominal size"],
      ["ضخامت", "Schedule"],
      ["جنس", "Material"],
      ["استاندارد", "Standard"],
    ],
    unit: ["عدد", "pc"],
    price: [220000, 40000000],
  },
  {
    slug: "tools",
    fa: "ابزار دستی و برقی",
    en: "Hand & Power Tools",
    descFa: "ابزار برقی و دستی حرفه‌ای برای مونتاژ، تعمیرات و کارگاه‌های صنعتی.",
    descEn: "Professional power and hand tools for assembly, maintenance and industrial workshops.",
    icon: "tool",
    prefix: "TL",
    brands: ["Bosch", "Makita", "DeWalt", "Stanley"],
    items: [
      ["دریل چکشی", "Rotary hammer"],
      ["فرز انگشتی", "Die grinder"],
      ["ست آچار بکس", "Socket wrench set"],
      ["پیچ‌گوشتی برقی", "Cordless screwdriver"],
      ["تراز لیزری", "Laser level"],
      ["دستگاه برش", "Cut-off saw"],
      ["آچار ترکمتر", "Torque wrench"],
      ["ست پیچ‌گوشتی", "Screwdriver set"],
      ["کارگاه سیار", "Tool chest"],
      ["دیسک برش", "Cutting disc"],
    ],
    variants: ["12V", "18V", "20V", "24V", "36V", "240W", "500W", "750W", "1100W", "1500W", "2200W", "3000W"],
    specs: [
      ["توان", "Power"],
      ["ولتاژ", "Voltage"],
      ["سرعت بدون بار", "No-load speed"],
      ["گارانتی", "Warranty"],
    ],
    unit: ["عدد", "pc"],
    price: [380000, 42000000],
  },
  {
    slug: "safety",
    fa: "ایمنی و حفاظت",
    en: "Safety & PPE",
    descFa: "تجهیزات حفاظت فردی و ایمنی کارگاه مطابق استانداردهای EN و ANSI.",
    descEn: "Personal protective equipment and site safety gear to EN and ANSI standards.",
    icon: "shield",
    prefix: "SF",
    brands: ["3M", "Honeywell", "MSA", "Uvex"],
    items: [
      ["کلاه ایمنی", "Safety helmet"],
      ["دستکش ضدبرش", "Cut-resistant glove"],
      ["عینک ایمنی", "Safety glasses"],
      ["ماسک تنفسی", "Respirator"],
      ["کفش ایمنی", "Safety boot"],
      ["ماسک جوشکاری", "Welding helmet"],
      ["هارنس و طناب ایمنی", "Fall arrest harness"],
      ["گوشی محافظ", "Ear defender"],
      ["لباس کار", "Workwear"],
      ["جعبه کمک‌های اولیه", "First aid kit"],
    ],
    variants: ["S", "M", "L", "XL", "XXL", "3XL", "4XL", "EN166", "EN388", "EN397", "EN149", "EN20471"],
    specs: [
      ["سایز", "Size"],
      ["استاندارد", "Standard"],
      ["جنس", "Material"],
      ["رنگ", "Color"],
    ],
    unit: ["عدد", "pc"],
    price: [90000, 9500000],
  },
  {
    slug: "motors",
    fa: "موتور و گیربکس",
    en: "Motors & Gearboxes",
    descFa: "الکتروموتور، گیربکس صنعتی و تجهیزات انتقال قدرت برای بارهای پیوسته.",
    descEn: "Electric motors, industrial gearboxes and drivetrain equipment for continuous loads.",
    icon: "motor",
    prefix: "MT",
    brands: ["ABB", "Siemens", "SEW-EURODRIVE", "NORD"],
    items: [
      ["الکتروموتور سه‌فاز", "Three-phase motor"],
      ["الکتروموتور تک‌فاز", "Single-phase motor"],
      ["الکتروموتور ضدانفجار", "Explosion-proof motor"],
      ["گیربکس حلزونی", "Worm gearbox"],
      ["گیربکس خورشیدی", "Planetary gearbox"],
      ["گیربکس شافت مستقیم", "Shaft-mounted gearbox"],
      ["موتور ویبره", "Vibration motor"],
      ["ترمز الکتروموتور", "Motor brake"],
      ["فن خنک‌کننده موتور", "Motor cooling fan"],
      ["شفت و کوپلینگ", "Shaft & coupling"],
    ],
    variants: ["0.37kW", "0.55kW", "0.75kW", "1.1kW", "1.5kW", "2.2kW", "3kW", "4kW", "5.5kW", "7.5kW", "11kW", "15kW"],
    specs: [
      ["توان", "Power"],
      ["دور نامی", "Rated speed"],
      ["تعداد قطب", "Poles"],
      ["کلاس حفاظت", "Protection class"],
    ],
    unit: ["عدد", "pc"],
    price: [2400000, 160000000],
  },
  {
    slug: "welding",
    fa: "جوش و برش",
    en: "Welding & Cutting",
    descFa: "دستگاه جوش، الکترود، سیم جوش و تجهیزات برش پلاسما برای کارگاه‌های سنگین.",
    descEn: "Welding machines, electrodes, wires and plasma cutting for heavy fabrication.",
    icon: "weld",
    prefix: "WL",
    brands: ["ESAB", "Lincoln Electric", "Fronius", "Kemppi"],
    items: [
      ["دستگاه جوش اینورتر", "Inverter welder"],
      ["دستگاه جوش MIG/MAG", "MIG/MAG welder"],
      ["دستگاه جوش TIG", "TIG welder"],
      ["الکترود جوش", "Welding electrode"],
      ["سیم جوش", "MIG wire"],
      ["ماسک جوشکاری", "Welding helmet"],
      ["رگولاتور گاز", "Gas regulator"],
      ["دستگاه برش پلاسما", "Plasma cutter"],
      ["انبر جوش", "Electrode holder"],
      ["گیره مغناطیسی", "Magnetic clamp"],
    ],
    variants: ["120A", "160A", "200A", "250A", "300A", "350A", "400A", "500A", "630A", "2.5mm", "3.2mm", "4mm"],
    specs: [
      ["جریان جوش", "Welding current"],
      ["چرخه کار", "Duty cycle"],
      ["ولتاژ ورودی", "Input voltage"],
      ["گاز محافظ", "Shield gas"],
    ],
    unit: ["عدد", "pc"],
    price: [380000, 180000000],
  },
];

const PROTECTION = ["IP54", "IP65", "IP66", "IP67", "IP20", "IP68"];
const TEMPS = ["-20…+70 °C", "-30…+90 °C", "-10…+60 °C", "-40…+120 °C", "-25…+85 °C", "0…+50 °C"];
const BODIES = ["AISI 304", "Aluminium", "Brass", "PA66", "Carbon steel", "Cast iron"];
const STANDARDS = ["IEC 60947", "ISO 9001", "DIN 43650", "CE / RoHS", "API 598", "EN 10204"];

function brandCode(brand: string) {
  const letters = brand.replace(/[^A-Za-z]/g, "").toUpperCase();
  return letters.slice(0, 3);
}

function roundPrice(value: number) {
  return Math.round(value / 10000) * 10000;
}

const ARTICLES = [
  {
    slug: "how-to-select-vfd",
    titleFa: "راهنمای انتخاب اینورتر صنعتی؛ از بار تا هارمونیک",
    titleEn: "How to select an industrial VFD: load, torque and harmonics",
    excerptFa:
      "انتخاب اینورتر تنها با توان موتور کافی نیست. نوع بار، گشتاور راه‌اندازی، طول کابل و سطح هارمونیک شبکه، چهار عاملی هستند که انتخاب درست را تعیین می‌کنند.",
    excerptEn:
      "Motor power alone is not enough to choose a drive. Load type, starting torque, cable length and network harmonics decide the correct model.",
    cover: "automation",
    tagFa: "اتوماسیون",
    tagEn: "Automation",
    bodyFa: `انتخاب اینورتر در پروژه‌های صنعتی معمولاً با یک عدد آغاز می‌شود: توان موتور. اما تجربه نشان می‌دهد بیشتر خرابی‌های زودهنگام درایو، نه از ضعف دستگاه بلکه از انتخاب نادرست بر اساس همین یک عدد ناشی می‌شود.

## گام اول: نوع بار را مشخص کنید
بارهای گشتاور ثابت مانند نوار نقاله و اکسترودر، جریان بالایی در دور پایین می‌کشند. برای این بارها درایو باید توانایی تأمین گشتاور کامل از دور صفر را داشته باشد. در بارهای گشتاور متغیر مانند فن و پمپ، گشتاور با مربع دور کاهش می‌یابد و انتخاب بر اساس توان نامی معمولاً کافی است.

## گام دوم: شرایط محیطی
دمای تابلو، ارتفاع از سطح دریا و گردوغبار، ظرفیت واقعی درایو را کاهش می‌دهند. اگر درایو در تابلو بسته نصب می‌شود، کاهش ظرفیت (derating) را از کاتالوگ سازنده اعمال کنید؛ در غیر این صورت دمای داخلی تابلو به‌سرعت از حد مجاز عبور می‌کند.

## گام سوم: کابل و EMC
افزایش طول کابل موتور، جریان خازنی و نویز سوئیچینگ را بالا می‌برد. برای کابل‌های بلندتر از ۳۰ متر، فیلتر خروجی یا راکتور را در طراحی لحاظ کنید و کابل شیلددار را جدا از کابل‌های سیگنال اجرا کنید.

## گام چهارم: هارمونیک شبکه
یک درایو ۷.۵ کیلووات روی یک شبکه ضعیف می‌تواند هارمونیک قابل توجهی تولید کند. در کارخانه‌هایی که چند درایو روی یک ترانس نصب می‌شوند، بررسی THD و در صورت نیاز استفاده از فیلتر اکتیو یا راکتور ورودی ضروری است.

- جریان نامی موتور را با ضریب سرویس مقایسه کنید.
- گشتاور راه‌اندازی مورد نیاز را از سازنده ماشین بگیرید.
- حالت کنترل برداری را برای بارهای دینامیکی انتخاب کنید.
- امکان بازیابی انرژی را برای کاربردهای بالابر بررسی کنید.

در پایان، انتخاب درایو را با جدول مشخصات کامل ثبت کنید تا در تعویض یا ارتقای بعدی، مرجع فنی روشنی وجود داشته باشد.`,
    bodyEn: `Choosing a VFD usually starts with one number: motor power. Most early drive failures, however, come from selecting on that number alone.

## 1. Define the load
Constant-torque loads such as conveyors and extruders draw high current at low speed and need full torque from zero speed. Variable-torque loads such as fans and pumps can be selected close to rated power.

## 2. Check the environment
Panel temperature, altitude and dust reduce the real capacity of a drive. Apply the manufacturer's derating when the unit is mounted in an enclosure.

## 3. Cable length and EMC
Long motor cables increase capacitive current and switching noise. Above 30 m, add an output filter or reactor and route shielded cable away from signal wiring.

## 4. Network harmonics
Several drives on one transformer can raise THD noticeably. Check the network and add a reactor or active filter where required.

Record the full specification with the asset so future replacement is unambiguous.`,
  },
  {
    slug: "bearing-failure-diagnosis",
    titleFa: "تشخیص خرابی بلبرینگ از صدا و لرزش",
    titleEn: "Diagnosing bearing failure from noise and vibration",
    excerptFa:
      "هر نوع خرابی بلبرینگ، الگوی ارتعاشی مشخصی دارد. با اندازه‌گیری فرکانس ضربه و بررسی روانکاری می‌توان پیش از توقف خط، عمر باقی‌مانده را تخمین زد.",
    excerptEn:
      "Each bearing defect produces a characteristic vibration signature. Envelope measurements and lubrication checks estimate remaining life before a line stops.",
    cover: "bearing",
    tagFa: "انتقال قدرت",
    tagEn: "Power transmission",
    bodyFa: `بلبرینگ معمولاً بدون هشدار قبلی از کار نمی‌افتد. پیش از تخریب نهایی، نشانه‌هایی در ارتعاش، دما و صدا ظاهر می‌شوند که اگر اندازه‌گیری شوند، تعویض برنامه‌ریزی‌شده جایگزین توقف اضطراری می‌شود.

## فرکانس‌های مشخصه
هر بلبرینگ چهار فرکانس مشخصه دارد: فرکانس خرابی رینگ بیرونی (BPFO)، رینگ داخلی (BPFI)، غلتک (BSF) و قفسه (FTF). این فرکانس‌ها از تعداد غلتک و هندسه بلبرینگ محاسبه می‌شوند و در نرم‌افزارهای پایش وضعیت قابل تعریف هستند.

## پوشش ارتعاشی
در مراحل اولیه، ضربه‌های کوتاه در سیگنال ارتعاش دیده می‌شوند اما در طیف معمولی ضعیف‌اند. استفاده از تکنیک پوشش (envelope) یا شتاب‌سنج با باند فرکانسی بالا، این ضربه‌ها را تقویت می‌کند و امکان تشخیص زودهنگام را فراهم می‌آورد.

## روانکاری و آلودگی
بیش از نیمی از خرابی‌ها به روانکاری نادرست مربوط است: مقدار کم، گریس ناسازگار یا آلودگی ذرات. نمونه‌گیری گریس و بررسی رنگ و بافت آن، اطلاعات ارزشمندی می‌دهد. در محیط‌های مرطوب، آب‌بندی و نوع گریس باید با شرایط کارخانه تطبیق داده شود.

## نصب
نصب با چکش یا حرارت کنترل‌نشده، مسیر غلتش را آسیب می‌زند و عمر بلبرینگ را به کسری کاهش می‌دهد. استفاده از پرس هیدرولیک، گرم‌کن القایی و ابزار مخصوص نصب، بخشی از استاندارد تعمیرات است.

- ارتعاش را در سه جهت اندازه‌گیری کنید.
- روند را به‌صورت هفتگی ثبت کنید، نه فقط در لحظه خرابی.
- دمای پوسته یاتاقان را با بار مقایسه کنید.
- بلبرینگ معیوب را برای بررسی به تأمین‌کننده برگردانید.

ثبت داده‌های پایش وضعیت، تفاوت بین نگهداری واکنشی و نگهداری پیش‌بینانه است.`,
    bodyEn: `Bearings rarely fail without warning. Vibration, temperature and noise change before final destruction, and measured trends turn emergency stops into planned replacements.

## Characteristic frequencies
Every bearing has BPFO, BPFI, BSF and FTF frequencies derived from geometry. Envelope analysis highlights early impacts that are weak in a standard spectrum.

## Lubrication and contamination
More than half of failures relate to lubrication: wrong quantity, incompatible grease or particle contamination. Sample and inspect grease in wet or dusty environments.

## Mounting
Hammering or uncontrolled heating damages the raceway. Use a hydraulic press, induction heater and proper fitting tools.

Trend measurements weekly in three directions, compare housing temperature with load, and return failed bearings for root-cause review.`,
  },
  {
    slug: "industrial-safety-checklist",
    titleFa: "چک‌لیست تجهیزات ایمنی کارگاه صنعتی",
    titleEn: "Industrial site safety equipment checklist",
    excerptFa:
      "ایمنی کارگاه با خرید چند کلاه ایمنی کامل نمی‌شود. این چک‌لیست، اقلام ضروری و بازه بازرسی هرکدام را برای واحد HSE مشخص می‌کند.",
    excerptEn:
      "Site safety is not a shelf of helmets. This checklist defines essential PPE and inspection intervals for the HSE team.",
    cover: "safety",
    tagFa: "ایمنی",
    tagEn: "Safety",
    bodyFa: `بازرسی ایمنی زمانی مؤثر است که به فهرست مشخص و دوره‌ای متصل باشد. چک‌لیست زیر بر اساس پرتکرارترین موارد در کارخانه‌های تولیدی تدوین شده است.

## حفاظت سر و صورت
کلاه ایمنی باید مطابق EN 397 باشد و تاریخ تولید آن ثبت شود. تسمه داخلی، ترک پوسته و آفتاب‌خوردگی پلاستیک هر شش ماه بررسی می‌شود. برای محیط‌های جوشکاری، ماسک با فیلتر مناسب و شیشه محافظ جایگزین شود.

## حفاظت چشم
عینک ایمنی در برابر ذرات پرتابی، مایع شیمیایی و پرتو UV سه استاندارد متفاوت دارد. استفاده از یک مدل برای همه ایستگاه‌ها، خطای رایجی است که در ارزیابی ریسک باید اصلاح شود.

## حفاظت شنوایی
در محیط‌های بالای ۸۵ دسی‌بل، گوشی محافظ اجباری است. اندازه‌گیری صدا باید در شرایط تولید عادی انجام شود، نه در سکوت تعطیلات.

## حفاظت تنفسی
ماسک‌های فیلتردار برای ذرات و ماسک‌های کارتریجی برای گازها کاربرد دارند. برنامه تعویض فیلتر و آموزش تست آب‌بندی، بخشی از تجهیزات است، نه لوازم مصرفی ساده.

## سقوط از ارتفاع
هارنس باید هر بار پیش از استفاده بازرسی چشمی شود و سالانه بازرسی فنی داشته باشد. نقطه اتصال باید مستقل و با مقاومت کافی انتخاب شود.

- ثبت تاریخ خرید و بازرسی هر قطعه
- آموزش استفاده صحیح، نه فقط توزیع
- نگهداری در محل خشک و دور از نور مستقیم
- جایگزینی فوری اقلام آسیب‌دیده

خرید تجهیزات ایمنی، تنها اولین قدم است؛ ثبت، بازرسی و آموزش، سه قدم بعدی هستند.`,
    bodyEn: `Safety inspections only work when tied to a defined schedule. This checklist covers the most frequent gaps in manufacturing plants.

- Helmets to EN 397, production date recorded, shell and harness checked every six months.
- Eye protection matched to hazard: impact, chemical or UV.
- Hearing protection mandatory above 85 dB, measured during normal production.
- Respirator filter replacement and fit testing treated as part of the equipment, not an accessory.
- Harnesses inspected before every use and annually by a competent person.

Record purchase and inspection dates, train users, store gear dry and replace damaged items immediately.`,
  },
  {
    slug: "control-valve-sizing",
    titleFa: "سایزینگ شیر کنترل؛ چرا CV تنها کافی نیست",
    titleEn: "Control valve sizing: why Cv is not enough",
    excerptFa:
      "شیر کنترل بزرگ‌تر از نیاز، کنترل‌پذیری را از بین می‌برد. محاسبه CV همراه با بررسی کاویتاسیون، نویز و نسبت‌های کاری، انتخاب دقیق‌تری می‌دهد.",
    excerptEn:
      "An oversized control valve destroys controllability. Cv calculation plus cavitation, noise and turndown checks yields the right selection.",
    cover: "valve",
    tagFa: "شیرآلات",
    tagEn: "Valves",
    bodyFa: `در انتخاب شیر کنترل، محاسبه ضریب CV نقطه شروع است، نه پایان کار. شیر بیش از حد بزرگ، در بازشدگی‌های کم کار می‌کند و کنترل فشار و دبی را ناپایدار می‌کند.

## محاسبه CV
CV بر اساس دبی، افت فشار، چگالی سیال و نوع جریان (مایع، گاز یا بخار) محاسبه می‌شود. برای مایعات، افت فشار واقعی و فشار بخار اشباع باید در نظر گرفته شود؛ در غیر این صورت کاویتاسیون در محاسبات دیده نمی‌شود.

## کاویتاسیون و فلاشینگ
اگر فشار در وناکونتراکتا زیر فشار بخار برسد، حباب‌ها تشکیل و سپس فروپاشی می‌کنند. این پدیده هم صدای شدید تولید می‌کند و هم تریم شیر را تخریب می‌کند. انتخاب تریم ضدکاویتاسیون یا تغییر آرایش خط، راه‌حل‌های متداول هستند.

## نسبت کاری
نسبت حداکثر به حداقل دبی مورد نیاز، محدوده کاری شیر را تعیین می‌کند. شیرهای روتاری در نسبت‌های بالا عملکرد بهتری دارند؛ شیرهای گلوب برای کنترل دقیق در نسبت‌های متوسط مناسب‌ترند.

## اکچویتور
نیروی اکچویتور باید با نیروی نامیزان شیر در بدترین شرایط تطبیق داده شود. برای شیرهای بزرگ، محاسبه دقیق نیروی نشستن و انتخاب اکچویتور پنوماتیک یا برقی، از لرزش و نوسان جلوگیری می‌کند.

- مشخصات سیال را کامل ثبت کنید.
- افت فشار در حداکثر و حداقل دبی را جدا حساب کنید.
- سطح نویز مجاز کارخانه را در انتخاب لحاظ کنید.
- امکان بای‌پس برای تعمیرات پیش‌بینی شود.

انتخاب شیر کنترل، تصمیمی مهندسی است که اثر مستقیم بر کیفیت محصول و مصرف انرژی دارد.`,
    bodyEn: `Cv is the start of control valve selection, not the end. An oversized valve operates near its seat and destabilises pressure or flow control.

## Cv and cavitation
Calculate Cv from flow, pressure drop, density and phase. For liquids, use actual pressure drop and vapour pressure so cavitation is visible in the calculation.

## Range and actuator
Match turndown to the process, choose rotary trims for wide ranges and globe valves for precise mid-range control. Size the actuator against the worst-case unbalance force.

Record fluid data, calculate pressure drop at maximum and minimum flow, check plant noise limits and provide a bypass for maintenance.`,
  },
  {
    slug: "motor-efficiency-ie3",
    titleFa: "کلاس بازدهی IE3 و محاسبه بازگشت سرمایه",
    titleEn: "IE3 motor efficiency and payback calculation",
    excerptFa:
      "ارتقای موتور از IE2 به IE3 معمولاً هزینه بیشتری دارد، اما در موتورهای با ساعت کار بالا، تفاوت تلفات می‌تواند در دو سال جبران شود.",
    excerptEn:
      "Moving from IE2 to IE3 costs more upfront, but for high-duty motors the loss difference can pay back within two years.",
    cover: "motor",
    tagFa: "موتور",
    tagEn: "Motors",
    bodyFa: `کلاس بازدهی موتور (IE1 تا IE4) در استاندارد IEC 60034-30 تعریف شده است. تفاوت ظاهری بین دو کلاس ممکن است چند درصد به نظر برسد، اما در محاسبه سالانه، همین چند درصد به عدد قابل توجهی تبدیل می‌شود.

## محاسبه تلفات
اگر موتور ۱۵ کیلووات با بازدهی ۹۱ درصد کار کند، توان تلف‌شده حدود ۱.۴۸ کیلووات است. موتور IE3 با بازدهی ۹۳ درصد، تلفات را به حدود ۱.۱۳ کیلووات کاهش می‌دهد. اختلاف ۰.۳۵ کیلووات در ۴٬۰۰۰ ساعت کار سالانه، بیش از ۱٬۴۰۰ کیلووات‌ساعت صرفه‌جویی است.

## عوامل مؤثر بر بازدهی واقعی
بازدهی نامی در بار کامل اعلام می‌شود. در بارهای کمتر از ۵۰ درصد، افت بازدهی محسوس است. انتخاب موتور بر اساس بار واقعی و نه توان پلاک، از این افت جلوگیری می‌کند.

## درایو و بازدهی سیستم
استفاده از اینورتر برای بارهای متغیر، مصرف را به‌طور چشمگیری کاهش می‌دهد، اما تلفات درایو و هارمونیک نیز باید در محاسبه لحاظ شود. برای بارهای ثابت با ساعت کار بالا، موتور IE3 بدون درایو می‌تواند گزینه اقتصادی‌تری باشد.

## تعمیر یا تعویض
بازپیچی (rewinding) موتور، بازدهی را معمولاً یک تا سه درصد کاهش می‌دهد. برای موتورهای قدیمی با کار پیوسته، تعویض با موتور IE3 اغلب اقتصادی‌تر از تعمیر است.

- ساعت کار سالانه را دقیق برآورد کنید.
- بار واقعی را با اندازه‌گیری جریان تعیین کنید.
- هزینه انرژی را با تعرفه صنعتی حساب کنید.
- عمر باقی‌مانده موتور را در تصمیم لحاظ کنید.

انتخاب موتور، یک تصمیم سرمایه‌ای بلندمدت است؛ نه فقط خرید یک قطعه.`,
    bodyEn: `IE efficiency classes (IE1 to IE4) are defined in IEC 60034-30. A few percentage points look small but become significant over a year of operation.

## Loss calculation
A 15 kW motor at 91% efficiency dissipates about 1.48 kW; an IE3 unit at 93% dissipates about 1.13 kW. At 4,000 hours per year that difference exceeds 1,400 kWh.

## Real operating efficiency
Nameplate efficiency is at full load; below 50% load it falls noticeably, so size to actual load. For variable loads, include drive losses and harmonics in the comparison.

Consider remaining motor life, annual hours, measured load and industrial energy tariff before deciding between rewinding and replacement.`,
  },
];

export function seedDatabase(db: DatabaseSync) {
  const existing = db.prepare("SELECT COUNT(*) AS c FROM categories").get() as { c: number };
  if (existing.c > 0) return;

  const insertCategory = db.prepare(
    `INSERT INTO categories (slug, name_fa, name_en, desc_fa, desc_en, icon, sort)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
  );
  const insertProduct = db.prepare(
    `INSERT INTO products
      (sku, slug, category_id, name_fa, name_en, short_fa, short_en, desc_fa, desc_en,
       brand, price, unit_fa, unit_en, stock, min_qty, specs, image, datasheet, featured, active, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', '', ?, 1, ?)`,
  );

  db.exec("BEGIN");
  try {
    CATEGORIES.forEach((cat, categoryIndex) => {
      const result = insertCategory.run(
        cat.slug,
        cat.fa,
        cat.en,
        cat.descFa,
        cat.descEn,
        cat.icon,
        categoryIndex,
      );
      const categoryId = Number(result.lastInsertRowid);

      cat.items.forEach(([itemFa, itemEn], itemIndex) => {
        cat.brands.forEach((brand, brandIndex) => {
          cat.variants.forEach((variant, variantIndex) => {
            const abbr = brandCode(brand);
            const model = `${abbr}${(itemIndex + 1) * 100 + variantIndex * 7 + 3}`;
            const sku = `${cat.prefix}-${String(itemIndex + 1).padStart(2, "0")}${String(
              variantIndex + 1,
            ).padStart(2, "0")}-${brandIndex + 1}`;
            const slug = slugify(
              `${itemEn}-${brand}-${model}-${variant.replace(/[^a-z0-9]+/gi, "-")}`,
            );
            const nameFa = `${itemFa} ${brand} مدل ${model}`;
            const nameEn = `${itemEn} — ${brand} ${model}`;
            const shortFa = `${itemFa} ${brand} با کیفیت صنعتی، مناسب برای شرایط کاری پیوسته و نصب در تابلو یا خط تولید.`;
            const shortEn = `${itemEn} by ${brand}, built for continuous industrial duty and panel or line installation.`;
            const descFa = `${nameFa} یکی از اقلام گروه ${cat.fa} است که برای استفاده در خطوط تولید، تابلوهای صنعتی و واحدهای نگهداری و تعمیرات عرضه می‌شود. این کالا با کنترل کیفیت ورودی و همراه با مدارک فنی تأمین می‌گردد.

مشخصه اصلی این مدل، بازه ${variant} است. در صورت نیاز به جایگزین معادل یا نسخه سفارشی، کارشناسان فنی ما گزینه‌های موجود را بررسی می‌کنند. برای سفارش‌های عمده و پروژه‌ای، امکان استعلام تجمیعی و زمان‌بندی تحویل وجود دارد.`;
            const descEn = `${nameEn} belongs to the ${cat.en} group, supplied for production lines, industrial panels and maintenance departments. Every unit is incoming-inspected and delivered with technical documentation.

This model is specified for ${variant}. Equivalent or custom variants can be reviewed by our application engineers, and consolidated quoting with scheduled delivery is available for project orders.`;

            const specs = [
              { k_fa: cat.specs[0][0], k_en: cat.specs[0][1], v_fa: variant, v_en: variant },
              {
                k_fa: cat.specs[1][0],
                k_en: cat.specs[1][1],
                v_fa: PROTECTION[(itemIndex + variantIndex) % PROTECTION.length],
                v_en: PROTECTION[(itemIndex + variantIndex) % PROTECTION.length],
              },
              {
                k_fa: cat.specs[2][0],
                k_en: cat.specs[2][1],
                v_fa: TEMPS[(itemIndex + brandIndex) % TEMPS.length],
                v_en: TEMPS[(itemIndex + brandIndex) % TEMPS.length],
              },
              {
                k_fa: cat.specs[3][0],
                k_en: cat.specs[3][1],
                v_fa: BODIES[(variantIndex + brandIndex) % BODIES.length],
                v_en: BODIES[(variantIndex + brandIndex) % BODIES.length],
              },
              {
                k_fa: "استاندارد",
                k_en: "Standard",
                v_fa: STANDARDS[(itemIndex + variantIndex) % STANDARDS.length],
                v_en: STANDARDS[(itemIndex + variantIndex) % STANDARDS.length],
              },
            ];

            const spread = cat.price[1] - cat.price[0];
            const factor = ((itemIndex * 97 + variantIndex * 41 + categoryIndex * 13) % 100) / 100;
            const quoted = (itemIndex + variantIndex + brandIndex) % 9 === 0;
            const price = quoted ? 0 : Math.max(cat.price[0], roundPrice(cat.price[0] + spread * factor));
            const stock = (itemIndex * 3 + variantIndex * 7 + brandIndex) % 13 === 0 ? 0 : ((itemIndex * 23 + variantIndex * 17 + categoryIndex * 5) % 140) + 1;
            const featured = (itemIndex === 0 || itemIndex === 4) && variantIndex === 2 ? 1 : 0;
            const createdAt = new Date(Date.now() - ((itemIndex * 12 + variantIndex * 3 + categoryIndex) % 120) * 86400000).toISOString();

            insertProduct.run(
              sku,
              slug,
              categoryId,
              nameFa,
              nameEn,
              shortFa,
              shortEn,
              descFa,
              descEn,
              brand,
              price,
              cat.unit[0],
              cat.unit[1],
              stock,
              itemIndex % 4 === 0 ? 5 : 1,
              JSON.stringify(specs),
              featured,
              createdAt,
            );
          });
        });
      });
    });

    const insertArticle = db.prepare(
      `INSERT INTO articles (slug, title_fa, title_en, excerpt_fa, excerpt_en, body_fa, body_en, cover, tag_fa, tag_en, published, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?)`,
    );
    ARTICLES.forEach((article, index) => {
      insertArticle.run(
        article.slug,
        article.titleFa,
        article.titleEn,
        article.excerptFa,
        article.excerptEn,
        article.bodyFa,
        article.bodyEn,
        article.cover,
        article.tagFa,
        article.tagEn,
        new Date(Date.now() - (index + 1) * 9 * 86400000).toISOString(),
      );
    });

    db.exec("COMMIT");
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
