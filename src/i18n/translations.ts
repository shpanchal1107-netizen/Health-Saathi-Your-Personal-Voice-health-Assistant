import { HealthTopic, Language, MealTiming } from "../types";

export const LANGUAGE_LABELS: Record<Language, { native: string; english: string }> = {
  gu: { native: "ગુજરાતી", english: "Gujarati" },
  hi: { native: "हिन्दी", english: "Hindi" },
  en: { native: "English", english: "English" },
};

export interface UiStrings {
  brandName: string;
  emergencyCta: string;
  nav: {
    home: string;
    medicines: string;
    healthInfo: string;
    doctors: string;
    profile: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    prescriptionShortcut: string;
    emergencyShortcut: string;
  };
  voice: {
    heading: string;
    subheading: string;
    tapToSpeak: string;
    listening: string;
    processing: string;
    speaking: string;
    autoSpeak: string;
    stopAudio: string;
    listen: string;
    placeholder: string;
    send: string;
    clearChat: string;
    tryAsking: string;
    prompts: string[];
    addSuggestedMedicine: string;
    addedMedicine: string;
    safetyInline: string;
    micUnsupported: string;
    micPermissionError: string;
  };
  dashboard: {
    todaysMedicines: string;
    viewAll: string;
    takenCountLabel: string;
    nextDue: string;
    allCaughtUp: string;
    noMedicinesYet: string;
    quickTools: string;
    prescriptionCardTitle: string;
    prescriptionCardDesc: string;
    doctorCardTitle: string;
    doctorCardDesc: string;
    emergencyStripTitle: string;
    ambulance108: string;
    national112: string;
    helpline104: string;
    familyContact: string;
    callNow: string;
  };
  medicines: {
    title: string;
    subtitle: string;
    addTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    dosageLabel: string;
    dosagePlaceholder: string;
    timeLabel: string;
    mealLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    addButton: string;
    filterAll: string;
    filterPending: string;
    filterTaken: string;
    markTaken: string;
    takenDone: string;
    speakReminder: string;
    deleteLabel: string;
    emptyTitle: string;
    emptyDesc: string;
    enableAlerts: string;
    alertsEnabled: string;
    mealOptions: Record<MealTiming, string>;
  };
  prescription: {
    title: string;
    subtitle: string;
    uploadLabel: string;
    uploadHint: string;
    orPasteText: string;
    textPlaceholder: string;
    useSample: string;
    sampleText: string;
    analyzeButton: string;
    analyzing: string;
    clearButton: string;
    overviewHeading: string;
    listenAll: string;
    addToReminders: string;
    addedToReminders: string;
    whenToTake: string;
    precaution: string;
    backToHome: string;
  };
  healthInfo: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    categories: {
      all: string;
      everyday: string;
      chronic: string;
      prevention: string;
    };
    keyStepsTitle: string;
    seeDoctorTitle: string;
    listenGuide: string;
    askAssistant: string;
    noResults: string;
  };
  doctors: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allModes: string;
    clinicMode: string;
    videoMode: string;
    experienceSuffix: string;
    languagesLabel: string;
    feeLabel: string;
    bookSlot: string;
    upcomingTitle: string;
    noUpcoming: string;
    confirmedStatus: string;
    cancelBooking: string;
    hearDetails: string;
    modalTitle: string;
    dateLabel: string;
    timeLabel: string;
    modeLabel: string;
    reasonLabel: string;
    reasonPlaceholder: string;
    confirmBooking: string;
    close: string;
  };
  profile: {
    title: string;
    subtitle: string;
    personalHeading: string;
    nameLabel: string;
    ageLabel: string;
    locationLabel: string;
    bloodGroupLabel: string;
    conditionsLabel: string;
    allergiesLabel: string;
    emergencyHeading: string;
    contactNameLabel: string;
    relationLabel: string;
    phoneLabel: string;
    saveButton: string;
    savedMessage: string;
    readMedicalId: string;
    emergencyDirectoryTitle: string;
    emergencyDirectoryDesc: string;
  };
  emergencyModal: {
    title: string;
    subtitle: string;
    call108Desc: string;
    call112Desc: string;
    call104Desc: string;
    familyTitle: string;
    noFamilySaved: string;
    warningSignsTitle: string;
    warningSigns: string[];
    close: string;
  };
  safetyFooter: string;
}

