// NOTE: dish names and prices are sample data. Replace them with the restaurant's current menu.
import type { Locale } from "@/i18n/config";

export type L = Record<Locale, string>;
export type Tag = "Chef's Special" | "Spicy" | "Bestseller" | "Jain available";
export type Dish = { name: L; desc: L; price: number; tags?: Tag[] };
export type MenuCategory = { id: string; title: L; subtitle: L; image: string; dishes: Dish[] };

const d = (en: string, mr: string, hi: string): L => ({ en, mr, hi });

export const menu: MenuCategory[] = [
  {
    id: "soups",
    title: d("Soups", "सूप", "सूप"),
    subtitle: d("Warm beginnings", "उबदार सुरुवात", "गर्म शुरुआत"),
    image: "/images/hot-sour-soup.webp",
    dishes: [
      { name: d("Hot & Sour Soup", "हॉट अँड सावर सूप", "हॉट एंड सावर सूप"), desc: d("Tangy, peppery broth with crunchy vegetables", "कुरकुरीत भाज्यांसह आंबट-तिखट सूप", "कुरकुरी सब्ज़ियों के साथ खट्टा-तीखा सूप"), price: 140, tags: ["Spicy"] },
      { name: d("Cream of Tomato", "क्रीम ऑफ टोमॅटो", "क्रीम ऑफ टोमैटो"), desc: d("Velvety tomato soup finished with fresh cream", "ताज्या क्रीमसह मुलायम टोमॅटो सूप", "ताज़ी क्रीम के साथ मुलायम टमाटर सूप"), price: 130 },
      { name: d("Manchow Soup", "मनचाऊ सूप", "मनचाऊ सूप"), desc: d("Indo-Chinese classic topped with crispy noodles", "कुरकुरीत नूडल्ससह इंडो-चायनीज सूप", "कुरकुरे नूडल्स के साथ इंडो-चाइनीज़ सूप"), price: 140, tags: ["Bestseller"] },
      { name: d("Lemon Coriander Soup", "लेमन कोरिअँडर सूप", "लेमन कोरिएंडर सूप"), desc: d("Light clear soup with lemon and fresh coriander", "लिंबू आणि कोथिंबिरीचे हलके सूप", "नींबू और धनिये वाला हल्का सूप"), price: 130 },
    ],
  },
  {
    id: "starters",
    title: d("Tandoor & Starters", "तंदूर व स्टार्टर्स", "तंदूर और स्टार्टर्स"),
    subtitle: d("From the clay oven and the wok", "तंदूर आणि कढईतून", "तंदूर और कड़ाही से"),
    image: "/images/paneer-tikka.webp",
    dishes: [
      { name: d("Paneer Tikka", "पनीर टिक्का", "पनीर टिक्का"), desc: d("Cottage cheese marinated in hung curd and spices, charred in the tandoor", "दही-मसाल्यात मुरवलेले पनीर, तंदूरमध्ये भाजलेले", "दही-मसालों में मैरिनेट पनीर, तंदूर में सिंका"), price: 280, tags: ["Bestseller"] },
      { name: d("Veg Seekh Kebab", "व्हेज सीख कबाब", "वेज सीख कबाब"), desc: d("Spiced vegetable kebabs grilled on skewers", "सळीवर भाजलेले मसालेदार भाज्यांचे कबाब", "सीख पर ग्रिल किए मसालेदार सब्ज़ी कबाब"), price: 260 },
      { name: d("Paneer Chilli (Dry)", "पनीर चिली (ड्राय)", "पनीर चिली (ड्राई)"), desc: d("Wok-tossed paneer with peppers, onion and chilli", "ढोबळी मिरची, कांदा आणि मिरचीसह परतलेले पनीर", "शिमला मिर्च, प्याज़ और मिर्च के साथ भुना पनीर"), price: 270, tags: ["Spicy"] },
      { name: d("Hara Bhara Kebab", "हरा भरा कबाब", "हरा भरा कबाब"), desc: d("Spinach, peas and potato patties with mint chutney", "पुदिना चटणीसह पालक, मटार, बटाट्याच्या टिक्की", "पुदीना चटनी के साथ पालक, मटर, आलू की टिक्की"), price: 240 },
      { name: d("Crispy Corn", "क्रिस्पी कॉर्न", "क्रिस्पी कॉर्न"), desc: d("Golden fried corn tossed with pepper and spring onion", "मिरी आणि कांद्याच्या पातीसह तळलेले कॉर्न", "काली मिर्च और हरे प्याज़ के साथ तला कॉर्न"), price: 220 },
      { name: d("Mushroom Tikka", "मशरूम टिक्का", "मशरूम टिक्का"), desc: d("Tandoori mushrooms in a smoky marinade", "धुरकट मसाल्यातील तंदूरी मशरूम", "धुएँदार मसाले में तंदूरी मशरूम"), price: 270 },
    ],
  },
  {
    id: "mains",
    title: d("Main Course", "मुख्य जेवण", "मेन कोर्स"),
    subtitle: d("Rich, slow-cooked gravies", "मंद आचेवरच्या दाट ग्रेव्ही", "धीमी आँच पर बनी गाढ़ी ग्रेवी"),
    image: "/images/paneer-butter-masala.webp",
    dishes: [
      { name: d("Paneer Butter Masala", "पनीर बटर मसाला", "पनीर बटर मसाला"), desc: d("Soft paneer in a buttery tomato-cashew gravy", "लोणीदार टोमॅटो-काजू ग्रेव्हीतील मऊ पनीर", "मक्खनदार टमाटर-काजू ग्रेवी में नरम पनीर"), price: 290, tags: ["Bestseller"] },
      { name: d("Kadhai Paneer", "कढाई पनीर", "कड़ाही पनीर"), desc: d("Paneer and peppers in freshly ground kadhai masala", "ताज्या कढाई मसाल्यात पनीर आणि ढोबळी मिरची", "ताज़े कड़ाही मसाले में पनीर और शिमला मिर्च"), price: 290, tags: ["Spicy"] },
      { name: d("Dal Makhani", "दाल मखनी", "दाल मखनी"), desc: d("Black lentils simmered overnight with butter and cream", "लोणी आणि क्रीमसह रात्रभर शिजवलेली काळी डाळ", "मक्खन और क्रीम के साथ रात भर पकी काली दाल"), price: 240, tags: ["Chef's Special"] },
      { name: d("Veg Kolhapuri", "व्हेज कोल्हापुरी", "वेज कोल्हापुरी"), desc: d("Mixed vegetables in a fiery Kolhapuri masala", "झणझणीत कोल्हापुरी मसाल्यातील मिक्स भाज्या", "तीखे कोल्हापुरी मसाले में मिक्स सब्ज़ियाँ"), price: 260, tags: ["Spicy"] },
      { name: d("Atithi Special Sabzi", "अतिथी स्पेशल भाजी", "अतिथि स्पेशल सब्ज़ी"), desc: d("House-style vegetable curry from our chef", "आमच्या शेफची खास भाजी", "हमारे शेफ की खास सब्ज़ी"), price: 300, tags: ["Chef's Special"] },
      { name: d("Dal Tadka", "दाल तडका", "दाल तड़का"), desc: d("Yellow dal tempered with ghee, garlic and cumin", "तूप, लसूण आणि जिऱ्याची फोडणी दिलेली पिवळी डाळ", "घी, लहसुन और जीरे का तड़का लगी पीली दाल"), price: 200, tags: ["Jain available"] },
    ],
  },
  {
    id: "biryani",
    title: d("Biryani & Rice", "बिर्याणी व भात", "बिरयानी और चावल"),
    subtitle: d("Our most loved dishes", "सर्वांचे आवडते पदार्थ", "सबसे पसंदीदा व्यंजन"),
    image: "/images/kadhai-paneer.webp",
    dishes: [
      { name: d("Atithi Special Veg Biryani", "अतिथी स्पेशल व्हेज बिर्याणी", "अतिथि स्पेशल वेज बिरयानी"), desc: d("Fragrant basmati layered with vegetables and saffron, dum cooked", "भाज्या आणि केशरासह थरांची सुगंधी दम बासमती", "सब्ज़ियों और केसर के साथ परतदार खुशबूदार दम बासमती"), price: 280, tags: ["Chef's Special", "Bestseller"] },
      { name: d("Paneer Tikka Biryani", "पनीर टिक्का बिर्याणी", "पनीर टिक्का बिरयानी"), desc: d("Tandoori paneer tikka layered in aromatic rice", "सुगंधी भातात थर दिलेला तंदूरी पनीर टिक्का", "खुशबूदार चावल में परतदार तंदूरी पनीर टिक्का"), price: 300 },
      { name: d("Hyderabadi Veg Dum Biryani", "हैदराबादी व्हेज दम बिर्याणी", "हैदराबादी वेज दम बिरयानी"), desc: d("Spicy Hyderabadi style dum biryani with raita", "रायत्यासह तिखट हैदराबादी दम बिर्याणी", "रायते के साथ तीखी हैदराबादी दम बिरयानी"), price: 290, tags: ["Spicy"] },
      { name: d("Jeera Rice", "जीरा राईस", "जीरा राइस"), desc: d("Basmati tempered with cumin and ghee", "जिरे आणि तुपाची फोडणी दिलेला बासमती", "जीरे और घी वाला बासमती"), price: 170 },
      { name: d("Veg Pulao", "व्हेज पुलाव", "वेज पुलाव"), desc: d("Mildly spiced rice with garden vegetables", "ताज्या भाज्यांचा सौम्य मसालेदार भात", "ताज़ी सब्ज़ियों वाला हल्का मसालेदार चावल"), price: 200 },
    ],
  },
  {
    id: "breads",
    title: d("Breads & Parathas", "रोटी व पराठे", "रोटी और पराठे"),
    subtitle: d("Fresh from the tandoor", "तंदूरमधून ताजे", "तंदूर से ताज़ा"),
    image: "/images/stuffed-paratha.webp",
    dishes: [
      { name: d("Butter Naan", "बटर नान", "बटर नान"), desc: d("Soft leavened bread brushed with butter", "लोणी लावलेला मऊ नान", "मक्खन लगा नरम नान"), price: 60 },
      { name: d("Garlic Naan", "गार्लिक नान", "गार्लिक नान"), desc: d("Naan topped with garlic and coriander", "लसूण आणि कोथिंबीर असलेला नान", "लहसुन और धनिये वाला नान"), price: 80, tags: ["Bestseller"] },
      { name: d("Tandoori Roti", "तंदूरी रोटी", "तंदूरी रोटी"), desc: d("Whole wheat bread from the clay oven", "तंदूरमधील गव्हाची रोटी", "तंदूर की गेहूँ की रोटी"), price: 30 },
      { name: d("Aloo Paratha", "आलू पराठा", "आलू पराठा"), desc: d("Stuffed with spiced potato, served with curd", "दह्यासह मसालेदार बटाट्याचा पराठा", "दही के साथ मसालेदार आलू भरा पराठा"), price: 120 },
      { name: d("Laccha Paratha", "लच्छा पराठा", "लच्छा पराठा"), desc: d("Flaky layered whole-wheat paratha", "थरांचा खुसखुशीत गव्हाचा पराठा", "परतदार खस्ता गेहूँ का पराठा"), price: 70 },
    ],
  },
  {
    id: "thali",
    title: d("Thalis & Unlimited", "थाळी व अनलिमिटेड", "थाली और अनलिमिटेड"),
    subtitle: d("All you can eat", "हवे तितके खा", "जितना चाहें खाएँ"),
    image: "/images/tandoori-roti-curry.webp",
    dishes: [
      { name: d("Atithi Royal Thali", "अतिथी रॉयल थाळी", "अतिथि रॉयल थाली"), desc: d("Two sabzis, dal, rice, breads, salad, papad and a sweet", "दोन भाज्या, डाळ, भात, रोटी, सॅलड, पापड आणि गोड", "दो सब्ज़ियाँ, दाल, चावल, रोटी, सलाद, पापड़ और मिठाई"), price: 350, tags: ["Chef's Special"] },
      { name: d("Maharashtrian Thali", "महाराष्ट्रीयन थाळी", "महाराष्ट्रीयन थाली"), desc: d("Local favourites: bhakri, pitla, thecha and more", "भाकरी, पिठलं, ठेचा आणि बरंच काही", "भाकरी, पिठला, ठेचा और बहुत कुछ"), price: 300 },
      { name: d("Unlimited Lunch Buffet", "अनलिमिटेड लंच बुफे", "अनलिमिटेड लंच बुफे"), desc: d("Ask our team for today's spread and timings", "आजचा मेन्यू आणि वेळ आमच्या टीमला विचारा", "आज का मेन्यू और समय हमारी टीम से पूछें"), price: 450 },
    ],
  },
  {
    id: "chaat",
    title: d("Chaat & Snacks", "चाट व स्नॅक्स", "चाट और स्नैक्स"),
    subtitle: d("Street-style favourites", "स्ट्रीट-स्टाइल आवडते", "स्ट्रीट-स्टाइल पसंदीदा"),
    image: "/images/sev-puri.webp",
    dishes: [
      { name: d("Sev Puri", "शेव पुरी", "सेव पूरी"), desc: d("Crisp puris with potato, chutneys and sev", "बटाटा, चटण्या आणि शेव असलेल्या कुरकुरीत पुऱ्या", "आलू, चटनी और सेव वाली कुरकुरी पूरियाँ"), price: 120 },
      { name: d("Masala Papad", "मसाला पापड", "मसाला पापड़"), desc: d("Roasted papad topped with onion, tomato and spices", "कांदा, टोमॅटो आणि मसाल्यासह भाजलेला पापड", "प्याज़, टमाटर और मसालों वाला भुना पापड़"), price: 80 },
      { name: d("Pav Bhaji", "पाव भाजी", "पाव भाजी"), desc: d("Buttery bhaji with toasted pav", "भाजलेल्या पावासह लोणीदार भाजी", "सिंके पाव के साथ मक्खनदार भाजी"), price: 160, tags: ["Bestseller"] },
    ],
  },
  {
    id: "beverages",
    title: d("Beverages & Desserts", "पेये व गोड पदार्थ", "पेय और मिठाइयाँ"),
    subtitle: d("Coolers and sweet endings", "थंड पेये आणि गोड शेवट", "ठंडे पेय और मीठा अंत"),
    image: "/images/mocktails.webp",
    dishes: [
      { name: d("Masala Chaas", "मसाला ताक", "मसाला छाछ"), desc: d("Spiced buttermilk with roasted cumin and mint", "भाजलेले जिरे आणि पुदिन्याचे मसाला ताक", "भुने जीरे और पुदीने वाली मसाला छाछ"), price: 70 },
      { name: d("Fresh Lime Soda", "फ्रेश लाइम सोडा", "फ्रेश लाइम सोडा"), desc: d("Sweet, salted or mixed", "गोड, खारट किंवा मिक्स", "मीठा, नमकीन या मिक्स"), price: 80 },
      { name: d("Blue Lagoon Mocktail", "ब्लू लगून मॉकटेल", "ब्लू लैगून मॉकटेल"), desc: d("Citrus and blue curaçao syrup with soda", "सोड्यासह लिंबूवर्गीय आणि ब्लू कुरासाओ सिरप", "सोडा के साथ सिट्रस और ब्लू कुराकाओ सिरप"), price: 150 },
      { name: d("Gulab Jamun", "गुलाब जामुन", "गुलाब जामुन"), desc: d("Warm milk dumplings in rose syrup", "गुलाबाच्या पाकातील गरम गुलाबजाम", "गुलाब की चाशनी में गरम गुलाब जामुन"), price: 90 },
      { name: d("Sizzling Brownie", "सिझलिंग ब्राउनी", "सिज़लिंग ब्राउनी"), desc: d("Brownie with ice cream on a hot plate", "गरम प्लेटवर आईस्क्रीमसह ब्राउनी", "गरम प्लेट पर आइसक्रीम के साथ ब्राउनी"), price: 190, tags: ["Bestseller"] },
    ],
  },
];
