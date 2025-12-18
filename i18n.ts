
export type Language = 'English' | 'Hindi' | 'Marathi' | 'Gujarati';

export const translations: Record<Language, any> = {
  English: {
    nav: {
      home: 'Home',
      about: 'About Village',
      development: 'Dev Tracker',
      tourism: 'Tourism',
      services: 'Services',
      notices: 'Notices',
      login: 'Login',
      logout: 'Logout',
      dashboard: 'Dashboard Console'
    },
    about: {
      title: 'About Rampur',
      historyTitle: 'Heritage & History',
      statsTitle: 'Village At A Glance',
      structureTitle: 'Panchayat Governance',
      locationTitle: 'Location & Geography',
      roles: {
        sarpanch: 'Sarpanch',
        gramsevak: 'Gramsevak',
        ward_member: 'Ward Member'
      }
    },
    development: {
      title: 'Development Tracker',
      subtitle: 'Transparency in progress. Track every rupee spent on our village.',
      ongoing: 'Ongoing Projects',
      completed: 'Completed Works',
      budget: 'Total Budget',
      before: 'Before',
      after: 'After',
      progress: 'Work Progress',
      stats: {
        total: 'Total Projects',
        funds: 'Total Investment',
        completed: 'Finished'
      }
    },
    home: {
      heroTitle: 'Empowering Gram Panchayat Rampur Digitally',
      heroDesc: 'Access transparent governance, government welfare schemes, and essential services from the comfort of your home.',
      lodgeComplaint: 'Lodge a Complaint',
      applyCertificate: 'Apply for Certificate',
      newsHeader: 'Regional News & Updates',
      fetchingNews: 'Fetching latest updates from Digital India...',
      stats: {
        population: 'Total Population',
        literacy: 'Literacy Rate',
        projects: 'Projects Completed',
        funds: 'Funds Utilized'
      }
    },
    services: {
      title: 'Online Services',
      desc: 'Digital access to essential certificates, bill payments, and documentation.',
      apply: 'Apply Online',
      categories: ['All', 'Certificates', 'Bills', 'Land', 'Agriculture']
    },
    chatbot: {
      welcome: 'Namaste! I am the DGram AI Assistant. How can I help you today?',
      placeholder: 'Ask anything...',
      assistantName: 'DGram Assistant',
      tag: 'Village AI Guide'
    }
  },
  Hindi: {
    nav: {
      home: 'होम',
      about: 'गांव के बारे में',
      development: 'विकास ट्रैकर',
      tourism: 'पर्यटन',
      services: 'सेवाएं',
      notices: 'सूचनाएं',
      login: 'लॉगिन',
      logout: 'लॉगआउट',
      dashboard: 'डैशबोर्ड'
    },
    about: {
      title: 'रामपुर के बारे में',
      historyTitle: 'विरासत और इतिहास',
      statsTitle: 'एक नज़र में गांव',
      structureTitle: 'पंचायत शासन',
      locationTitle: 'स्थान और भूगोल',
      roles: {
        sarpanch: 'सरपंच',
        gramsevak: 'ग्रामसेवक',
        ward_member: 'वार्ड सदस्य'
      }
    },
    development: {
      title: 'विकास ट्रैकर',
      subtitle: 'प्रगति में पारदर्शिता। हमारे गांव पर खर्च किए गए हर रुपये पर नज़र रखें।',
      ongoing: 'जारी परियोजनाएं',
      completed: 'पूर्ण कार्य',
      budget: 'कुल बजट',
      before: 'पहले',
      after: 'बाद में',
      progress: 'कार्य प्रगति',
      stats: {
        total: 'कुल परियोजनाएं',
        funds: 'कुल निवेश',
        completed: 'पूरा हुआ'
      }
    },
    home: {
      heroTitle: 'ग्राम पंचायत रामपुर को डिजिटल रूप से सशक्त बनाना',
      heroDesc: 'अपने घर बैठे पारदर्शी शासन, सरकारी कल्याणकारी योजनाओं और आवश्यक सेवाओं तक पहुंचें।',
      lodgeComplaint: 'शिकायत दर्ज करें',
      applyCertificate: 'प्रमाण पत्र के लिए आवेदन',
      newsHeader: 'क्षेत्रीय समाचार और अपडेट',
      fetchingNews: 'डिजिटल इंडिया से अपडेट प्राप्त कर रहे हैं...',
      stats: {
        population: 'कुल जनसंख्या',
        literacy: 'साक्षरता दर',
        projects: 'पूर्ण परियोजनाएं',
        funds: 'उपयोग की गई राशि'
      }
    },
    services: {
      title: 'ऑनलाइन सेवाएं',
      desc: 'आवश्यक प्रमाण पत्र, बिल भुगतान और दस्तावेजों तक डिजिटल पहुंच।',
      apply: 'ऑनलाइन आवेदन करें',
      categories: ['सभी', 'प्रमाण पत्र', 'बिल', 'भूमि', 'कृषि']
    },
    chatbot: {
      welcome: 'नमस्ते! मैं डीग्राम एआई सहायक हूँ। मैं आज आपकी क्या सहायता कर सकता हूँ?',
      placeholder: 'कुछ भी पूछें...',
      assistantName: 'डीग्राम सहायक',
      tag: 'ग्राम एआई मार्गदर्शक'
    }
  },
  Marathi: {
    nav: {
      home: 'होम',
      about: 'गावाबद्दल',
      development: 'विकास ट्रॅकर',
      tourism: 'पर्यटन',
      services: 'सेवा',
      notices: 'सूचना',
      login: 'लॉगिन',
      logout: 'लॉगआउट',
      dashboard: 'डॅशबोर्ड'
    },
    about: {
      title: 'रामपूरबद्दल',
      historyTitle: 'वारसा आणि इतिहास',
      statsTitle: 'एका दृष्टीक्षेपात गाव',
      structureTitle: 'पंचायत प्रशासन',
      locationTitle: 'स्थान आणि भूगोल',
      roles: {
        sarpanch: 'सरपंच',
        gramsevak: 'ग्रामसेवक',
        ward_member: 'वॉर्ड सदस्य'
      }
    },
    development: {
      title: 'विकास ट्रॅकर',
      subtitle: 'प्रगतीमध्ये पारदर्शकता. आपल्या गावावर खर्च केलेल्या प्रत्येक रुपयाचा मागोवा घ्या.',
      ongoing: 'सुरू असलेले प्रकल्प',
      completed: 'पूर्ण झालेली कामे',
      budget: 'एकूण बजेट',
      before: 'पूर्वी',
      after: 'नंतर',
      progress: 'कामाची प्रगती',
      stats: {
        total: 'एकूण प्रकल्प',
        funds: 'एकूण गुंतवणूक',
        completed: 'पूर्ण झाले'
      }
    },
    home: {
      heroTitle: 'ग्रामपंचायत रामपूरला डिजिटलदृष्ट्या सक्षम करणे',
      heroDesc: 'आपल्या घरून पारदर्शक शासन, सरकारी कल्याणकारी योजना आणि आवश्यक सेवा मिळवा.',
      lodgeComplaint: 'तक्रार नोंदवा',
      applyCertificate: 'प्रमाणपत्रासाठी अर्ज',
      newsHeader: 'प्रादेशिक बातम्या आणि अपडेट्स',
      fetchingNews: 'डिजिटल इंडियाकडून अपडेट्स मिळवत आहोत...',
      stats: {
        population: 'एकूण लोकसंख्या',
        literacy: 'साक्षरता दर',
        projects: 'पूर्ण प्रकल्प',
        funds: 'वापरलेला निधी'
      }
    },
    services: {
      title: 'ऑनलाइन सेवा',
      desc: 'आवश्यक प्रमाणपत्रे, बिल पेमेंट आणि दस्तऐवजांमध्ये डिजिटल प्रवेश.',
      apply: 'ऑनलाइन अर्ज करा',
      categories: ['सर्व', 'प्रमाणपत्रे', 'बिले', 'जमीन', 'शेती']
    },
    chatbot: {
      welcome: 'नमस्ते! मी डीग्राम एआय सहाय्यक आहे. मी आज तुम्हाला कशी मदत करू शकतो?',
      placeholder: 'काहीही विचारा...',
      assistantName: 'डीग्राम सहाय्यक',
      tag: 'ग्राम एआय मार्गदर्शक'
    }
  },
  Gujarati: {
    nav: {
      home: 'હોમ',
      about: 'ગામ વિશે',
      development: 'વિકાસ ટ્રેકર',
      tourism: 'પર્યટન',
      services: 'સેવાઓ',
      notices: 'નોટિસ',
      login: 'લોગિન',
      logout: 'લોગઆઉટ',
      dashboard: 'ડેશબોર્ડ'
    },
    about: {
      title: 'રામપુર વિશે',
      historyTitle: 'વારસો અને ઇતિહાસ',
      statsTitle: 'એક નજરમાં ગામ',
      structureTitle: 'પંચાયત શાસન',
      locationTitle: 'સ્થાન અને ભૂગોળ',
      roles: {
        sarpanch: 'સરપંચ',
        gramsevak: 'ગ્રામસેવક',
        ward_member: 'વોર્ડ સભ્ય'
      }
    },
    development: {
      title: 'વિકાસ ટ્રેકર',
      subtitle: 'પ્રગતિમાં પારદર્શિતા. આપણા ગામ પર ખર્ચાયેલા દરેક રૂપિયાનો હિસાબ રાખો.',
      ongoing: 'ચાલુ પ્રોજેક્ટ્સ',
      completed: 'પૂર્ણ થયેલા કામો',
      budget: 'કુલ બજેટ',
      before: 'પહેલા',
      after: 'પછી',
      progress: 'કામની પ્રગતિ',
      stats: {
        total: 'કુલ પ્રોજેક્ટ્સ',
        funds: 'કુલ રોકાણ',
        completed: 'પૂર્ણ થયેલ'
      }
    },
    home: {
      heroTitle: 'ગ્રામ પંચાયત રામપુરને ડિજિટલ રીતે સશક્ત બનાવવી',
      heroDesc: 'તમારા ઘરે બેઠા પારદર્શક શાસન, સરકારી કલ્યાણકારી યોજનાઓ અને આવશ્યક સેવાઓ મેળવો.',
      lodgeComplaint: 'ફરિયાદ નોંધાવો',
      applyCertificate: 'પ્રમાણપત્ર માટે અરજી',
      newsHeader: 'પ્રાદેશિક સમાચાર અને અપડેટ્સ',
      fetchingNews: 'ડિજિટલ ઇન્ડિયાથી અપડેટ્સ મેળવી રહ્યા છીએ...',
      stats: {
        population: 'કુલ વસ્તી',
        literacy: 'સાક્ષરતા દર',
        projects: 'પૂર્ણ થયેલા પ્રોજેક્ટ્સ',
        funds: 'વપરાયેલ ભંડોળ'
      }
    },
    services: {
      title: 'ઓનલાઇન સેવાઓ',
      desc: 'આવશ્યક પ્રમાણપત્રો, બિલ ચુકવણી અને દસ્તાવેજોની ડિજિટલ ઍક્સેસ.',
      apply: 'ઓનલાઇન અરજી કરો',
      categories: ['બધા', 'પ્રમાણપત્રો', 'બિલ', 'જમીન', 'ખેતી']
    },
    chatbot: {
      welcome: 'નમસ્તે! હું ડીગ્રામ એઆઈ સહાયક છું. હું આજે તમને કેવી રીતે મદદ કરી શકું?',
      placeholder: 'કંઈ પણ પૂછો...',
      assistantName: 'ડીગ્રામ સહાયક',
      tag: 'ગ્રામ એઆઈ માર્ગદર્શક'
    }
  }
};