export const UI_STRINGS: Record<Language, UiStrings> = {
  gu: {
    brandName: "HealthSaathi",
    emergencyCta: "કટોકટી 108",
    nav: {
      home: "હોમ",
      medicines: "દવાઓ",
      healthInfo: "આરોગ્ય માહિતી",
      doctors: "ડોક્ટરો",
      profile: "પ્રોફાઇલ",
    },
    hero: {
      kicker: "ગુજરાતી · हिन्दी · English વોઇસ આરોગ્ય સાથી",
      title: "તમારી ભાષામાં સરળ અને વિશ્વાસપાત્ર આરોગ્ય મદદ",
      subtitle:
        "બોલીને દવાના સમય જાણો, પ્રિસ્ક્રિપ્શન સમજો, સરળ આરોગ્ય માહિતી સાંભળો અને નજીકના ડોક્ટર સાથે એપોઇન્ટમેન્ટ બુક કરો.",
      prescriptionShortcut: "પ્રિસ્ક્રિપ્શન સમજો",
      emergencyShortcut: "કટોકટી મદદ",
    },
    voice: {
      heading: "વોઇસ હેલ્થ આસિસ્ટન્ટ",
      subheading: "માઇક બટન દબાવીને તમારો પ્રશ્ન બોલો અથવા નીચેના ઉદાહરણ પર ટૅપ કરો",
      tapToSpeak: "બોલવા માટે ટૅપ કરો",
      listening: "સાંભળી રહ્યા છીએ... બંધ કરવા ટૅપ કરો",
      processing: "સમજી રહ્યા છીએ...",
      speaking: "બોલી રહ્યા છીએ...",
      autoSpeak: "જવાબ મોટેથી સંભળાવો",
      stopAudio: "અવાજ બંધ કરો",
      listen: "સાંભળો",
      placeholder: "અહીં લખો અથવા માઇકથી બોલો...",
      send: "મોકલો",
      clearChat: "વાતચીત સાફ કરો",
      tryAsking: "પૂછી જુઓ",
      prompts: [
        "મારે મારી દવા ક્યારે લેવાની છે?",
        "મને તાવ અને થાક લાગે છે, મારે શું ધ્યાન રાખવું?",
        "મારી આગામી ડોક્ટરની મુલાકાત ક્યારે છે?",
        "સવારે 8 વાગે જમ્યા પછી બીપીની દવા યાદ કરાવો",
      ],
      addSuggestedMedicine: "આ દવાનું રિમાઇન્ડર ઉમેરો",
      addedMedicine: "દવાનું રિમાઇન્ડર ઉમેરાયું",
      safetyInline:
        "સૂચના: આ માહિતી માત્ર સામાન્ય સમજ માટે છે. સારવાર કે નિદાન માટે હંમેશા લાયકાત ધરાવતા ડોક્ટરની સલાહ લો.",
      micUnsupported: "તમારા બ્રાઉઝરમાં માઇક્રોફોન રેકોર્ડિંગ ઉપલબ્ધ નથી. કૃપા કરીને નીચે ટાઇપ કરો.",
      micPermissionError: "માઇક્રોફોનની મંજૂરી મળી નથી. કૃપા કરીને બ્રાઉઝર સેટિંગ્સ તપાસો અથવા ટાઇપ કરો.",
    },
    dashboard: {
      todaysMedicines: "આજની દવાઓ",
      viewAll: "બધી દવાઓ જુઓ",
      takenCountLabel: "લીધેલી દવાઓ",
      nextDue: "હવે પછીનો સમય",
      allCaughtUp: "આજની બધી દવાઓ લેવાઈ ગઈ છે",
      noMedicinesYet: "હજુ કોઈ દવાનું રિમાઇન્ડર ઉમેરેલું નથી",
      quickTools: "ઝડપી સેવાઓ",
      prescriptionCardTitle: "પ્રિસ્ક્રિપ્શન વાંચક",
      prescriptionCardDesc: "ડોક્ટરની ચિઠ્ઠીનો ફોટો અપલોડ કરો અને સરળ ભાષામાં સમજો.",
      doctorCardTitle: "ડોક્ટર એપોઇન્ટમેન્ટ",
      doctorCardDesc: "તમારી ભાષા બોલતા ડોક્ટર શોધો અને સમય બુક કરો.",
      emergencyStripTitle: "તાત્કાલિક મદદ નંબરો (ભારત)",
      ambulance108: "108 એમ્બ્યુલન્સ",
      national112: "112 કટોકટી",
      helpline104: "104 આરોગ્ય હેલ્પલાઇન",
      familyContact: "પરિવાર સંપર્ક",
      callNow: "કૉલ કરો",
    },
    medicines: {
      title: "દવાના રિમાઇન્ડર",
      subtitle: "તમારી રોજિંદી દવાઓ ઉમેરો, સમય સાંભળો અને લીધા પછી નિશાની કરો.",
      addTitle: "નવી દવા ઉમેરો",
      nameLabel: "દવાનું નામ",
      namePlaceholder: "દા.ત. Metformin 500mg",
      dosageLabel: "માત્રા",
      dosagePlaceholder: "દા.ત. 1 ગોળી",
      timeLabel: "સમય",
      mealLabel: "ભોજન સાથે સમય",
      notesLabel: "ખાસ નોંધ (વૈકલ્પિક)",
      notesPlaceholder: "દા.ત. પાણી સાથે લેવી",
      addButton: "રિમાઇન્ડર ઉમેરો",
      filterAll: "બધી",
      filterPending: "બાકી",
      filterTaken: "લીધેલી",
      markTaken: "લીધી છે",
      takenDone: "લેવાઈ ગઈ",
      speakReminder: "સાંભળો",
      deleteLabel: "દૂર કરો",
      emptyTitle: "કોઈ દવા નથી",
      emptyDesc: "ઉપરના ફોર્મથી તમારી પહેલી દવા ઉમેરો અથવા વોઇસથી કહો.",
      enableAlerts: "સમયસર એલર્ટ ચાલુ કરો",
      alertsEnabled: "એલર્ટ ચાલુ છે",
      mealOptions: {
        before_meal: "જમ્યા પહેલાં",
        after_meal: "જમ્યા પછી",
        with_meal: "જમવાની સાથે",
        anytime: "કોઈપણ સમયે",
      },
    },
    prescription: {
      title: "પ્રિસ્ક્રિપ્શન સહાય",
      subtitle:
        "ડોક્ટરની ચિઠ્ઠીનો ફોટો લો અથવા લખાણ મૂકો — HealthSaathi તમને સરળ ગુજરાતીમાં સમજાવશે.",
      uploadLabel: "પ્રિસ્ક્રિપ્શન ફોટો અપલોડ કરો",
      uploadHint: "JPG અથવા PNG ફોટો પસંદ કરો",
      orPasteText: "અથવા ચિઠ્ઠીનું લખાણ અહીં લખો",
      textPlaceholder: "દા.ત. Tab. Paracetamol 500mg BD PC for 3 days, Tab. Amlodipine 5mg OD morning",
      useSample: "નમૂના ચિઠ્ઠી વાપરો",
      sampleText:
        "Rx:\n1. Tab. Metformin 500mg - 1 tab BD PC (સવાર-સાંજ જમ્યા પછી)\n2. Tab. Amlodipine 5mg - 1 tab OD morning\n3. Cap. Vitamin D3 60,000 IU - Once a week after lunch",
      analyzeButton: "સરળ ભાષામાં સમજાવો",
      analyzing: "ચિઠ્ઠી વાંચી રહ્યા છીએ...",
      clearButton: "સાફ કરો",
      overviewHeading: "સરળ સારાંશ",
      listenAll: "પૂરી સમજૂતી સાંભળો",
      addToReminders: "રિમાઇન્ડરમાં ઉમેરો",
      addedToReminders: "ઉમેરાયું",
      whenToTake: "ક્યારે લેવી",
      precaution: "સાવચેતી",
      backToHome: "હોમ પર જાઓ",
    },
    healthInfo: {
      title: "સરળ આરોગ્ય માહિતી",
      subtitle: "રોજિંદા આરોગ્ય અને રોગ નિવારણની સરળ સમજ — વાંચો અથવા સાંભળો.",
      searchPlaceholder: "વિષય શોધો (તાવ, બીપી, ડાયાબિટીસ...)",
      categories: {
        all: "બધા વિષયો",
        everyday: "રોજિંદી સંભાળ",
        chronic: "લાંબા ગાળાની સંભાળ",
        prevention: "રોગ નિવારણ",
      },
      keyStepsTitle: "ધ્યાન રાખવાના સરળ પગલાં",
      seeDoctorTitle: "ડોક્ટરને ક્યારે મળવું",
      listenGuide: "માર્ગદર્શન સાંભળો",
      askAssistant: "વોઇસમાં પ્રશ્ન પૂછો",
      noResults: "તમારી શોધ મુજબ કોઈ વિષય મળ્યો નથી.",
    },
    doctors: {
      title: "ડોક્ટર અને એપોઇન્ટમેન્ટ",
      subtitle: "ગુજરાતી, હિન્દી કે અંગ્રેજી બોલતા ડોક્ટર પસંદ કરો અને મુલાકાત બુક કરો.",
      searchPlaceholder: "ડોક્ટરનું નામ, શહેર અથવા વિભાગ શોધો...",
      allModes: "બધા વિકલ્પો",
      clinicMode: "ક્લિનિક મુલાકાત",
      videoMode: "વીડિયો કન્સલ્ટેશન",
      experienceSuffix: "વર્ષ અનુભવ",
      languagesLabel: "ભાષાઓ",
      feeLabel: "ફી",
      bookSlot: "એપોઇન્ટમેન્ટ બુક કરો",
      upcomingTitle: "તમારી આગામી મુલાકાતો",
      noUpcoming: "હજુ કોઈ એપોઇન્ટમેન્ટ બુક નથી.",
      confirmedStatus: "પુષ્ટિ થયેલ",
      cancelBooking: "રદ કરો",
      hearDetails: "વિગતો સાંભળો",
      modalTitle: "એપોઇન્ટમેન્ટ બુક કરો",
      dateLabel: "તારીખ",
      timeLabel: "સમય પસંદ કરો",
      modeLabel: "મુલાકાતનો પ્રકાર",
      reasonLabel: "તકલીફ અથવા કારણ",
      reasonPlaceholder: "દા.ત. નિયમિત બીપી તપાસ, તાવ",
      confirmBooking: "એપોઇન્ટમેન્ટ પાક્કી કરો",
      close: "બંધ કરો",
    },
    profile: {
      title: "મારી પ્રોફાઇલ અને કટોકટી કાર્ડ",
      subtitle: "તમારી આરોગ્ય વિગતો અને પરિવારનો કટોકટી સંપર્ક સાચવો.",
      personalHeading: "વ્યક્તિગત અને આરોગ્ય વિગતો",
      nameLabel: "પૂરું નામ",
      ageLabel: "ઉંમર",
      locationLabel: "ગામ / શહેર",
      bloodGroupLabel: "બ્લડ ગ્રુપ",
      conditionsLabel: "ચાલતી બીમારી (દા.ત. ડાયાબિટીસ, બીપી)",
      allergiesLabel: "દવાની એલર્જી",
      emergencyHeading: "પરિવારનો કટોકટી સંપર્ક",
      contactNameLabel: "સંપર્ક વ્યક્તિનું નામ",
      relationLabel: "સંબંધ",
      phoneLabel: "મોબાઇલ નંબર",
      saveButton: "માહિતી સાચવો",
      savedMessage: "તમારી પ્રોફાઇલ સાચવવામાં આવી છે",
      readMedicalId: "મારી વિગતો મોટેથી વાંચો",
      emergencyDirectoryTitle: "કટોકટી હેલ્પલાઇન નંબરો",
      emergencyDirectoryDesc: "તાત્કાલિક મદદ માટે નીચેના નંબર પર ટૅપ કરીને કૉલ કરો.",
    },
    emergencyModal: {
      title: "તાત્કાલિક તબીબી મદદ",
      subtitle: "જીવલેણ કે ગંભીર સ્થિતિમાં વિલંબ કર્યા વગર તરત કૉલ કરો.",
      call108Desc: "મફત ઇમરજન્સી એમ્બ્યુલન્સ સેવા (24x7)",
      call112Desc: "રાષ્ટ્રીય ઇમરજન્સી હેલ્પલાઇન",
      call104Desc: "રાજ્ય આરોગ્ય સલાહ અને મદદ હેલ્પલાઇન",
      familyTitle: "તમારો સાચવેલ પરિવાર સંપર્ક",
      noFamilySaved: "પ્રોફાઇલ વિભાગમાં પરિવારનો નંબર ઉમેરો.",
      warningSignsTitle: "તાત્કાલિક 108 પર કૉલ ક્યારે કરવો",
      warningSigns: [
        "છાતીમાં દુખાવો, ભારેપણું અથવા શ્વાસ લેવામાં તકલીફ",
        "ચહેરો વાંકો વળવો, હાથ-પગમાં અચાનક નબળાઈ અથવા બોલવામાં તકલીફ",
        "બેહોશી, સતત ખેંચ અથવા ભારે રક્તસ્રાવ",
      ],
      close: "બંધ કરો",
    },
    safetyFooter:
      "મહત્વપૂર્ણ સૂચના: HealthSaathi માત્ર સામાન્ય આરોગ્ય માહિતી અને દવા યાદ રાખવા માટે છે. તે ડોક્ટરની સલાહ, નિદાન કે પ્રિસ્ક્રિપ્શનનો વિકલ્પ નથી. કોઈપણ બીમારીમાં લાયકાત ધરાવતા ડોક્ટરની સલાહ લો.",
  },
  hi: {
    brandName: "HealthSaathi",
    emergencyCta: "आपातकाल 108",
    nav: {
      home: "होम",
      medicines: "दवाइयाँ",
      healthInfo: "स्वास्थ्य जानकारी",
      doctors: "डॉक्टर",
      profile: "प्रोफ़ाइल",
    },
    hero: {
      kicker: "ગુજરાતી · हिन्दी · English वॉइस स्वास्थ्य साथी",
      title: "आपकी अपनी भाषा में सरल और भरोसेमंद स्वास्थ्य सहायता",
      subtitle:
        "बोलकर दवा का समय पूछें, प्रिस्क्रिप्शन को सरल शब्दों में समझें, स्वास्थ्य जानकारी सुनें और डॉक्टर से अपॉइंटमेंट बुक करें।",
      prescriptionShortcut: "प्रिस्क्रिप्शन समझें",
      emergencyShortcut: "आपातकालीन मदद",
    },
    voice: {
      heading: "वॉइस हेल्थ असिस्टेंट",
      subheading: "माइक बटन दबाकर अपना सवाल बोलें या नीचे दिए गए उदाहरण चुनें",
      tapToSpeak: "बोलने के लिए दबाएँ",
      listening: "सुन रहे हैं... रोकने के लिए दबाएँ",
      processing: "समझ रहे हैं...",
      speaking: "बोल रहे हैं...",
      autoSpeak: "जवाब बोलकर सुनाएँ",
      stopAudio: "आवाज़ रोकें",
      listen: "सुनें",
      placeholder: "यहाँ लिखें या माइक से बोलें...",
      send: "भेजें",
      clearChat: "बातचीत साफ़ करें",
      tryAsking: "यह पूछकर देखें",
      prompts: [
        "मुझे अपनी दवाई कब लेनी है?",
        "मुझे बुखार और कमज़ोरी लग रही है, क्या ध्यान रखूँ?",
        "मेरा अगला डॉक्टर अपॉइंटमेंट कब है?",
        "सुबह 8 बजे खाने के बाद बीपी की दवाई याद दिलाएँ",
      ],
      addSuggestedMedicine: "यह दवाई रिमाइंडर जोड़ें",
      addedMedicine: "दवाई रिमाइंडर जुड़ गया",
      safetyInline:
        "सूचना: यह जानकारी केवल सामान्य मार्गदर्शन के लिए है। जांच और इलाज के लिए हमेशा योग्य डॉक्टर से मिलें।",
      micUnsupported: "आपके ब्राउज़र में माइक्रोफ़ोन रिकॉर्डिंग उपलब्ध नहीं है। कृपया नीचे लिखें।",
      micPermissionError: "माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया सेटिंग जांचें या लिखकर पूछें।",
    },
    dashboard: {
      todaysMedicines: "आज की दवाइयाँ",
      viewAll: "सभी दवाइयाँ देखें",
      takenCountLabel: "ली गई दवाइयाँ",
      nextDue: "अगली दवाई",
      allCaughtUp: "आज की सभी दवाइयाँ समय पर ले ली गई हैं",
      noMedicinesYet: "अभी कोई दवाई रिमाइंडर नहीं जोड़ा गया है",
      quickTools: "त्वरित सेवाएँ",
      prescriptionCardTitle: "प्रिस्क्रिप्शन सहायक",
      prescriptionCardDesc: "डॉक्टर की पर्ची की फोटो डालें और सरल भाषा में समझें।",
      doctorCardTitle: "डॉक्टर अपॉइंटमेंट",
      doctorCardDesc: "अपनी भाषा बोलने वाले डॉक्टर खोजें और समय बुक करें।",
      emergencyStripTitle: "आपातकालीन संपर्क (भारत)",
      ambulance108: "108 एम्बुलेंस",
      national112: "112 आपातकाल",
      helpline104: "104 स्वास्थ्य हेल्पलाइन",
      familyContact: "परिवार संपर्क",
      callNow: "कॉल करें",
    },
    medicines: {
      title: "दवाई रिमाइंडर",
      subtitle: "अपनी रोज़ की दवाइयाँ जोड़ें, समय सुनें और लेने के बाद निशान लगाएँ।",
      addTitle: "नई दवाई जोड़ें",
      nameLabel: "दवाई का नाम",
      namePlaceholder: "जैसे Metformin 500mg",
      dosageLabel: "खुराक",
      dosagePlaceholder: "जैसे 1 गोली",
      timeLabel: "समय",
      mealLabel: "भोजन के साथ समय",
      notesLabel: "विशेष निर्देश (वैकल्पिक)",
      notesPlaceholder: "जैसे गुनगुने पानी से लें",
      addButton: "रिमाइंडर जोड़ें",
      filterAll: "सभी",
      filterPending: "बाकी",
      filterTaken: "ली गई",
      markTaken: "ले ली है",
      takenDone: "ली जा चुकी",
      speakReminder: "सुनें",
      deleteLabel: "हटाएँ",
      emptyTitle: "कोई दवाई नहीं",
      emptyDesc: "ऊपर फॉर्म से अपनी पहली दवाई जोड़ें या बोलकर जोड़ें।",
      enableAlerts: "समय पर अलर्ट चालू करें",
      alertsEnabled: "अलर्ट चालू है",
      mealOptions: {
        before_meal: "खाने से पहले",
        after_meal: "खाने के बाद",
        with_meal: "खाने के साथ",
        anytime: "किसी भी समय",
      },
    },
    prescription: {
      title: "प्रिस्क्रिप्शन सहायता",
      subtitle:
        "डॉक्टर की पर्ची की फोटो अपलोड करें या लिखें — HealthSaathi सरल हिन्दी में समझाएगा।",
      uploadLabel: "प्रिस्क्रिप्शन फोटो अपलोड करें",
      uploadHint: "JPG या PNG फोटो चुनें",
      orPasteText: "या पर्ची का विवरण यहाँ लिखें",
      textPlaceholder: "जैसे Tab. Paracetamol 500mg BD PC for 3 days, Tab. Amlodipine 5mg OD morning",
      useSample: "नमूना पर्ची आज़माएँ",
      sampleText:
        "Rx:\n1. Tab. Metformin 500mg - 1 tab BD PC (सुबह-शाम खाने के बाद)\n2. Tab. Amlodipine 5mg - 1 tab OD morning\n3. Cap. Vitamin D3 60,000 IU - Once a week after lunch",
      analyzeButton: "सरल भाषा में समझाएँ",
      analyzing: "पर्ची पढ़ी जा रही है...",
      clearButton: "साफ़ करें",
      overviewHeading: "सरल सारांश",
      listenAll: "पूरा विवरण सुनें",
      addToReminders: "रिमाइंडर में जोड़ें",
      addedToReminders: "जोड़ा गया",
      whenToTake: "कब लें",
      precaution: "सावधानी",
      backToHome: "होम पर वापस जाएँ",
    },
    healthInfo: {
      title: "सरल स्वास्थ्य जानकारी",
      subtitle: "रोज़मर्रा की सेहत और बचाव की आसान बातें — पढ़ें या सुनें।",
      searchPlaceholder: "विषय खोजें (बुखार, बीपी, शुगर...)",
      categories: {
        all: "सभी विषय",
        everyday: "दैनिक देखभाल",
        chronic: "नियमित देखभाल",
        prevention: "बचाव",
      },
      keyStepsTitle: "ध्यान रखने योग्य सरल बातें",
      seeDoctorTitle: "डॉक्टर को कब दिखाएँ",
      listenGuide: "जानकारी सुनें",
      askAssistant: "वॉइस में पूछें",
      noResults: "आपकी खोज के अनुसार कोई विषय नहीं मिला।",
    },
    doctors: {
      title: "डॉक्टर और अपॉइंटमेंट",
      subtitle: "गुजराती, हिन्दी या अंग्रेज़ी बोलने वाले डॉक्टर चुनें और समय बुक करें।",
      searchPlaceholder: "डॉक्टर का नाम, शहर या विभाग खोजें...",
      allModes: "सभी विकल्प",
      clinicMode: "क्लिनिक पर मिलें",
      videoMode: "वीडियो सलाह",
      experienceSuffix: "वर्ष अनुभव",
      languagesLabel: "भाषाएँ",
      feeLabel: "शुल्क",
      bookSlot: "अपॉइंटमेंट बुक करें",
      upcomingTitle: "आपकी आगामी अपॉइंटमेंट",
      noUpcoming: "अभी कोई अपॉइंटमेंट बुक नहीं है।",
      confirmedStatus: "पुष्ट",
      cancelBooking: "रद्द करें",
      hearDetails: "विवरण सुनें",
      modalTitle: "अपॉइंटमेंट बुक करें",
      dateLabel: "तारीख",
      timeLabel: "समय चुनें",
      modeLabel: "परामर्श का तरीका",
      reasonLabel: "समस्या या कारण",
      reasonPlaceholder: "जैसे नियमित बीपी जांच, बुखार",
      confirmBooking: "अपॉइंटमेंट पक्की करें",
      close: "बंद करें",
    },
    profile: {
      title: "मेरी प्रोफ़ाइल और आपातकालीन कार्ड",
      subtitle: "अपनी सेहत की ज़रूरी जानकारी और परिवार का नंबर सुरक्षित रखें।",
      personalHeading: "व्यक्तिगत व स्वास्थ्य जानकारी",
      nameLabel: "पूरा नाम",
      ageLabel: "उम्र",
      locationLabel: "गाँव / शहर",
      bloodGroupLabel: "ब्लड ग्रुप",
      conditionsLabel: "मौजूदा स्वास्थ्य समस्या (जैसे शुगर, बीपी)",
      allergiesLabel: "दवाई से एलर्जी",
      emergencyHeading: "परिवार का आपातकालीन संपर्क",
      contactNameLabel: "संपर्क व्यक्ति का नाम",
      relationLabel: "रिश्ता",
      phoneLabel: "मोबाइल नंबर",
      saveButton: "जानकारी सहेजें",
      savedMessage: "आपकी प्रोफ़ाइल सहेजी गई है",
      readMedicalId: "मेरी जानकारी बोलकर सुनाएँ",
      emergencyDirectoryTitle: "आपातकालीन हेल्पलाइन नंबर",
      emergencyDirectoryDesc: "तुरंत मदद के लिए नीचे दिए गए नंबर पर कॉल करें।",
    },
    emergencyModal: {
      title: "तत्काल चिकित्सा सहायता",
      subtitle: "गंभीर स्थिति में बिना देर किए तुरंत कॉल करें।",
      call108Desc: "मुफ़्त आपातकालीन एम्बुलेंस सेवा (24x7)",
      call112Desc: "राष्ट्रीय आपातकालीन हेल्पलाइन",
      call104Desc: "स्वास्थ्य सलाह एवं सहायता हेल्पलाइन",
      familyTitle: "सहेजा गया परिवार संपर्क",
      noFamilySaved: "प्रोफ़ाइल अनुभाग में परिवार का नंबर जोड़ें।",
      warningSignsTitle: "तुरंत 108 पर कॉल कब करें",
      warningSigns: [
        "सीने में दर्द, भारीपन या सांस लेने में कठिनाई",
        "चेहरा टेढ़ा होना, हाथ-पैर में अचानक कमज़ोरी या बोलने में दिक्कत",
        "बेहोशी, लगातार झटके या तेज़ खून बहना",
      ],
      close: "बंद करें",
    },
    safetyFooter:
      "महत्वपूर्ण सूचना: HealthSaathi केवल सामान्य स्वास्थ्य जानकारी और दवाई याद रखने में मदद के लिए है। यह डॉक्टर की सलाह, निदान या पर्ची का विकल्प नहीं है। किसी भी बीमारी में योग्य डॉक्टर से सलाह लें।",
  },
  en: {
    brandName: "HealthSaathi",
    emergencyCta: "Emergency 108",
    nav: {
      home: "Home",
      medicines: "Medicines",
      healthInfo: "Health Info",
      doctors: "Doctors",
      profile: "Profile",
    },
    hero: {
      kicker: "ગુજરાતી · हिन्दी · English Voice Health Companion",
      title: "Clear healthcare guidance in your own voice and language",
      subtitle:
        "Speak naturally to check medicine times, understand prescriptions in plain words, listen to practical health guides, and book trusted doctors.",
      prescriptionShortcut: "Explain Prescription",
      emergencyShortcut: "Emergency Help",
    },
    voice: {
      heading: "Voice Health Assistant",
      subheading: "Tap the microphone to speak naturally, or select a sample question below",
      tapToSpeak: "Tap to Speak",
      listening: "Listening... Tap to Stop",
      processing: "Understanding...",
      speaking: "Speaking...",
      autoSpeak: "Speak replies aloud",
      stopAudio: "Stop Audio",
      listen: "Listen",
      placeholder: "Type your question or use the microphone...",
      send: "Send",
      clearChat: "Clear Chat",
      tryAsking: "Try asking",
      prompts: [
        "When do I need to take my next medicine?",
        "I have a mild fever and tiredness, what care should I take?",
        "When is my upcoming doctor appointment?",
        "Remind me to take BP medicine at 8 AM after breakfast",
      ],
      addSuggestedMedicine: "Add This Medicine Reminder",
      addedMedicine: "Medicine Reminder Added",
      safetyInline:
        "Safety Note: HealthSaathi offers general health guidance only. Always consult a qualified doctor for diagnosis or treatment.",
      micUnsupported: "Audio recording is unavailable in this browser. Please type your question below.",
      micPermissionError: "Microphone access was not granted. Please allow microphone permission or type below.",
    },
    dashboard: {
      todaysMedicines: "Today's Medicines",
      viewAll: "Manage All",
      takenCountLabel: "Doses Taken",
      nextDue: "Next Scheduled",
      allCaughtUp: "All scheduled medicines taken for today",
      noMedicinesYet: "No medicine reminders added yet",
      quickTools: "Care Services",
      prescriptionCardTitle: "Prescription Assistant",
      prescriptionCardDesc: "Upload a prescription photo or paste text for a simple spoken breakdown.",
      doctorCardTitle: "Doctor Appointments",
      doctorCardDesc: "Find doctors fluent in Gujarati, Hindi, or English and book a visit.",
      emergencyStripTitle: "Emergency Helplines (India)",
      ambulance108: "108 Ambulance",
      national112: "112 Emergency",
      helpline104: "104 Health Advice",
      familyContact: "Family Contact",
      callNow: "Call",
    },
    medicines: {
      title: "Medicine Reminders",
      subtitle: "Track daily medicines, hear instructions aloud, and mark each dose taken.",
      addTitle: "Add Medicine Reminder",
      nameLabel: "Medicine Name",
      namePlaceholder: "e.g. Metformin 500mg",
      dosageLabel: "Dosage",
      dosagePlaceholder: "e.g. 1 tablet",
      timeLabel: "Time",
      mealLabel: "Meal Instruction",
      notesLabel: "Notes (Optional)",
      notesPlaceholder: "e.g. Take with warm water",
      addButton: "Save Reminder",
      filterAll: "All",
      filterPending: "Pending",
      filterTaken: "Taken",
      markTaken: "Mark Taken",
      takenDone: "Taken",
      speakReminder: "Listen",
      deleteLabel: "Remove",
      emptyTitle: "No medicines added",
      emptyDesc: "Add your first medicine above or ask the voice assistant to set one.",
      enableAlerts: "Enable Dose Alerts",
      alertsEnabled: "Alerts Active",
      mealOptions: {
        before_meal: "Before Meal",
        after_meal: "After Meal",
        with_meal: "With Meal",
        anytime: "Anytime",
      },
    },
    prescription: {
      title: "Prescription Assistant",
      subtitle:
        "Upload a photo of a prescription or paste written instructions to hear a simple, jargon-free explanation.",
      uploadLabel: "Upload Prescription Photo",
      uploadHint: "Select JPG or PNG image",
      orPasteText: "Or type / paste prescription lines",
      textPlaceholder: "e.g. Tab. Paracetamol 500mg BD PC for 3 days, Tab. Amlodipine 5mg OD morning",
      useSample: "Load Sample Prescription",
      sampleText:
        "Rx:\n1. Tab. Metformin 500mg - 1 tab BD PC (Morning & evening after food)\n2. Tab. Amlodipine 5mg - 1 tab OD morning\n3. Cap. Vitamin D3 60,000 IU - Once a week after lunch",
      analyzeButton: "Explain Simply",
      analyzing: "Reading prescription...",
      clearButton: "Clear",
      overviewHeading: "Plain-Language Overview",
      listenAll: "Listen to Full Explanation",
      addToReminders: "Add to Reminders",
      addedToReminders: "Added",
      whenToTake: "When to Take",
      precaution: "Precaution",
      backToHome: "Back to Home",
    },
    healthInfo: {
      title: "Simple Health Information",
      subtitle: "Clear, practical everyday care guides you can read or listen to in your language.",
      searchPlaceholder: "Search topics (fever, blood pressure, diabetes...)",
      categories: {
        all: "All Topics",
        everyday: "Everyday Care",
        chronic: "Chronic Care",
        prevention: "Prevention",
      },
      keyStepsTitle: "Simple Daily Steps",
      seeDoctorTitle: "When to See a Doctor",
      listenGuide: "Listen to Guide",
      askAssistant: "Ask Voice Assistant",
      noResults: "No health topics matched your search.",
    },
    doctors: {
      title: "Doctors & Appointments",
      subtitle: "Browse doctors speaking Gujarati, Hindi, or English and book clinic or video visits.",
      searchPlaceholder: "Search by doctor, specialty, or city...",
      allModes: "All Visits",
      clinicMode: "Clinic Visit",
      videoMode: "Video Consult",
      experienceSuffix: "yrs experience",
      languagesLabel: "Languages",
      feeLabel: "Fee",
      bookSlot: "Book Appointment",
      upcomingTitle: "Upcoming Appointments",
      noUpcoming: "No appointments booked yet.",
      confirmedStatus: "Confirmed",
      cancelBooking: "Cancel",
      hearDetails: "Listen",
      modalTitle: "Book Appointment",
      dateLabel: "Date",
      timeLabel: "Preferred Slot",
      modeLabel: "Consultation Type",
      reasonLabel: "Reason for Visit",
      reasonPlaceholder: "e.g. Routine blood pressure checkup",
      confirmBooking: "Confirm Appointment",
      close: "Close",
    },
    profile: {
      title: "User Profile & Emergency Card",
      subtitle: "Keep your essential health details and family emergency contact ready anytime.",
      personalHeading: "Personal & Health Details",
      nameLabel: "Full Name",
      ageLabel: "Age",
      locationLabel: "Village / City",
      bloodGroupLabel: "Blood Group",
      conditionsLabel: "Ongoing Conditions (e.g. Diabetes, Hypertension)",
      allergiesLabel: "Medicine Allergies",
      emergencyHeading: "Family Emergency Contact",
      contactNameLabel: "Contact Name",
      relationLabel: "Relationship",
      phoneLabel: "Phone Number",
      saveButton: "Save Profile",
      savedMessage: "Profile saved securely on this device",
      readMedicalId: "Speak My Medical Card",
      emergencyDirectoryTitle: "National Emergency Helplines",
      emergencyDirectoryDesc: "Tap any helpline below to dial immediately.",
    },
    emergencyModal: {
      title: "Immediate Emergency Support",
      subtitle: "For life-threatening symptoms, call emergency services without delay.",
      call108Desc: "Free 24x7 Emergency Ambulance Service",
      call112Desc: "All-in-One National Emergency Helpline",
      call104Desc: "24x7 Medical Advice & Health Helpline",
      familyTitle: "Your Saved Family Contact",
      noFamilySaved: "Add a family emergency number in the Profile tab.",
      warningSignsTitle: "When to Call 108 Immediately",
      warningSigns: [
        "Chest pain, pressure, or sudden difficulty breathing",
        "Sudden facial drooping, arm weakness, or slurred speech",
        "Loss of consciousness, seizures, or heavy bleeding",
      ],
      close: "Close",
    },
    safetyFooter:
      "Medical Disclaimer: HealthSaathi provides general health education and reminder support only. It does not diagnose diseases, prescribe medicines, or replace a licensed doctor.",
  },
};

