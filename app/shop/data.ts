export type L = { en: string; bn: string };
export type Category = "men" | "women" | "kids";
export type ColorOption = { id: string; name: L; hex: string };

export type Product = {
  id: string;
  name: L;
  kind: L;
  category: Category;
  collection: string;
  price: number;
  salePrice?: number | undefined;
  colors: ColorOption[];
  sizes: string[];
  soldOutSizes: string[];
  stock: number;
  isNew: boolean;
  popularity: number;
  addedAt: number;
  images: string[];
  description: L;
  fabric: L;
  fit: L;
  care: L;
};

export const photo = (id: string, w = 900, h = Math.round(w * 1.25), extra = "") =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75${extra}`;

const l = (en: string, bn: string): L => ({ en, bn });

export const COLORS: Record<string, ColorOption> = Object.fromEntries(
  (
    [
      ["black", "Black", "কালো", "#1a1a1a"],
      ["white", "White", "সাদা", "#f4f2ee"],
      ["beige", "Beige", "বেইজ", "#cdb796"],
      ["navy", "Navy", "নেভি", "#1f2a47"],
      ["green", "Forest", "গাঢ় সবুজ", "#1f4a38"],
      ["red", "Red", "লাল", "#a82a2f"],
      ["blue", "Denim Blue", "ডেনিম নীল", "#5777a0"],
      ["rust", "Rust", "মরিচা", "#a8633f"],
    ] as const
  ).map(([id, en, bn, hex]) => [id, { id, name: l(en, bn), hex }]),
);

const ADULT = ["S", "M", "L", "XL", "XXL"];
const WAIST = ["30", "32", "34", "36"];
const KIDS = ["2-3Y", "4-5Y", "6-7Y", "8-9Y"];

const FABRICS = {
  cotton: l("100% cotton", "১০০% কটন"),
  blend: l("Cotton blend", "কটন ব্লেন্ড"),
  denim: l("Cotton denim", "কটন ডেনিম"),
  silk: l("Silk blend", "সিল্ক ব্লেন্ড"),
  suit: l("Poly-viscose suiting", "পলি-ভিসকস স্যুটিং"),
  knit: l("Soft knit", "নরম নিট"),
};

type Row = [
  id: string, en: string, bn: string, kindEn: string, kindBn: string, category: Category,
  collection: string, price: number, sale: number, colors: string, sizes: string[],
  soldOut: string[], stock: number, isNew: boolean, popularity: number, image: string,
  fabric: keyof typeof FABRICS,
];

const rows: Row[] = [
  ["oxford-white-shirt","Signature White Shirt","সিগনেচার সাদা শার্ট","Shirts","শার্ট","men","tailored",1850,0,"white,navy,black",ADULT,[],24,true,92,"1603252109303-2751441dd157","cotton"],
  ["navy-suit","Navy Two-Piece Suit","নেভি টু-পিস স্যুট","Tailoring","টেইলরিং","men","tailored",8950,7450,"navy,black",ADULT,["XXL"],6,true,78,"1617137968427-85924c800a22","suit"],
  ["washed-denim-jacket","Washed Denim Jacket","ওয়াশড ডেনিম জ্যাকেট","Jackets","জ্যাকেট","men","denim",3200,0,"blue,black",ADULT,["S"],14,false,88,"1516257984-b1b4d707412e","denim"],
  ["essential-tee","Essential Crew Tee","এসেনশিয়াল ক্রু টি-শার্ট","T-Shirts","টি-শার্ট","men","everyday",750,590,"white,black,green",ADULT,[],60,false,97,"1521572163474-6864f9cf17ab","cotton"],
  ["slim-chino","Tapered Chino Jogger","টেপার্ড চিনো জগার","Trousers","ট্রাউজার","men","everyday",1950,0,"beige,black,green",WAIST,[],18,true,70,"1473966968600-fa801b869a1a","blend"],
  ["leather-look-biker","Biker Jacket","বাইকার জ্যাকেট","Jackets","জ্যাকেট","men","denim",5400,4600,"black",ADULT,[],0,false,66,"1551028719-00167b16eac5","blend"],
  ["classic-jeans","Straight Fit Jeans","স্ট্রেইট ফিট জিন্স","Denim","ডেনিম","men","denim",2450,0,"blue,black",WAIST,["36"],22,false,85,"1542272604-787c3835535d","denim"],
  ["heritage-saree","Heritage Woven Saree","হেরিটেজ বোনা শাড়ি","Sarees","শাড়ি","women","festive",4800,0,"navy,red",["Free Size"],[],9,true,94,"1610030469983-98e550d6193c","silk"],
  ["crimson-gown","Crimson Flare Gown","ক্রিমসন ফ্লেয়ার গাউন","Dresses","ড্রেস","women","festive",5600,4750,"red,black",ADULT.slice(0,4),[],7,false,81,"1595777457583-95e059d581b8","silk"],
  ["floral-wrap-dress","Floral Wrap Dress","ফ্লোরাল র‍্যাপ ড্রেস","Dresses","ড্রেস","women","everyday",2850,0,"white,beige",ADULT.slice(0,4),["S"],15,true,89,"1496747611176-843222e1e57c","blend"],
  ["striped-shirt","Striped Poplin Shirt","স্ট্রাইপ পপলিন শার্ট","Tops","টপস","women","tailored",1650,1350,"white,black",ADULT.slice(0,4),[],20,false,74,"1583496661160-fb5886a0aaaa","cotton"],
  ["rose-jogger","Rose Utility Trousers","রোজ ইউটিলিটি ট্রাউজার","Trousers","ট্রাউজার","women","everyday",1750,0,"beige,black",ADULT.slice(0,4),[],3,true,62,"1594633312681-425c7b97ccd1","blend"],
  ["soft-knit-pullover","Soft Knit Pullover","সফট নিট পুলওভার","Knitwear","নিটওয়্যার","women","everyday",2100,0,"white,beige,green",ADULT.slice(0,4),[],26,false,86,"1543087903-1ac2ec7aa8c5","knit"],
  ["copper-bomber","Copper Bomber Jacket","কপার বম্বার জ্যাকেট","Jackets","জ্যাকেট","women","denim",3400,2790,"rust,black",ADULT.slice(0,4),[],11,false,73,"1591047139829-d91aecb6caea","blend"],
  ["little-gentleman","Little Gentleman Cardigan Set","লিটল জেন্টলম্যান কার্ডিগান সেট","Sets","সেট","kids","festive",2200,0,"navy,blue",KIDS,[],12,true,79,"1519238263530-99bdd11df2ea","knit"],
  ["polka-blouse","Polka Dot Blouse","পোলকা ডট ব্লাউজ","Tops","টপস","kids","everyday",950,790,"white",KIDS,["2-3Y"],25,true,83,"1518831959646-742c3a14ebf7","cotton"],
  ["kids-red-polo","Play Day Polo","প্লে ডে পোলো","T-Shirts","টি-শার্ট","kids","everyday",850,0,"red,navy,white",KIDS,[],40,false,90,"1471286174890-9c112ffca5b4","cotton"],
  ["explorer-hoodie","Little Explorer Jacket","লিটল এক্সপ্লোরার জ্যাকেট","Jackets","জ্যাকেট","kids","denim",1650,1290,"rust,green",KIDS,[],8,false,68,"1503919545889-aef636e10ad4","blend"],
];

export const products: Product[] = rows.map(
  ([id, en, bn, kEn, kBn, category, collection, price, sale, colors, sizes, soldOutSizes, stock, isNew, popularity, image, fabric], i) => ({
    id,
    name: l(en, bn),
    kind: l(kEn, kBn),
    category,
    collection,
    price,
    salePrice: sale || undefined,
    colors: colors.split(",").map((c) => COLORS[c]!),
    sizes,
    soldOutSizes,
    stock,
    isNew,
    popularity,
    addedAt: isNew ? 100 + i : i,
    images: [
      photo(image),
      photo(image, 900, 1125, "&crop=focalpoint&fp-y=0.35&fp-z=1.7"),
      photo(image, 900, 1125, "&crop=focalpoint&fp-y=0.7&fp-z=1.7"),
    ],
    description: l(
      `The ${en} is an easy, considered piece with a clean line that works from weekday to celebration.`,
      `${bn} — পরিচ্ছন্ন কাটের একটি মার্জিত পোশাক, প্রতিদিন থেকে উৎসব সবখানেই মানানসই।`,
    ),
    fabric: FABRICS[fabric],
    fit: l("Regular fit", "রেগুলার ফিট"),
    care: l("Gentle wash, dry in shade", "হালকা ধোয়া, ছায়ায় শুকান"),
  }),
);

export const getProduct = (id?: string) => products.find((p) => p.id === id);
export const finalPrice = (p: Product) => p.salePrice ?? p.price;

export const categories: { id: Category; title: L; image: string; to: string }[] = [
  { id: "men", title: l("Men's Fashion", "পুরুষদের ফ্যাশন"), image: "1507679799987-c73779587ccf", to: "/men" },
  { id: "women", title: l("Women's Fashion", "নারীদের ফ্যাশন"), image: "1539109136881-3be0616acf4b", to: "/women" },
  { id: "kids", title: l("Kids' Collection", "শিশুদের কালেকশন"), image: "1503944583220-79d8926ad5e2", to: "/kids" },
];

export const collections = [
  { id: "tailored", title: l("The Tailored Edit", "টেইলার্ড এডিট"), text: l("Sharp shirts and suiting for the days that ask for more.", "বিশেষ দিনের জন্য পরিপাটি শার্ট ও স্যুট।"), image: "1598033129183-c4f50c736f10" },
  { id: "festive", title: l("Festive Colour", "উৎসবের রঙ"), text: l("Sarees, gowns and little sets made for celebration.", "উৎসবের জন্য শাড়ি, গাউন ও ছোটদের সেট।"), image: "1612336307429-8a898d10e223" },
  { id: "denim", title: l("Denim & Layers", "ডেনিম ও লেয়ার"), text: l("Jackets and jeans that only get better with wear.", "জ্যাকেট ও জিন্স, যত পরবেন তত আপন।"), image: "1520975954732-35dd22299614" },
  { id: "everyday", title: l("Everyday Ease", "প্রতিদিনের স্বাচ্ছন্দ্য"), text: l("Soft, dependable pieces for daily confidence.", "প্রতিদিনের আত্মবিশ্বাসের জন্য আরামদায়ক পোশাক।"), image: "1490481651871-ab68de25d43d" },
];

export const districts: [string, string][] = [
  ["Narayanganj","নারায়ণগঞ্জ"],["Dhaka","ঢাকা"],["Gazipur","গাজীপুর"],["Munshiganj","মুন্সীগঞ্জ"],["Narsingdi","নরসিংদী"],["Cumilla","কুমিল্লা"],["Chattogram","চট্টগ্রাম"],["Sylhet","সিলেট"],["Rajshahi","রাজশাহী"],["Khulna","খুলনা"],["Barishal","বরিশাল"],["Rangpur","রংপুর"],["Mymensingh","ময়মনসিংহ"],["Bogura","বগুড়া"],["Jashore","যশোর"],["Other district","অন্য জেলা"],
];

export const demoOrders = [
  { id: "DEMO-1003", date: "2025-01-18", step: 1, district: "Narayanganj", lines: [{ productId: "floral-wrap-dress", qty: 1, size: "M", color: "white" }] },
  { id: "DEMO-1002", date: "2025-01-09", step: 2, district: "Dhaka", lines: [{ productId: "oxford-white-shirt", qty: 2, size: "L", color: "white" }] },
  { id: "DEMO-1001", date: "2024-12-20", step: 3, district: "Dhaka", lines: [{ productId: "essential-tee", qty: 3, size: "M", color: "black" }, { productId: "classic-jeans", qty: 1, size: "32", color: "blue" }] },
];
