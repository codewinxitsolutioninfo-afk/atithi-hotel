import type { L } from "./menu";

export type PhotoTag = "Food" | "Ambience" | "Events" | "Outdoors";
export type Photo = { src: string; alt: L; tag: PhotoTag; tall?: boolean };

const p = (src: string, tag: PhotoTag, en: string, mr: string, hi: string, tall = false): Photo => ({ src: `/images/${src}.webp`, tag, tall, alt: { en, mr, hi } });

export const photos: Photo[] = [
  p("entrance-night", "Ambience", "Atithi restaurant entrance glowing at night, Latur", "रात्री उजळलेले अतिथी रेस्टॉरंटचे प्रवेशद्वार, लातूर", "रात में जगमगाता अतिथि रेस्टोरेंट का प्रवेश द्वार, लातूर"),
  p("paneer-chilli", "Food", "Paneer chilli in a copper kadhai", "तांब्याच्या कढईतील पनीर चिली", "तांबे की कड़ाही में पनीर चिली"),
  p("restaurant-interior", "Ambience", "Warm wooden restaurant interior", "उबदार लाकडी रेस्टॉरंट इंटीरियर", "गर्म लकड़ी वाला रेस्टोरेंट इंटीरियर", true),
  p("banquet-hall", "Events", "Banquet hall set for a celebration in Latur", "लातूरमधील सोहळ्यासाठी सजलेला बँक्वेट हॉल", "लातूर में समारोह के लिए सजा बैंक्वेट हॉल"),
  p("paneer-butter-masala", "Food", "Paneer butter masala with butter naan", "बटर नानसह पनीर बटर मसाला", "बटर नान के साथ पनीर बटर मसाला", true),
  p("lawn-dining", "Outdoors", "Dining table laid out on the lawns", "लॉनवर मांडलेले जेवणाचे टेबल", "लॉन पर सजी डाइनिंग टेबल"),
  p("mocktails", "Food", "Colourful mocktails", "रंगीबेरंगी मॉकटेल्स", "रंग-बिरंगे मॉकटेल", true),
  p("dining-hall", "Ambience", "Spacious dining hall with pendant lights", "दिव्यांसह प्रशस्त डायनिंग हॉल", "रोशनी वाला बड़ा डाइनिंग हॉल"),
  p("paneer-tikka", "Food", "Smoky paneer tikka", "धुरकट पनीर टिक्का", "धुएँदार पनीर टिक्का"),
  p("banquet-stage", "Events", "Decorated banquet stage", "सजवलेले बँक्वेट स्टेज", "सजा हुआ बैंक्वेट स्टेज"),
  p("dal-makhani", "Food", "Slow cooked dal makhani", "मंद आचेवर शिजवलेली दाल मखनी", "धीमी आँच पर पकी दाल मखनी"),
  p("festive-entrance", "Ambience", "Festive lights at the Atithi entrance", "अतिथीच्या प्रवेशद्वारावरील सणाची रोषणाई", "अतिथि के प्रवेश द्वार पर त्योहार की रोशनी"),
  p("stuffed-paratha", "Food", "Stack of stuffed parathas", "भरलेल्या पराठ्यांची चळत", "भरवाँ पराठों का ढेर"),
  p("lawns", "Outdoors", "Green open lawns for weddings", "लग्नासाठी हिरवीगार मोकळी लॉन्स", "शादी के लिए हरे-भरे खुले लॉन्स"),
  p("celebration-cake", "Events", "Birthday celebration cake", "वाढदिवसाचा केक", "जन्मदिन का केक", true),
  p("veg-seekh-kebab", "Food", "Veg seekh kebab skewers", "व्हेज सीख कबाब", "वेज सीख कबाब"),
  p("restaurant-ambience", "Ambience", "Cosy restaurant ambience", "आरामदायी रेस्टॉरंट वातावरण", "आरामदायक रेस्टोरेंट माहौल", true),
  p("sev-puri", "Food", "Sev puri chaat", "शेव पुरी चाट", "सेव पूरी चाट"),
  p("facade", "Ambience", "Atithi building facade", "अतिथी इमारतीचा दर्शनी भाग", "अतिथि इमारत का अग्रभाग"),
  p("masala-chaas", "Food", "Masala chaas", "मसाला ताक", "मसाला छाछ"),
  p("outdoor-walkway", "Outdoors", "Outdoor walkway at night", "रात्रीचा बाहेरील मार्ग", "रात में बाहरी रास्ता"),
  p("hot-sour-soup", "Food", "Hot and sour soup", "हॉट अँड सावर सूप", "हॉट एंड सावर सूप", true),
  p("kadhai-paneer", "Food", "Kadhai paneer", "कढाई पनीर", "कड़ाही पनीर", true),
  p("paneer-curry", "Food", "Rich paneer curry", "दाट पनीर करी", "गाढ़ी पनीर करी"),
  p("tandoori-roti-curry", "Food", "Tandoori roti with curry", "करीसह तंदूरी रोटी", "करी के साथ तंदूरी रोटी", true),
  p("night-signage", "Ambience", "Atithi signage at night", "रात्रीचा अतिथी फलक", "रात में अतिथि का साइनबोर्ड", true),
  p("aloo-paratha", "Food", "Aloo paratha with curd", "दह्यासह आलू पराठा", "दही के साथ आलू पराठा"),
];