export const HEALTH_TOPICS: HealthTopic[] = [
  {
    id: "fever-hydration",
    category: "everyday",
    title: {
      gu: "તાવ અને શરીરમાં પાણીની સંભાળ",
      hi: "बुखार और शरीर में पानी की देखभाल",
      en: "Fever Care & Staying Hydrated",
    },
    summary: {
      gu: "સામાન્ય તાવમાં આરામ, પૂરતું પાણી અને હળવો ખોરાક ખૂબ મદદરૂપ થાય છે. શરીરને ઠંડું રાખવું અને સમયસર તાપમાન માપવું જરૂરી છે.",
      hi: "सामान्य बुखार में आराम, पर्याप्त पानी और हल्का भोजन बहुत मदद करता है। शरीर को ठंडा रखें और समय-समय पर तापमान मापें।",
      en: "Rest, clean fluids, and light meals help your body recover from mild fever. Monitor temperature regularly and avoid over-exertion.",
    },
    keySteps: {
      gu: [
        "ઉકાળેલું ઠંડું પાણી, ORS, છાશ અથવા દાળનું પાણી થોડા-થોડા સમયે પીવો.",
        "હળવા સુતરાઉ કપડાં પહેરો અને રૂમમાં હવાની અવરજવર રાખો.",
        "તાવ વધારે હોય તો કપાળ પર સાદા પાણીની પટ્ટી મૂકો.",
      ],
      hi: [
        "उबालकर ठंडा किया पानी, ORS, छाछ या दाल का पानी थोड़ी-थोड़ी देर में पिएँ।",
        "हल्के सूती कपड़े पहनें और कमरे में हवा आने दें।",
        "तेज़ बुखार होने पर माथे पर सादे पानी की पट्टी रखें।",
      ],
      en: [
        "Sip boiled-and-cooled water, ORS solution, buttermilk, or clear soup frequently.",
        "Wear light cotton clothes and rest in a well-ventilated room.",
        "Use a plain lukewarm water sponge cloth on the forehead if uncomfortable.",
      ],
    },
    whenToSeeDoctor: {
      gu: "જો તાવ 102°F થી વધારે હોય, 2-3 દિવસથી વધુ રહે, અથવા શ્વાસ લેવામાં તકલીફ કે બેચેની થાય તો તરત ડોક્ટરને મળો.",
      hi: "यदि बुखार 102°F से अधिक हो, 2-3 दिन से ज़्यादा रहे, या सांस लेने में दिक्कत हो तो तुरंत डॉक्टर को दिखाएँ।",
      en: "Visit a doctor promptly if fever exceeds 102°F, lasts more than 2–3 days, or comes with breathing trouble or confusion.",
    },
  },
  {
    id: "blood-pressure",
    category: "chronic",
    title: {
      gu: "બ્લડ પ્રેશર (BP) ની રોજિંદી સંભાળ",
      hi: "ब्लड प्रेशर (BP) की रोज़मर्रा की देखभाल",
      en: "Managing Blood Pressure Daily",
    },
    summary: {
      gu: "ઉચ્ચ બીપી ઘણીવાર કોઈ લક્ષણ વગર હોય છે. રોજ સમયસર દવા લેવી અને મીઠું ઓછું ખાવું હૃદયને સુરક્ષિત રાખે છે.",
      hi: "हाई बीपी अक्सर बिना किसी लक्षण के रहता है। रोज़ समय पर दवाई लेना और नमक कम खाना दिल को सुरक्षित रखता है।",
      en: "High blood pressure often has no obvious symptoms. Taking prescribed medicine on time and reducing salt protects your heart and brain.",
    },
    keySteps: {
      gu: [
        "ડોક્ટરે આપેલી બીપીની દવા ક્યારેય જાતે બંધ ન કરો, ભલે તબિયત સારી લાગે.",
        "ખોરાકમાં ઉપરથી મીઠું, અથાણાં અને પાપડ ઓછા કરો.",
        "દરરોજ 20–30 મિનિટ હળવું ચાલવાનું રાખો અને નિયમિત બીપી મપાવો.",
      ],
      hi: [
        "डॉक्टर द्वारा दी गई बीपी की दवाई कभी अपने आप बंद न करें, भले ही आप ठीक महसूस करें।",
        "खाने में ऊपर से नमक, अचार और पापड़ का उपयोग कम करें।",
        "रोज़ 20–30 मिनट हल्की सैर करें और नियमित बीपी चेक कराएँ।",
      ],
      en: [
        "Never stop prescribed blood pressure pills on your own even when you feel fine.",
        "Cut down on extra table salt, pickles, papads, and packaged salty snacks.",
        "Walk gently for 20–30 minutes daily and track readings at your local clinic.",
      ],
    },
    whenToSeeDoctor: {
      gu: "જો અચાનક માથામાં તીવ્ર દુખાવો, ચક્કર, છાતીમાં ભારેપણું કે ધૂંધળું દેખાય તો તરત તબીબી મદદ લો.",
      hi: "यदि अचानक तेज़ सिरदर्द, चक्कर, सीने में भारीपन या धुंधला दिखाई दे तो तुरंत डॉक्टर से मिलें।",
      en: "Seek urgent care if you experience sudden severe headache, dizziness, chest tightness, or blurred vision.",
    },
  },
  {
    id: "diabetes-routine",
    category: "chronic",
    title: {
      gu: "ડાયાબિટીસ (શુગર) માટે સરળ દિનચર્યા",
      hi: "डायबिटीज़ (शुगर) के लिए आसान दिनचर्या",
      en: "Simple Daily Routine for Diabetes",
    },
    summary: {
      gu: "નિયમિત સમયે ભોજન, પગની સંભાળ અને સમયસર દવા લેવાથી બ્લડ શુગર સંતુલિત રહે છે.",
      hi: "नियमित समय पर भोजन, पैरों की देखभाल और समय पर दवाई लेने से शुगर नियंत्रण में रहती है।",
      en: "Regular meal timings, daily foot care, and consistent medication keep blood sugar steady and prevent complications.",
    },
    keySteps: {
      gu: [
        "લાંબા સમય સુધી ભૂખ્યા ન રહો; થોડું-થોડું અને સમયસર ભોજન લો.",
        "લીલા શાકભાજી, કઠોળ અને ફાઇબરવાળો ખોરાક વધારો; મીઠાઈ અને ઠંડા પીણાં ટાળો.",
        "દરરોજ પગ ધોઈને કોરા કરો અને કોઈ ઘા કે ફોલ્લા નથી ને તે તપાસો.",
      ],
      hi: [
        "लंबे समय तक खाली पेट न रहें; समय पर संतुलित भोजन करें।",
        "हरी सब्ज़ियाँ, दाल और रेशेदार भोजन लें; मिठाई व मीठे पेय से बचें।",
        "रोज़ पैर धोकर सुखाएँ और किसी चोट या छाले की जांच करें।",
      ],
      en: [
        "Eat balanced meals at consistent times and avoid long fasting gaps.",
        "Prefer green vegetables, pulses, and whole grains; limit sweets and sugary tea.",
        "Wash, dry, and inspect your feet daily for small cuts or blisters.",
      ],
    },
    whenToSeeDoctor: {
      gu: "અચાનક પરસેવો, ધ્રુજારી, વધુ પડતી તરસ અથવા પગમાં ન રુઝાતો ઘા હોય તો તરત ડોક્ટરને બતાવો.",
      hi: "अचानक पसीना आना, कंपकंपी, बहुत प्यास या पैर में न भरने वाला घाव हो तो तुरंत डॉक्टर को दिखाएँ।",
      en: "Consult a doctor promptly for sudden sweating/shakiness, extreme thirst, or any foot wound that heals slowly.",
    },
  },
  {
    id: "clean-water-hygiene",
    category: "prevention",
    title: {
      gu: "ચોખ્ખું પાણી અને પેટની તંદુરસ્તી",
      hi: "साफ़ पानी और पेट की सेहत",
      en: "Safe Drinking Water & Stomach Health",
    },
    summary: {
      gu: "દૂષિત પાણી અને અસ્વચ્છ હાથથી ઝાડા-ઉલટી અને કમળો થઈ શકે છે. સરળ સ્વચ્છતાથી ઘણી બીમારીઓ અટકાવી શકાય છે.",
      hi: "गंदे पानी और बिना धुले हाथों से दस्त-उल्टी व पीलिया हो सकता है। सरल साफ़-सफ़ाई से इन बीमारियों से बचा जा सकता है।",
      en: "Unsafe water and unwashed hands cause stomach infections and jaundice. Simple daily hygiene prevents most waterborne illnesses.",
    },
    keySteps: {
      gu: [
        "પીવાનું પાણી હંમેશા ઢાંકેલા અને સ્વચ્છ વાસણમાં રાખો; જરૂર હોય તો ઉકાળીને ગાળીને પીવો.",
        "જમતા પહેલાં અને શૌચાલય પછી સાબુથી ઓછામાં ઓછા 20 સેકન્ડ હાથ ધોવો.",
        "બહારનું ખુલ્લું કે વાસી ભોજન ખાવાનું ટાળો.",
      ],
      hi: [
        "पीने का पानी हमेशा ढके और साफ़ बर्तन में रखें; ज़रूरत होने पर उबालकर छान लें।",
        "खाना खाने से पहले और शौच के बाद साबुन से 20 सेकंड हाथ धोएँ।",
        "खुला रखा या बासी भोजन खाने से बचें।",
      ],
      en: [
        "Store drinking water in a clean covered vessel; boil and cool water during monsoon or illness.",
        "Wash hands with soap for 20 seconds before meals and after using the toilet.",
        "Avoid uncovered street food and stale leftovers.",
      ],
    },
    whenToSeeDoctor: {
      gu: "જો વારંવાર પાતળા ઝાડા, સતત ઉલટી, આંખો પીળી પડવી અથવા પેશાબ બંધ થવા જેવું લાગે તો તરત દવાખાને જાઓ.",
      hi: "लगातार दस्त, उल्टी, आँखों का पीला होना या पेशाब बहुत कम होने पर तुरंत अस्पताल जाएँ।",
      en: "Seek immediate medical care for persistent watery diarrhea, repeated vomiting, yellowing eyes, or very little urine.",
    },
  },
  {
    id: "monsoon-dengue",
    category: "prevention",
    title: {
      gu: "મચ્છરજન્ય રોગો (ડેન્ગ્યુ અને મેલેરિયા) થી બચાવ",
      hi: "मच्छर जनित रोगों (डेंगू और मलेरिया) से बचाव",
      en: "Preventing Dengue & Malaria",
    },
    summary: {
      gu: "ઘરની આસપાસ ભરાયેલા ચોખ્ખા પાણીમાં ડેન્ગ્યુના મચ્છર થાય છે. અઠવાડિયે એક વાર સફાઈ કરવાથી મોટું રક્ષણ મળે છે.",
      hi: "घर के आसपास जमा साफ़ पानी में डेंगू के मच्छर पनपते हैं। सप्ताह में एक बार सफ़ाई करने से बड़ा बचाव होता है।",
      en: "Mosquitoes breed in standing water around pots, coolers, and containers. Weekly cleaning keeps your household safe.",
    },
    keySteps: {
      gu: [
        "કુલર, કુંડાની પ્લેટ, ટાયર અને પાણીની ટાંકીમાં પાણી ભરાવા ન દો.",
        "સૂતી વખતે મચ્છરદાનીનો ઉપયોગ કરો અને આખી બાંયના કપડાં પહેરો.",
        "બારીઓમાં જાળી લગાવેલી રાખો અને સાંજે દરવાજા બંધ રાખો.",
      ],
      hi: [
        "कूलर, गमलों की ट्रे, टायर और टंकी में पानी जमा न होने दें।",
        "सोते समय मच्छरदानी का उपयोग करें और पूरी बाजू के कपड़े पहनें।",
        "खिड़कियों में जाली लगवाएँ और शाम को दरवाज़े बंद रखें।",
      ],
      en: [
        "Empty and scrub water coolers, plant trays, and open containers once a week.",
        "Sleep under a mosquito net and wear full-sleeve clothing in the evening.",
        "Keep window screens intact and doors closed around dusk.",
      ],
    },
    whenToSeeDoctor: {
      gu: "તાવ સાથે શરીરમાં દુખાવો, આંખો પાછળ દુખાવો, ચામડી પર લાલ દાણા કે પેટમાં દુખાવો હોય તો તરત તપાસ કરાવો.",
      hi: "बुखार के साथ बदन दर्द, आँखों के पीछे दर्द, त्वचा पर लाल चकत्ते या पेट दर्द होने पर तुरंत जांच कराएँ।",
      en: "Get tested promptly if fever is accompanied by severe body ache, pain behind the eyes, rash, or stomach pain.",
    },
  },
  {
    id: "joint-bone-care",
    category: "everyday",
    title: {
      gu: "વડીલો માટે ઘૂંટણ અને હાડકાંની સંભાળ",
      hi: "बुज़ुर्गों के लिए घुटनों और हड्डियों की देखभाल",
      en: "Joint & Bone Care for Seniors",
    },
    summary: {
      gu: "ઉંમર સાથે સાંધાનો દુખાવો સામાન્ય છે. સવારનો તડકો, હળવી કસરત અને પડવાથી બચાવ ખૂબ ઉપયોગી છે.",
      hi: "उम्र के साथ जोड़ों में दर्द आम है। सुबह की धूप, हल्का व्यायाम और गिरने से बचाव बहुत मददगार है।",
      en: "Gentle daily movement, morning sunlight, and safe footwear help seniors stay mobile and prevent painful falls.",
    },
    keySteps: {
      gu: [
        "દરરોજ સવારે 15–20 મિનિટ હળવા તડકામાં બેસો (વિટામિન D માટે).",
        "બાથરૂમ અને દાદર પર લપસણું ન થાય તેવા ચપ્પલ અને હેન્ડલનો ઉપયોગ કરો.",
        "ખોરાકમાં દૂધ, દહીં, તલ અને રાગી જેવા કેલ્શિયમયુક્ત ખોરાક સામેલ કરો.",
      ],
      hi: [
        "रोज़ सुबह 15–20 मिनट हल्की धूप में बैठें (विटामिन D के लिए)।",
        "बाथरूम और सीढ़ियों पर न फिसलने वाली चप्पल और सहारे का उपयोग करें।",
        "आहार में दूध, दही, तिल और रागी जैसे कैल्शियम युक्त खाद्य शामिल करें।",
      ],
      en: [
        "Spend 15–20 minutes in gentle morning sunlight daily for natural Vitamin D.",
        "Wear non-slip footwear at home and use bathroom grab bars to prevent falls.",
        "Include calcium-rich foods like milk, curd, sesame seeds, and ragi.",
      ],
    },
    whenToSeeDoctor: {
      gu: "સાંધામાં અચાનક સોજો, લાલાશ, ચાલવામાં અસહ્ય દુખાવો અથવા પડી ગયા પછી દુખાવો થાય તો ડોક્ટરને બતાવો.",
      hi: "जोड़ों में अचानक सूजन, लालिमा, चलने में तेज़ दर्द या गिरने के बाद दर्द होने पर डॉक्टर को दिखाएँ।",
      en: "See a doctor if a joint becomes suddenly swollen, red, hot, or if pain follows a fall.",
    },
  },
];
