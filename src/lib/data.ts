
import type { AllContent, Challenge, Event, SmartTip } from "./types";
import { Timestamp } from "firebase/firestore";

export const content: AllContent = {
  en: {
    appName: "Haritha Kerala",
    tagline: "Cultivating a greener tomorrow, together.",
    nav: {
      profile: "My Profile",
      challenges: "Challenges",
      learning: "Learning",
      marketplace: "Marketplace",
      forum: "Forum",
      dashboard: "Dashboard",
    },
    sections: {
      insights: "Farming Insights",
      insightsDescription:
        "Personalized, sustainable farming tips for your specific needs.",
      challenges: "Latest Farming Challenges",
      events: "Upcoming Community Events",
    },
    form: {
      location: "Your Location",
      locationPlaceholder: "e.g., Alappuzha, Kerala",
      season: "Current Season",
      seasonPlaceholder: "e.g., Monsoon",
      needs: "Specific Needs",
      needsPlaceholder: "e.g., How to manage pests on coconut trees?",
      button: "Get Tips",
      loading: "Generating...",
    },
    footer: {
      contact: "Contact Us",
      quickLinks: "View Details",
    },
    dashboard: {
        tagline: "Your personal hub for sustainable farming excellence.",
        score: {
            title: "Sustainability Score",
            rankIntro: "Your current rank is",
            rankOutro: "in Kerala.",
        },
        leaderboard: {
            title: "Community Leaderboard",
        },
        farm: {
            title: "Virtual Farm Preview",
            description: "Visualize and plan your sustainable practices. Hover over a plot for details.",
        },
        analytics: {
            title: "Analytics",
            subtitle: "Community Adoption of Sustainable Practices"
        },
        notifications: {
            title: "Notifications",
        },
        offline: {
            title: "Offline & SMS",
            description: "Stay connected, even without internet.",
            offlineMode: {
                title: "Offline Mode",
                p1: "Access learning materials and track challenge progress without a connection. Your data will sync automatically when you're back online.",
            },
            sms: {
                title: "SMS Reminders",
                p1: "Receive critical updates, market prices, and pest alerts directly to your phone via SMS, ensuring you never miss important information.",
            },
        },
    },
  },
  hi: {
    appName: "हरित केरल",
    tagline: "मिलकर एक हरित कल का निर्माण करें।",
    nav: {
      profile: "मेरी प्रोफाइल",
      challenges: "चुनौतियाँ",
      learning: "सीखना",
      marketplace: "बाज़ार",
      forum: "मंच",
      dashboard: "डैशबोर्ड",
    },
    sections: {
      insights: "खेती की जानकारी",
      insightsDescription: "आपकी विशिष्ट आवश्यकताओं के लिए व्यक्तिगत, स्थायी खेती के सुझाव।",
      challenges: "नवीनतम खेती की चुनौतियाँ",
      events: "आगामी सामुदायिक कार्यक्रम",
    },
    form: {
      location: "आपका स्थान",
      locationPlaceholder: "उदा., अलाप्पुझा, केरल",
      season: "वर्तमान मौसम",
      seasonPlaceholder: "उदा., मानसून",
      needs: "विशिष्ट आवश्यकताएं",
      needsPlaceholder: "उदा., नारियल के पेड़ों पर कीटों का प्रबंधन कैसे करें?",
      button: "सुझाव प्राप्त करें",
      loading: "उत्पन्न हो रहा है...",
    },
    footer: {
      contact: "हमसे संपर्क करें",
      quickLinks: "विवरण देखें",
    },
    dashboard: {
        tagline: "टिकाऊ खेती में उत्कृष्टता के लिए आपका व्यक्तिगत केंद्र।",
        score: {
            title: "सस्टेनेबिलिटी स्कोर",
            rankIntro: "केरल में आपकी वर्तमान रैंक",
            rankOutro: "है।",
        },
        leaderboard: {
            title: "सामुदायिक लीडरबोर्ड",
        },
        farm: {
            title: " वर्चुअल फार्म पूर्वावलोकन",
            description: "अपनी टिकाऊ प्रथाओं की कल्पना करें और योजना बनाएं। विवरण के लिए एक भूखंड पर होवर करें।",
        },
        analytics: {
            title: "एनालिटिक्स",
            subtitle: "टिकाऊ प्रथाओं को सामुदायिक रूप से अपनाना"
        },
        notifications: {
            title: "सूचनाएं",
        },
        offline: {
            title: "ऑफ़लाइन और एसएमएस",
            description: "बिना इंटरनेट के भी जुड़े रहें।",
            offlineMode: {
                title: "ऑफ़लाइन मोड",
                p1: "बिना कनेक्शन के शिक्षण सामग्री तक पहुँचें और चुनौती की प्रगति को ट्रैक करें। जब आप वापस ऑनलाइन होंगे तो आपका डेटा स्वचालित रूप से सिंक हो जाएगा।",
            },
            sms: {
                title: "एसएमएस अनुस्मारक",
                p1: "महत्वपूर्ण अपडेट, बाजार मूल्य और कीट अलर्ट सीधे اپنے فون پر بذریعہ SMS وصول کریں, اس بات کو یقینی بناتے ہوئے کہ آپ کبھی بھی اہم معلومات سے محروم نہ ہوں۔",
            },
        },
    },
  },
  ml: {
    appName: "ഹരിത കേരളം",
    tagline: "ഒരുമിച്ച്, ഹരിതമായ നാളേക്ക്.",
    nav: {
      profile: "എൻ്റെ പ്രൊഫൈൽ",
      challenges: "വെല്ലുവിളികൾ",
      learning: "പഠനം",
      marketplace: "വിപണി",
      forum: "ഫോറം",
      dashboard: "ഡാഷ്ബോർഡ്",
    },
    sections: {
      insights: "കാർഷിക ഉൾക്കാഴ്ചകൾ",
      insightsDescription:
        "നിങ്ങളുടെ പ്രത്യേക ആവശ്യങ്ങൾക്കായി വ്യക്തിഗതവും സുസ്ഥിരവുമായ കാർഷിക നുറുങ്ങുകൾ.",
      challenges: "പുതിയ കാർഷിക വെല്ലുവിളികൾ",
      events: "വരാനിരിക്കുന്ന കമ്മ്യൂണിറ്റി പരിപാടികൾ",
    },
    form: {
      location: "നിങ്ങളുടെ സ്ഥലം",
      locationPlaceholder: "ഉദാ: ആലപ്പുഴ, കേരളം",
      season: "നിലവിലെ കാലം",
      seasonPlaceholder: "ഉദാ: മൺസൂൺ",
      needs: "പ്രത്യേക ആവശ്യങ്ങൾ",
      needsPlaceholder: "ഉദാ: തെങ്ങിലെ കീടങ്ങളെ എങ്ങനെ നിയന്ത്രിക്കാം?",
      button: "നുറുങ്ങുകൾ നേടുക",
      loading: "തയ്യാറാക്കുന്നു...",
    },
    footer: {
      contact: "ഞങ്ങളെ സമീപിക്കുക",
      quickLinks: "വിശദാംശങ്ങൾ കാണുക",
    },
     dashboard: {
        tagline: "സുസ്ഥിര കാർഷിക മികവിനുള്ള നിങ്ങളുടെ വ്യക്തിഗത ഹബ്.",
        score: {
            title: "സുസ്ഥിരതാ സ്കോർ",
            rankIntro: "നിങ്ങളുടെ നിലവിലെ റാങ്ക്",
            rankOutro: "ആണ്, കേരളത്തിൽ.",
        },
        leaderboard: {
            title: "കമ്മ്യൂണിറ്റി ലീഡർബോർഡ്",
        },
        farm: {
            title: "വെർച്വൽ ഫാം പ്രിവ്യൂ",
            description: "നിങ്ങളുടെ സുസ്ഥിര രീതികൾ ദൃശ്യവൽക്കരിക്കുകയും ആസൂത്രണം ചെയ്യുകയും ചെയ്യുക. വിശദാംശങ്ങൾക്കായി ഒരു പ്ലോട്ടിൽ ഹോവർ ചെയ്യുക.",
        },
        analytics: {
            title: "അനലിറ്റിക്സ്",
            subtitle: "സുസ്ഥിര രീതികൾ സമൂഹത്തിൽ സ്വീകരിക്കുന്നത്"
        },
        notifications: {
            title: "അറിയിപ്പുകൾ",
        },
        offline: {
            title: "ഓഫ്‌ലൈൻ & എസ്എംഎസ്",
            description: "ഇൻ്റർനെറ്റ് ഇല്ലാതെയും ബന്ധം നിലനിർത്തുക.",
            offlineMode: {
                title: "ഓഫ്‌ലൈൻ മോഡ്",
                p1: "കണക്ഷൻ ഇല്ലാതെ പഠന സാമഗ്രികൾ ആക്‌സസ് ചെയ്യുകയും ചലഞ്ച് പുരോഗതി ട്രാക്ക് ചെയ്യുകയും ചെയ്യുക. നിങ്ങൾ ഓൺലൈനിൽ തിരികെ വരുമ്പോൾ നിങ്ങളുടെ ഡാറ്റ സ്വയമേവ സമന്വയിക്കും.",
            },
            sms: {
                title: "എസ്എംഎസ് ഓർമ്മപ്പെടുത്തലുകൾ",
                p1: "നിർണായക അപ്‌ഡേറ്റുകൾ, മാർക്കറ്റ് വിലകൾ, കീടങ്ങളെക്കുറിച്ചുള്ള മുന്നറിയിപ്പുകൾ എന്നിവ SMS വഴി നിങ്ങളുടെ ഫോണിലേക്ക് നേരിട്ട് സ്വീകരിക്കുക.",
            },
        },
    },
  },
  ta: {
    appName: "ஹரித கேரளா",
    tagline: "ஒன்றாக, பசுமையான நாளை பயிரிடுவோம்.",
    nav: {
      profile: "எனது சுயவிவரம்",
      challenges: "சவால்கள்",
      learning: "கற்றல்",
      marketplace: "சந்தை",
      forum: "மன்றம்",
      dashboard: "டாஷ்போர்டு",
    },
    sections: {
      insights: "விவசாய நுண்ணறிவு",
      insightsDescription:
        "உங்கள் குறிப்பிட்ட தேவைகளுக்கு ஏற்ப தனிப்பயனாக்கப்பட்ட, நிலையான விவசாயக் குறிப்புகள்.",
      challenges: "சமீபத்திய விவசாய சவால்கள்",
      events: "வரவிருக்கும் சமூக நிகழ்வுகள்",
    },
    form: {
      location: "உங்கள் இடம்",
      locationPlaceholder: "எ.கா., ஆலப்புழா, கேரளா",
      season: "தற்போதைய பருவம்",
      seasonPlaceholder: "எ.கா., பருவமழை",
      needs: "குறிப்பிட்ட தேவைகள்",
needsPlaceholder:
"எ.கா., தென்னை மரங்களில் பூச்சிகளை எவ்வாறு நிர்வகிப்பது?",
      button: "குறிப்புகளைப் பெறுங்கள்",
      loading: "உருவாகிறது...",
    },
    footer: {
      contact: "தொடர்பு கொள்ளவும்",
      quickLinks: "விவரங்களைக் காண்க",
    },
    dashboard: {
        tagline: "நிலையான விவசாய उत्कृष्टताவுக்கான உங்கள் தனிப்பட்ட மையம்.",
        score: {
            title: "நிலைத்தன்மை மதிப்பெண்",
            rankIntro: "கேரளாவில் உங்கள் தற்போதைய தரவரிசை",
            rankOutro: "ஆகும்.",
        },
        leaderboard: {
            title: "சமூக முன்னிலை papan.",
        },
        farm: {
            title: "மெய்நிகர் பண்ணை முன்னோட்டம்",
            description: "உங்கள் நிலையான நடைமுறைகளை காட்சிப்படுத்தி திட்டமிடுங்கள். விவரங்களுக்கு ஒரு ப்ளாட்டின் மீது வட்டமிடுங்கள்.",
        },
        analytics: {
            title: "பகுப்பாய்வு",
            subtitle: "சமூகத்தில் நிலையான நடைமுறைகளை ஏற்றுக்கொள்வது"
        },
        notifications: {
            title: "அறிவிப்புகள்",
        },
        offline: {
            title: "ஆஃப்லைன் & எஸ்எம்எஸ்",
            description: "இணையம் இல்லாமல் கூட இணைந்திருங்கள்.",
            offlineMode: {
                title: "ஆஃப்லைன் பயன்முறை",
                p1: "இணைப்பு இல்லாமல் கற்றல் பொருட்களை அணுகவும் மற்றும் சவால் முன்னேற்றத்தை கண்காணிக்கவும். நீங்கள் மீண்டும் ஆன்லைனில் வரும்போது உங்கள் தரவு தானாகவே ஒத்திசைக்கப்படும்.",
            },
            sms: {
                title: "எஸ்எம்எஸ் நினைவூட்டல்கள்",
                p1: "முக்கியமான புதுப்பிப்புகள், சந்தை விலைகள் மற்றும் பூச்சி எச்சரிக்கைகளை உங்கள் தொலைபேசிக்கு எஸ்எம்எஸ் மூலம் நேரடியாகப் பெறுங்கள்.",
            },
        },
    },
  },
  kn: {
    appName: "ಹರಿತ ಕೇರಳ",
    tagline: "ಒಟ್ಟಾಗಿ, ಹಸಿರಾದ ನಾಳೆಯನ್ನು ಬೆಳೆಸೋಣ.",
    nav: {
      profile: "ನನ್ನ ಪ್ರೊಫೈಲ್",
      challenges: "ಸವಾಲುಗಳು",
      learning: "ಕಲಿಕೆ",
      marketplace: "ಮಾರುಕಟ್ಟೆ",
      forum: "ವೇದಿಕೆ",
      dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    },
    sections: {
      insights: "ಕೃಷಿ ಒಳನೋಟಗಳು",
      insightsDescription:
        "ನಿಮ್ಮ ನಿರ್ದಿಷ್ಟ ಅಗತ್ಯಗಳಿಗಾಗಿ ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ, ಸಮರ್ಥನೀಯ ಕೃಷಿ ಸಲಹೆಗಳು.",
      challenges: "ಇತ್ತೀಚಿನ ಕೃಷಿ ಸವಾಲುಗಳು",
      events: "ಮುಂಬರುವ ಸಮುದDಾಯ ಕಾರ್ಯಕ್ರಮಗಳು",
    },
    form: {
      location: "ನಿಮ್ಮ ಸ್ಥಳ",
      locationPlaceholder: "ಉದಾ., ಆಲಪ್ಪುಳ, ಕೇರಳ",
      season: "ಪ್ರಸ್ತುತ ಋತು",
      seasonPlaceholder: "ಉದಾ., ಮಾನ್ಸೂನ್",
      needs: "ನಿರ್ದಿಷ್ಟ ಅಗತ್ಯಗಳು",
      needsPlaceholder: "ಉದಾ., ತೆಂಗಿನ ಮರಗಳಲ್ಲಿ ಕೀಟಗಳನ್ನು ನಿರ್ವಹಿಸುವುದು ಹೇಗೆ?",
      button: "ಸಲಹೆಗಳನ್ನು ಪಡೆಯಿರಿ",
      loading: "ರಚಿಸಲಾಗುತ್ತಿದೆ...",
    },
    footer: {
      contact: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
      quickLinks: "ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    },
    dashboard: {
        tagline: "ಸಮರ್ಥನೀಯ ಕೃಷಿ ಉತ್ಕೃಷ್ಟತೆಗಾಗಿ ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಕೇಂದ್ರ.",
        score: {
            title: "ಸಮರ್ಥನೀಯತೆಯ ಅಂಕ",
            rankIntro: "ಕೇರಳದಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಶ್ರೇಣಿ",
            rankOutro: "ಆಗಿದೆ.",
        },
        leaderboard: {
            title: "ಸಮುದಾಯದ ನಾಯಕರ ಪಟ್ಟಿ",
        },
        farm: {
            title: "ವರ್ಚುವಲ್ ಫಾರ್ಮ್ ಪೂರ್ವವೀಕ್ಷಣೆ",
            description: "ನಿಮ್ಮ ಸಮರ್ಥನೀಯ ಪದ್ಧತಿಗಳನ್ನು ದೃಶ್ಯೀಕರಿಸಿ ಮತ್ತು ಯೋಜಿಸಿ. ವಿವರಗಳಿಗಾಗಿ ಒಂದು ಪ್ಲಾಟ್ ಮೇಲೆ ಹೋವರ್ ಮಾಡಿ.",
        },
        analytics: {
            title: "ವಿಶ್ಲೇಷಣೆ",
            subtitle: "ಸಮುದಾಯದಲ್ಲಿ ಸಮರ್ಥನೀಯ ಪದ್ಧತಿಗಳ ಅಳವಡಿಕೆ"
        },
        notifications: {
            title: "ಅಧಿಸೂಚನೆಗಳು",
        },
        offline: {
            title: "ಆಫ್‌ಲೈನ್ ಮತ್ತು ಎಸ್‌ಎಂಎಸ್",
            description: "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆಯೂ ಸಂಪರ್ಕದಲ್ಲಿರಿ.",
            offlineMode: {
                title: "ಆಫ್‌ಲೈನ್ ಮೋಡ್",
                p1: "ಸಂಪರ್ಕವಿಲ್ಲದೆ ಕಲಿಕಾ ಸಾಮಗ್ರಿಗಳನ್ನು ಪ್ರವೇಶಿಸಿ ಮತ್ತು ಸವಾಲಿನ ಪ್ರಗತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ. ನೀವು ಆನ್‌ಲೈನ್‌ಗೆ ಹಿಂತಿರುಗಿದಾಗ ನಿಮ್ಮ ಡೇಟಾ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಿಂಕ್ ಆಗುತ್ತದೆ.",
            },
            sms: {
                title: "ಎಸ್‌ಎಂಎಸ್ ಜ್ಞಾಪನೆಗಳು",
                p1: "ಪ್ರಮುಖ ನವೀಕರಣಗಳು, ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು ಮತ್ತು ಕೀಟಗಳ ಎಚ್ಚರಿಕೆಗಳನ್ನು ನೇರವಾಗಿ ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಎಸ್‌ಎಂಎಸ್ ಮೂಲಕ ಸ್ವೀಕರಿಸಿ.",
            },
        },
    },
  },
  tu: {
    appName: "ಹರಿತ ಕೇರಳ",
    tagline: "ಒಟ್ಟುಗುಡ್ಡು, ಪಚ್ಚೆದ ದಿನೊನ್ ಬುಲೆಪಾಗ.",
    nav: {
      profile: "ಎನ್ನ ಪ್ರೊಫೈಲ್",
      challenges: "ಸವಾಲುಲು",
      learning: "ಕಲ್ಪುನೆ",
      marketplace: "ಮಾರುಕಟ್ಟೆ",
      forum: "ವೇದಿಕೆ",
      dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    },
    sections: {
      insights: "ಕೃಷಿ ಮಾಹಿತಿ",
      insightsDescription:
        "ನಿಕ್ಲೆನ ನಿರ್ದಿಷ್ಟ ಅಗತ್ಯೊಲೆಗ್ ವೈಯಕ್ತಿಕವಾಯಿನ, ಸಮರ್ಥನೀಯ ಕೃಷಿ ಸಲಹೆಲೆನ್ ಪಡೆಯಿರಿ.",
      challenges: "ಇತ್ತೀಚೆದ ಕೃಷಿ ಸವಾಲುಲು",
      events: "ಬರ್ಪುನ ಸಮುದಾಯ ಕಾರ್ಯಕ್ರಮೊಲು",
    },
    form: {
      location: "ನಿಕ್ಲೆನ ಜಾಗ",
      locationPlaceholder: "ಉದಾ., ಆಲಪ್ಪುಳ, ಕೇರಳ",
      season: "ಇತ್ತೆದ ಕಾಲ",
      seasonPlaceholder: "ಉದಾ., ಮಾನ್ಸೂನ್",
      needs: "ನಿರ್ದಿಷ್ಟ ಅಗತ್ಯೊಲು",
      needsPlaceholder: "ಉದಾ., ತಾರೆದ ಮರೊಟು ಕೀಟೊಲೆನ್ ನಿರ್ವಹಣೆ ಮಲ್ಪುನು ಎಂಚ?",
      button: "ಸಲಹೆಲೆನ್ ಪಡೆಯಿರಿ",
      loading: "ರಚನೆ ಆವೊಂದುಂಡು...",
    },
    footer: {
      contact: "ಎಂಕಲೆನ್ ಸಂಪರ್ಕಿಸಿ",
      quickLinks: "ವಿವರೊಲೆನ್ ತೂಲೆ",
    },
    dashboard: {
        tagline: "ಸುಸ್ಥಿರ ಕೃಷಿ ಶ್ರೇಷ್ಠತೆಗ್ ನಿಕ್ಲೆನ ವೈಯಕ್ತಿಕ ಕೇಂದ್ರ.",
        score: {
            title: "ಸುಸ್ಥಿರತೆದ ಅಂಕ",
            rankIntro: "ಕೇರಳೊಡು ನಿಕ್ಲೆನ ಇತ್ತೆದ റാങ്ക്",
            rankOutro: "ಆತ್ಂಡ್.",
        },
        leaderboard: {
            title: "ಸಮುದಾಯದ ಲೀಡರ್‌ಬೋರ್ಡ್",
        },
        farm: {
            title: "ವರ್ಚುವಲ್ ಫಾರ್ಮ್ ಪೂರ್ವವೀಕ್ಷಣೆ",
            description: "ನಿಕ್ಲೆನ ಸುಸ್ಥಿರ ಅಭ್ಯಾಸೊಲೆನ್ ದೃಶ್ಯೀಕರಿಸಲೆ ಬೊಕ್ಕ ಯೋಜನೆ ಮಲ್ಪುಲೆ. ವಿವರೊಲೆಗ್ ಒಂಜಿ ಪ್ಲಾಟ್‌ದ ಮಿತ್ತ್ ಹೋವರ್ ಮಲ್ಪುಲೆ.",
        },
        analytics: {
            title: "ವಿಶ್ಲೇಷಣೆ",
            subtitle: "ಸಮುದಾಯೊಡು ಸುಸ್ಥಿರ ಅಭ್ಯಾಸೊಲೆನ ಅಳವಡಿಕೆ"
        },
        notifications: {
            title: "ಅறிಕೆಲು",
        },
        offline: {
            title: "ಆಫ್‌ಲೈನ್ ಬೊಕ್ಕ ಎಸ್‌ಎಂಎಸ್",
            description: "ಇಂಟರ್ನೆಟ್ ಇಜ್ಜಿಡಂದೆಲಾ ಸಂಪರ್ಕೊಡು ಇಪ್ಪುಲೆ.",
            offlineMode: {
                title: "ಆಫ್‌ಲೈನ್ ಮೋಡ್",
                p1: "ಸಂಪರ್ಕ ಇಜ್ಜಿಡಂದೆ ಕಲ್ಪುನ ಸಾಮಗ್ರಿಲೆನ್ ಪ್ರವೇಶ ಮಲ್ಪುಲೆ ಬೊಕ್ಕ ಸವಾಲುದ ಪ್ರಗತಿನ್ ಟ್ರ್ಯಾಕ್ ಮಲ್ಪುಲೆ. ಈರ್ ಆನ್‌ಲೈನ್‌ಗ್ ಪಿರ ಬನ್ನಗ ನಿಕ್ಲೆನ ಡೇಟಾ ಸ್ವಯಂಚಾಲಿತವಾದ್ ಸಿಂಕ್ ಆಪುಂಡು.",
            },
            sms: {
                title: "ಎಸ್‌ಎಂಎಸ್ ಜ್ಞಾಪಕೊಲು",
                p1: "ಮುಖ್ಯವಾಯಿನ ಅപ്ഡೇಟ್‍ಲು, ಮಾರುಕಟ್ಟೆದ ಬೆಲೆಲು ಬೊಕ್ಕ ಕೀಟೊಲೆನ ಎಚ್ಚರಿಕೆಲೆನ್ ನೇರವಾದ್ ನಿಕ್ಲೆನ ಫೋನ್‌ಗ್ ಎಸ್‌ಎಂಎಸ್ ಮುಖಾಂತರ ಪಡೆಯಿರಿ.",
            },
        },
    },
  },
};

// This is now MOCK data for the home page preview. The real data is in Firestore.
export const challenges: {id: number, title: any, description: any, image: string}[] = [
  {
    id: 1,
    title: {
      en: "Pest Infestation in Paddy Fields",
      ml: "നെൽവയലുകളിലെ കീടബാധ",
      ta: "நெல் வயல்களில் பூச்சித் தாக்குதல்",
      kn: "ಭತ್ತದ ಗದ್ದೆಗಳಲ್ಲಿ ಕೀಟಗಳ ಬಾಧೆ",
      tu: "ಕಂಡೊಡು ಕೀಟೊಲೆನ ತೊಂದರೆ",
      hi: "धान के खेतों में कीट संक्रमण",
    },
    description: {
      en: "Managing brown planthoppers and other pests without excessive use of chemical pesticides.",
      ml: "രാസകീടനാശിനികളുടെ അമിത ഉപയോഗമില്ലാതെ തവിട്ടുചാഴികളെയും മറ്റ് കീടങ്ങളെയും നിയന്ത്രിക്കുന്നു.",
      ta: "இரசாயன பூச்சிக்கொல்லிகளின் அதிகப்படியான பயன்பாடு இல்லாமல் பழுப்பு தாவர தத்திகள் மற்றும் பிற பூச்சிகளை நிர்வகித்தல்.",
      kn: "ಕಂದು ಸಸ್ಯ ಜಿಗಿ ಹುಳುಗಳು ಮತ್ತು ಇತರ ಕೀಟಗಳನ್ನು ರಾಸಾಯನಿಕ ಕೀಟನಾಶಕಗಳ ಅತಿಯಾದ ಬಳಕೆಯಿಲ್ಲದೆ ನಿರ್ವಹಿಸುವುದು.",
      tu: "ರಾಸಾಯನಿಕ ಕೀಟನಾಶಕೊಲೆನ ಜಾಸ್ತಿ ಬಳಕೆ ಇಜ್ಜಿಡಂದೆ ಕಂದು ಸಸ್ಯ ಜಿಗಿ ಹುಳು ಬೊಕ್ಕ ಬೇತೆ ಕೀಟೊಲೆನ್ ನಿರ್ವಹಣೆ ಮಲ್ಪುನು.",
      hi: "रासायनिक कीटनाशकों के अत्यधिक उपयोग के बिना भूरे প্ল্যান্থপার और अन्य कीटों का प्रबंधन।",
    },
    image: "challenge-1",
  },
  {
    id: 2,
    title: {
      en: "Water Scarcity and Drought Conditions",
      ml: "ജലക്ഷാമവും വരൾച്ചയും",
      ta: "தண்ணீர் பற்றாக்குறை மற்றும் வறட்சி நிலைமைகள்",
      kn: "ನೀರಿನ ಕೊರತೆ ಮತ್ತು ಬರ ಪರಿಸ್ಥಿತಿಗಳು",
      tu: "ನೀರುದ ಕೊರತೆ ಬೊಕ್ಕ ಬರಗಾಲದ ಪರಿಸ್ಥಿತಿಲು",
      hi: "पानी की कमी और सूखे की स्थिति",
    },
    description: {
      en: "Implementing water conservation techniques like drip irrigation and rainwater harvesting for various crops.",
      ml: "വിവിധ വിളകൾക്ക് തുള്ളിനന, മഴവെള്ള സംഭരണം തുടങ്ങിയ ജലസംരക്ഷണ മാർഗ്ഗങ്ങൾ നടപ്പിലാക്കുന്നു.",
      ta: "பல்வேறு பயிர்களுக்கு சொட்டு நீர் பாசனம் மற்றும் மழைநீர் சேகரிப்பு போன்ற நீர் பாதுகாப்பு நுட்பங்களை செயல்படுத்துதல்.",
      kn: "ವಿವಿಧ ಬೆಳೆಗಳಿಗೆ ಹನಿ ನೀರಾವರಿ ಮತ್ತು ಮಳೆನೀರು ಕೊಯ್ಲಿನಂತಹ ಜಲ ಸಂರಕ್ಷಣಾ ತಂತ್ರಗಳನ್ನು ಜಾರಿಗೊಳಿಸುವುದು.",
      tu: "ಬೇತೆ ಬೇತೆ ಬುಲೆಕ್ ಹನಿ ನೀರಾವರಿ ಬೊಕ್ಕ ಬರ್ಸದ ನೀರುನು ಒಟ್ಟು ಮಲ್ಪುನಂಚಿನ ಜಲ ಸಂರಕ್ಷಣಾ ತಂತ್ರೊಲೆನ್ ಜಾರಿ ಮಲ್ಪುನು.",
      hi: "विभिन्न फसलों के लिए ड्रिप सिंचाई और वर्षा जल संचयन जैसी जल संरक्षण तकनीकों को लागू करना।",
    },
    image: "challenge-2",
  },
];

export const events: Event[] = [
  {
    id: 1,
    title: {
      en: "Workshop on Organic Fertilizers",
      ml: "ജൈവവളങ്ങളെക്കുറിച്ചുള്ള ശിൽപശാല",
      ta: "இயற்கை உரங்கள் குறித்த பயிலரங்கம்",
      kn: "ಸಾವಯವ ಗೊಬ್ಬರಗಳ ಮೇಲೆ ಕಾರ್ಯಾಗಾರ",
      tu: "ಸಾವಯವ ಗೊಬ್ಬರೊಲೆನ ಬಗ್ಗೆ ಕಾರ್ಯಾಗಾರ",
      hi: "जैविक उर्वरकों पर कार्यशाला",
    },
    date: {
      en: "August 20, 2024",
      ml: "ഓഗസ്റ്റ് 20, 2024",
      ta: "ஆகஸ்ட் 20, 2024",
      kn: "ಆಗಸ್ಟ್ 20, 2024",
      tu: "ಆಗಸ್ಟ್ 20, 2024",
      hi: "अगस्त 20, 2024",
    },
    location: {
      en: "Thrissur Community Hall",
      ml: "തൃശൂർ കമ്മ്യൂണിറ്റി ഹാൾ",
      ta: "திருச்சூர் சமூக கூடம்",
      kn: "ತೃശ്ശೂರು ಸಮುದಾಯ ಭವನ",
      tu: "ತೃശ്ശೂರು ಸಮುದಾಯ ભವನ",
      hi: "त्रिशूर सामुदायिक हॉल",
    },
    image: "event-1",
  },
  {
    id: 2,
    title: {
      en: "Local Farmers Market Meetup",
      ml: "പ്രാദേശിക കർഷക വിപണി മീറ്റപ്പ്",
      ta: "உள்ளூர் உழவர் சந்தை சந்திப்பு",
      kn: "ಸ್ಥಳೀಯ ರೈತರ ಮಾರುಕಟ್ಟೆ ಸಭೆ",
      tu: "ಸ್ಥಳೀಯ ರೈತೆರೆನ ಮಾರುಕಟ್ಟೆದ ಸಭೆ",
      hi: "स्थानीय किसान बाजार मीटअप",
    },
    date: {
      en: "September 5, 2024",
      ml: "സെപ്റ്റംബർ 5, 2024",
      ta: "செப்டம்பர் 5, 2024",
      kn: "ಸೆಪ್ಟೆಂಬರ್ 5, 2024",
      tu: "ಸೆಪ್ಟೆಂಬರ್ 5, 2024",
      hi: "सितंबर 5, 2024",
    },
    location: {
      en: "Kozhikode City Center",
      ml: "കോഴിക്കോട് സിറ്റി സെന്റർ",
      ta: "கோழிக்கோடு நகர மையம்",
      kn: "ಕೋಝಿಕ್ಕೋಡ್ ಸಿಟಿ ಸೆಂಟರ್",
      tu: "ಕೋಝಿಕ್ಕೋಡ್ ಸಿಟಿ ಸೆಂಟರ್",
      hi: "कोझिकोड सिटी सेंटर",
    },
    image: "event-2",
  },
];

// Sample data for the new Farming Insights component
export const smartTips: SmartTip[] = [
  {
    id: 1,
    icon: "Droplets",
    title: {
      en: "Check Soil Moisture",
      ml: "മണ്ണിന്റെ ഈർപ്പം പരിശോധിക്കുക",
      ta: "மண்ணின் ஈரப்பதத்தைச் சரிபார்க்கவும்",
      kn: "ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಪರೀಕ್ಷಿಸಿ",
      tu: "ಮಣ್ಣ್‌ದ ತೇವಾಂಶನ್ ಪರೀಕ್ಷೆ ಮಲ್ಪುಲೆ",
      hi: "मिट्टी की नमी जांचें"
    },
    description: {
      en: "For paddy fields in Kuttanad, maintain 2-5 cm of standing water during the tillering stage for optimal growth.",
      ml: "കുട്ടനാട്ടിലെ നെൽവയലുകളിൽ, നല്ല വളർച്ചയ്ക്ക് 2-5 സെന്റിമീറ്റർ വെള്ളം നിലനിർത്തുക.",
      ta: "குட்டநாட்டில் நெல் வயல்களுக்கு, உகந்த வளர்ச்சிக்கு 2-5 செ.மீ நிற்கும் நீரை பராமரிக்கவும்.",
      kn: "ಕುಟ್ಟನಾಡಿನ ಭತ್ತದ ಗದ್ದೆಗಳಲ್ಲಿ, ಗರಿಷ್ಠ ಬೆಳವಣಿಗೆಗೆ 2-5 ಸೆಂ.ಮೀ ನಿಂತ ನೀರನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿ.",
      tu: "ಕುಟ್ಟನಾಡ್‌ದ ಕಂಡೊಡು, ಎಡ್ಡೆ ಬುಲೆಚಿಲ್‌ಗ್ 2-5 ಸೆಂ.ಮೀ ನೀರ್ ಉಂತುನಲೆಕ್ಕ ತೂಲೆ.",
      hi: "कुट्टनाड में धान के खेतों के लिए, अधिकतम विकास के लिए 2-5 सेमी पानी बनाए रखें।"
    },
    link: "/forums/crop-management/post-001"
  },
  {
    id: 2,
    icon: "ShieldAlert",
    title: {
      en: "Pest Alert: Brown Planthopper",
      ml: "കീടനാശിനി മുന്നറിയിപ്പ്: തവിട്ടുചാഴി",
      ta: "பூச்சி எச்சரிக்கை: பழுப்பு இலைத்தாள்",
      kn: "ಕೀಟ ಎಚ್ಚರಿಕೆ: ಕಂದು ಸಸ್ಯ ಜಿಗಿ",
      tu: "ಕೀಟ ಎಚ್ಚರಿಕೆ: ಕಂದು ಪ್ಲಾಂಥೋಪರ್",
      hi: "कीट चेतावनी: ब्राउन प्लांटहॉपर"
    },
    description: {
      en: "Scout for brown planthoppers in your paddy fields. Introduce natural predators like ladybugs as a first response.",
      ml: "നിങ്ങളുടെ നെൽവയലുകളിൽ തവിട്ടുചാഴികളെ കണ്ടെത്തുക. ആദ്യ പ്രതികരണമായി ലേഡിബഗ്ഗുകളെപ്പോലുള്ള പ്രകൃതിദത്ത ഇരപിടിയന്മാരെ ഉപയോഗിക്കുക.",
      ta: "உங்கள் நெல் வயல்களில் பழுப்பு இலைத்தாளைக் கவனியுங்கள். முதல்படியாக லேடிபக்ஸ் போன்ற இயற்கை எதிரிகளை அறிமுகப்படுத்துங்கள்.",
      kn: "ನಿಮ್ಮ ಭತ್ತದ ಗದ್ದೆಗಳಲ್ಲಿ ಕಂದು ಸಸ್ಯ ಜಿಗಿಗಳನ್ನು ಹುಡುಕಿ. ಮೊದಲ ಪ್ರತಿಕ್ರಿಯೆಯಾಗಿ ಲೇಡಿಬಗ್‌ಗಳಂತಹ ನೈಸರ್ಗಿಕ ಪರಭಕ್ಷಕಗಳನ್ನು ಪರಿಚಯಿಸಿ.",
      tu: "ನಿಕ್ಲೆನ ಕಂಡೊಡು ಕಂದು ಪ್ಲಾಂಥೋಪರ್‌ನ್ ನಾಡ್ಲೆ. ಸುರುಕು ಲೇಡಿಬಗ್‌ಲೆನಂಚಿನ ಪರಭಕ್ಷಕೊಲೆನ್ ಪರಿಚಯ ಮಲ್ಪುಲೆ.",
      hi: "अपने धान के खेतों में भूरे प्लांटहॉपर की तलाश करें। पहली प्रतिक्रिया के रूप में लेडीबग जैसे प्राकृतिक शिकारियों का प्रयोग करें।"
    },
    link: "/forums/pest-control/post-003"
  },
  {
    id: 3,
    icon: "Sprout",
    title: {
      en: "Organic Fertilizer for Coconuts",
      ml: "തെങ്ങുകൾക്ക് ജൈവവളം",
      ta: "தென்னைக்கு இயற்கை உரம்",
      kn: "ತೆಂಗಿನಕಾಯಿಗೆ ಸಾವಯವ ಗೊಬ್ಬರ",
      tu: "ತಾರೆಗ್ ಸಾವಯವ ಗೊಬ್ಬರ",
      hi: "नारियल के लिए जैविक उर्वरक"
    },
    description: {
      en: "Apply composted coir pith and fish manure to your coconut trees this season to improve yield and soil health.",
      ml: "ഈ സീസണിൽ നിങ്ങളുടെ തെങ്ങുകൾക്ക് കമ്പോസ്റ്റാക്കിയ ചകിരിച്ചോറും മത്സ്യവളവും നൽകുന്നത് വിളവും മണ്ണിന്റെ ആരോഗ്യവും മെച്ചപ്പെടുത്തും.",
      ta: "இந்த பருவத்தில் உங்கள் தென்னை மரங்களுக்கு உ компоஸ்டेड தென்னை நார் மற்றும் மீன் உரத்தைப் பயன்படுத்துவது விளைச்சலையும் மண் ஆரோக்கியத்தையும் மேம்படுத்தും.",
      kn: "ಈ ಋತುವಿನಲ್ಲಿ ನಿಮ್ಮ ತೆಂಗಿನ ಮರಗಳಿಗೆ ಕಾಂಪೋಸ್ಟ್ ಮಾಡಿದ ತೆಂಗಿನ ನಾರು ಮತ್ತು ಮೀನಿನ ಗೊಬ್ಬರವನ್ನು ಅನ್ವಯಿಸುವುದು ಇಳುವರಿ ಮತ್ತು ಮಣ್ಣಿನ ಆರೋಗ್ಯವನ್ನು ಸುಧಾರಿಸುತ್ತದೆ.",
      tu: "ಈ ಕಾಲೊಡು ನಿಕ್ಲೆನ ತಾರೆಗ್ ಕಾಂಪೋಸ್ಟ್ ಮಲ್ತಿನ ನಾರ್ ಬೊಕ್ಕ ಮೀನ್‌ದ ಗೊಬ್ಬರನ್ ಪಾಡುನೆರ್ದ್ ಬುಲೆ ಬೊಕ್ಕ ಮಣ್ಣ್‌ದ ಆರೋಗ್ಯ ಎಡ್ಡೆ ಆಪುಂಡು.",
      hi: "इस मौसम में अपने नारियल के पेड़ों पर कंपोस्टेड कॉयर पिथ और मछली की खाद लगाने से उपज और मिट्टी का स्वास्थ्य बेहतर होगा।"
    },
    link: "/forums/crop-management/post-002"
  }
];
