// ધોરણ 12 કમ્પ્યુટર અધ્યયન - પ્રકરણ 11: ફાઈલ સંચાલન (File Handling)
window.CHAPTER_BANK = window.CHAPTER_BANK || {};
window.CHAPTER_BANK["11"] = {
  title: "પ્રકરણ 11: ફાઈલ સંચાલન (File Handling)",
  questions: [
  {
    "q": "જાવામાં ફાઈલ સંચાલન માટેના મોટા ભાગના ક્લાસ કયા પેકેજમાં આવેલા છે?",
    "opts": [
      "java.io",
      "java.util",
      "java.lang",
      "java.net"
    ],
    "ans": 0,
    "h": "java.io એટલે Input/Output પેકેજ."
  },
  {
    "q": "ફાઈલ કે ડિરેક્ટરીની માહિતી મેળવવા માટે કયો ક્લાસ વપરાય છે?",
    "opts": [
      "File",
      "Scanner",
      "String",
      "Math"
    ],
    "ans": 0,
    "h": "java.io.File ફાઈલના ગુણધર્મો તપાસે છે."
  },
  {
    "q": "ફાઈલ અસ્તિત્વમાં છે કે નહીં તે તપાસવા File ક્લાસની કઈ મેથડ વપરાય છે?",
    "opts": [
      "exists()",
      "isFile()",
      "canRead()",
      "getName()"
    ],
    "ans": 0,
    "h": "exists() true અથવા false આપે છે."
  },
  {
    "q": "ફાઈલનું કદ (બાઈટમાં) જાણવા File ક્લાસની કઈ મેથડ વપરાય છે?",
    "opts": [
      "length()",
      "size()",
      "getBytes()",
      "count()"
    ],
    "ans": 0,
    "h": "file.length() ફાઈલનું કદ બાઈટમાં આપે છે."
  },
  {
    "q": "ફાઈલને ડિલીટ કરવા File ક્લાસની કઈ મેથડ વપરાય છે?",
    "opts": [
      "delete()",
      "remove()",
      "erase()",
      "clear()"
    ],
    "ans": 0,
    "h": "file.delete() થી ફાઈલ કાઢી શકાય છે."
  },
  {
    "q": "બાઈટ સ્ટ્રીમ (Byte Stream) માં ફાઈલ વાંચવા કયો ક્લાસ વપરાય છે?",
    "opts": [
      "FileInputStream",
      "FileReader",
      "FileWriter",
      "FileOutputStream"
    ],
    "ans": 0,
    "h": "Byte આધારિત વાંચન માટે FileInputStream."
  },
  {
    "q": "બાઈટ સ્ટ્રીમ (Byte Stream) માં ફાઈલ લખવા કયો ક્લાસ વપરાય છે?",
    "opts": [
      "FileOutputStream",
      "FileInputStream",
      "FileReader",
      "FileWriter"
    ],
    "ans": 0,
    "h": "Byte આધારિત લેખન માટે FileOutputStream."
  },
  {
    "q": "કેરેક્ટર સ્ટ્રીમ (Character Stream) માં ફાઈલ વાંચવા કયો ક્લાસ વપરાય છે?",
    "opts": [
      "FileReader",
      "FileWriter",
      "FileInputStream",
      "FileOutputStream"
    ],
    "ans": 0,
    "h": "ટેક્સ્ટ ફાઈલ વાંચવા FileReader વપરાય."
  },
  {
    "q": "કેરેક્ટર સ્ટ્રીમ (Character Stream) માં ફાઈલ લખવા કયો ક્લાસ વપરાય છે?",
    "opts": [
      "FileWriter",
      "FileReader",
      "FileInputStream",
      "FileOutputStream"
    ],
    "ans": 0,
    "h": "ટેક્સ્ટ ફાઈલ લખવા FileWriter વપરાય."
  },
  {
    "q": "કિબોર્ડ પરથી સરળતાથી ઇનપુટ મેળવવા માટે કયો ક્લાસ વપરાય છે?",
    "opts": [
      "Scanner",
      "File",
      "Writer",
      "System"
    ],
    "ans": 0,
    "h": "java.util.Scanner ઇનપુટ માટે ખૂબ પ્રચલિત છે."
  },
  {
    "q": "પ્રકરણ 11 મુજબ 'java.io' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "java.io એટલે Input/Output પેકેજ.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: java.io."
  },
  {
    "q": "પ્રકરણ 11 મુજબ 'File' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "java.io.File ફાઈલના ગુણધર્મો તપાસે છે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: File."
  },
  {
    "q": "પ્રકરણ 11 મુજબ 'exists()' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "exists() true અથવા false આપે છે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: exists()."
  },
  {
    "q": "પ્રકરણ 11 મુજબ 'length()' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "file.length() ફાઈલનું કદ બાઈટમાં આપે છે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: length()."
  },
  {
    "q": "પ્રકરણ 11 મુજબ 'delete()' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "file.delete() થી ફાઈલ કાઢી શકાય છે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: delete()."
  },
  {
    "q": "પ્રકરણ 11 મુજબ 'FileInputStream' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "Byte આધારિત વાંચન માટે FileInputStream.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: FileInputStream."
  },
  {
    "q": "પ્રકરણ 11 મુજબ 'FileOutputStream' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "Byte આધારિત લેખન માટે FileOutputStream.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: FileOutputStream."
  },
  {
    "q": "પ્રકરણ 11 મુજબ 'FileReader' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "ટેક્સ્ટ ફાઈલ વાંચવા FileReader વપરાય.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: FileReader."
  },
  {
    "q": "પ્રકરણ 11 મુજબ 'FileWriter' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "ટેક્સ્ટ ફાઈલ લખવા FileWriter વપરાય.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: FileWriter."
  },
  {
    "q": "પ્રકરણ 11 મુજબ 'Scanner' અંગે નીચેનામાંથી કયો વિકલ્પ સાચો છે?",
    "opts": [
      "java.util.Scanner ઇનપુટ માટે ખૂબ પ્રચલિત છે.",
      "આ HTML નો ટૅગ છે",
      "આ CSS નો ગુણધર્મ છે",
      "આ ઈ-કૉમર્સ મૉડેલ છે"
    ],
    "ans": 0,
    "h": "સાચો જવાબ: Scanner."
  }
]
};
