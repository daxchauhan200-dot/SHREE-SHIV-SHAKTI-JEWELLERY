/**
 * ============================================================================
 *  શ્રી શિવ શક્તિ ઈમિટેશન — સેટઅપ ફાઇલ (config.js)
 *  આ ફાઇલમાં ફક્ત 2 જગ્યાએ તમારી API/Firebase વિગત નાખવાની છે:
 *   1) Gemini API Key  -> લાઇન 13
 *   2) Firebase Config -> લાઇન 22 થી લાઇન 29
 *   3) Admin Login Password -> લાઇન 32
 * ============================================================================
 */

window.APP_CONFIG = {
  // ▼ [જગ્યા 1] લાઇન 13 પર તમારી Gemini API Key પેસ્ટ કરો:
  GEMINI_API_KEY: "AQ.Ab8RN6JfXPnepqzmewUhuYzQWNcm00cyzG54NLueHBySc6-DXA",

  // Gemini મોડેલ
  GEMINI_MODEL: "gemini-2.0-flash",

  // ▼ [જગ્યા 2] લાઇન 22 થી 29 વચ્ચે તમારો Firebase Config કોડ મૂકો:
  // (જો આ વિગત ખાલી રાખશો અથવા કાઢી નાખશો, તો વેબસાઇટ આપોઆપ
  //  localStorage પર ચાલશે. Firebase Config મૂકતા જ આપોઆપ
  //  Firestore પર કન્વર્ટ થઈ જશે. ફ્રન્ટ-એન્ડ પર કંઈ બતાવશે નહીં.)
  FIREBASE_CONFIG: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },

  // ▼ [જગ્યા 3] એડમિન પેનલ લોગિન પાસવર્ડ (લાઇન 32)
  ADMIN_PASSWORD: "SSS@395003",

  // વિઝિટિંગ કાર્ડ મુજબની સત્તાવાર વિગતો (બહારની કોઈ વિગત નથી)
  BRAND_INFO: {
    nameGu: "શ્રી શિવ શક્તિ ઈમિટેશન",
    nameEn: "SHREE SHIV SHAKTI IMITATION",
    owners: ["દક્ષ ચૌહાણ", "પરાગ પી ચૌહાણ"],
    services: [
      {
        gu: "સિલિકોન રબર મોલ્ડ મેકિંગ",
        en: "SILICON RUBBER MOULD MAKING"
      },
      {
        gu: "સિલ્વર, જર્મન સિલ્વર, બ્રાસ કાસ્ટિંગ",
        en: "SILVER, GERMAN SILVER, BRASS CASTING"
      },
      {
        gu: "ફાઈનલ પીસ | ફુલ ફિનિશ પીસ",
        en: "FINAL PIECES | FULL FINISH PIECES"
      }
    ],
    address: "હાઉસ નં. 6/2439, ખાનસાહેબના ડેલાની અંદર, ચામુંડા માતાજીના મંદિરની બાજુની ગલી, લાલ દરવાજા, મહિધરપુરા, સુરત - 395003.",
    phoneDisplay: "89803 70599",
    phoneFull: "+91 89803 70599",
    phoneDigits: "918980370599",
    email: "pc99113@gmail.com"
  }
};
