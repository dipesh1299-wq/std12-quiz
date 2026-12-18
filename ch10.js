// ધોરણ 12 કમ્પ્યુટર અધ્યયન - પ્રકરણ 10: જાવામાં અપવાદ નિવારણ (Exception Handling)
window.CHAPTER_BANK = window.CHAPTER_BANK || {};
window.CHAPTER_BANK["10"] = {
  title: "પ્રકરણ 10: જાવામાં અપવાદ નિવારણ (Exception Handling)",
  questions: [
  {
    "q": "પ્રોગ્રામના અમલ દરમિયાન ઉદ્ભવતી અનપેક્ષિત ભૂલને શું કહેવાય?",
    "opts": [
      "અપવાદ (Exception)",
      "સિન્ટેક્સ એરર",
      "લોજિક એરર",
      "કોમેન્ટ"
    ],
    "ans": 0,
    "h": "Exception એ રન-ટાઈમ ભૂલ છે."
  },
  {
    "q": "જાવામાં અપવાદ નિવારણ માટે કયા કીવર્ડ વપરાય છે?",
    "opts": [
      "try, catch, finally, throw, throws",
      "if, else, switch",
      "for, while, do",
      "class, extends"
    ],
    "ans": 0,
    "h": "આ 5 કીવર્ડ Exception Handling ના છે."
  },
  {
    "q": "જે કોડમાં અપવાદ ઉદ્ભવવાની શક્યતા હોય તેને કયા બ્લૉકમાં લખાય છે?",
    "opts": [
      "try",
      "catch",
      "finally",
      "throw"
    ],
    "ans": 0,
    "h": "try બ્લૉકમાં જોખમી કોડ મૂકાય છે."
  },
  {
    "q": "try બ્લૉકમાં ઉદ્ભવેલા અપવાદને પકડવા અને ઉકેલવા કયો બ્લૉક વપરાય છે?",
    "opts": [
      "catch",
      "try",
      "finally",
      "throws"
    ],
    "ans": 0,
    "h": "catch (Exception e) { ... }"
  },
  {
    "q": "અપવાદ ઉદ્ભવે કે ન ઉદ્ભવે, છતાં કયો બ્લૉક હંમેશાં અમલમાં આવે છે?",
    "opts": [
      "finally",
      "try",
      "catch",
      "throw"
    ],
    "ans": 0,
    "h": "finally બ્લૉક ક્લીનઅપ કોડ માટે વપરાય છે."
  },
  {
    "q": "સંખ્યાને શૂન્ય (0) વડે ભાગવાથી કયો અપવાદ ઉદ્ભવે છે?",
    "opts": [
      "ArithmeticException",
      "NullPointerException",
      "ArrayIndexOutOfBoundsException",
      "IOException"
    ],
    "ans": 0,
    "h": "દા.ત. 10 / 0 થી ArithmeticException આવે છે."
  },
  {
    "q": "એરેની મર્યાદા બહારના ઇન્ડેક્સને એક્સેસ કરવાથી કયો અપવાદ ઉદ્ભવે છે?",
    "opts": [
      "ArrayIndexOutOfBoundsException",
      "ArithmeticException",
      "NullPointerException",
      "NumberFormatException"
    ],
    "ans": 0,
    "h": "5 કદના એરેમાં arr[5] લખવાથી આ ભૂલ આવે."
  },
  {
    "q": "null સંદર્ભ ધરાવતા ઑબ્જેક્ટ પર મેથડ કોલ કરવાથી કયો અપવાદ ઉદ્ભવે છે?",
    "opts": [
      "NullPointerException",
      "ArithmeticException",
      "IOException",
      "ParseException"
    ],
    "ans": 0,
    "h": "null ઑબ્જેક્ટનો ઉપયોગ કરતાં આ ભૂલ આવે છે."
  },
  {
    "q": "જાવામાં જાતે (Explicitly) અપવાદ ફેંકવા માટે કયો કીવર્ડ વપરાય છે?",
    "opts": [
      "throw",
      "throws",
      "try",
      "catch"
    ],
    "ans": 0,
    "h": "throw new Exception('Error');"
  },
  {
    "q": "મેથડની ઘોષણા (Signature) માં અપવાદ જાહેર કરવા કયો કીવર્ડ વપરાય છે?",
    "opts": [
      "throws",
      "throw",
      "try",
      "finally"
    ],
    "ans": 0,
    "h": "void read() throws IOException"
  },
  {
    "q": "પ્રકરણ 10 મુજબ 'અપવાદ (Exception)' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "Exception એ રન-ટાઈમ ભૂલ છે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: અપવાદ (Exception)."
  },
  {
    "q": "પ્રકરણ 10 મુજબ 'try, catch, finally, throw, throws' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "આ 5 કીવર્ડ Exception Handling ના છે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: try, catch, finally, throw, throws."
  },
  {
    "q": "પ્રકરણ 10 મુજબ 'try' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "try બ્લૉકમાં જોખમી કોડ મૂકાય છે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: try."
  },
  {
    "q": "પ્રકરણ 10 મુજબ 'catch' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "catch (Exception e) { ... }",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: catch."
  },
  {
    "q": "પ્રકરણ 10 મુજબ 'finally' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "finally બ્લૉક ક્લીનઅપ કોડ માટે વપરાય છે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: finally."
  },
  {
    "q": "પ્રકરણ 10 મુજબ 'ArithmeticException' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "દા.ત. 10 / 0 થી ArithmeticException આવે છે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: ArithmeticException."
  },
  {
    "q": "પ્રકરણ 10 મુજબ 'ArrayIndexOutOfBoundsException' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "5 કદના એરેમાં arr[5] લખવાથી આ ભૂલ આવે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: ArrayIndexOutOfBoundsException."
  },
  {
    "q": "પ્રકરણ 10 મુજબ 'NullPointerException' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "null ઑબ્જેક્ટનો ઉપયોગ કરતાં આ ભૂલ આવે છે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: NullPointerException."
  },
  {
    "q": "પ્રકરણ 10 મુજબ 'throw' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "throw new Exception('Error');",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: throw."
  },
  {
    "q": "પ્રકરણ 10 મુજબ 'throws' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "void read() throws IOException",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: throws."
  }
]
};
