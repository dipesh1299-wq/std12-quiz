// ધોરણ 12 કમ્પ્યુટર અધ્યયન - પ્રકરણ 1: કમ્પોઝરનો ઉપયોગ કરી HTML ફૉર્મની રચના
window.CHAPTER_BANK = window.CHAPTER_BANK || {};
window.CHAPTER_BANK["1"] = {
  title: "પ્રકરણ 1: કમ્પોઝરનો ઉપયોગ કરી HTML ફૉર્મની રચના",
  questions: [
  {
    "q": "વેબસાઈટનો મુલાકાતી પોતાની વિગતો દાખલ કરવા માટે શેની મદદ લે છે?",
    "opts": [
      "HTML ફૉર્મ",
      "ચિત્ર",
      "ઓડિયો",
      "વીડિયો"
    ],
    "ans": 0,
    "h": "ફૉર્મ મુલાકાતીની વિગતો દાખલ કરવા સંવાદન અને નિયંત્રણ પૂરાં પાડે છે."
  },
  {
    "q": "HTML માં ફૉર્મ કયા પ્રકારના ઘટક તરીકે કાર્ય કરે છે?",
    "opts": [
      "સંગ્રાહક (Container)",
      "કંપાઈલર",
      "બ્રાઉઝર",
      "સર્વર"
    ],
    "ans": 0,
    "h": "ફૉર્મમાં લેબલ, ચેકબૉક્સ, રેડિયો-બટન વગેરે તમામ ઘટકો સમાવિષ્ટ હોય છે."
  },
  {
    "q": "HTML ફૉર્મની રચના કરવા માટે કયા ટૅગનો ઉપયોગ થાય છે?",
    "opts": [
      "<form>...</form>",
      "<frm>...</frm>",
      "<input>...</input>",
      "<htmlform>...</htmlform>"
    ],
    "ans": 0,
    "h": "ફૉર્મ ઘટકનો અમલ <form>...</form> ટૅગથી થાય છે."
  },
  {
    "q": "<form> ઘટક મુખ્યત્વે કઈ બે લાક્ષણિકતાઓનો ઉપયોગ કરે છે?",
    "opts": [
      "action અને method",
      "name અને value",
      "rows અને cols",
      "type અને size"
    ],
    "ans": 0,
    "h": "ફૉર્મમાં action અને method બે મુખ્ય લાક્ષણિકતાઓ છે."
  },
  {
    "q": "ફૉર્મ સબમિટ કરતી વખતે તેની વિગતો કયા સ્થાને મોકલવી છે, તે કઈ લાક્ષણિકતા દર્શાવે છે?",
    "opts": [
      "action",
      "method",
      "submit",
      "input"
    ],
    "ans": 0,
    "h": "action લાક્ષણિકતા કિંમત તરીકે ફાઈલનું નામ સ્વીકારે છે."
  },
  {
    "q": "ફૉર્મની વિગતો મોકલતી વખતે HTTP પદ્ધતિ સ્પષ્ટ કરવા કઈ લાક્ષણિકતા વપરાય છે?",
    "opts": [
      "method",
      "action",
      "submit",
      "send"
    ],
    "ans": 0,
    "h": "method લાક્ષણિકતા GET અને POST કિંમત સ્વીકારે છે."
  },
  {
    "q": "method લાક્ષણિકતાની પૂર્વનિર્ધારિત (Default) કિંમત કઈ છે?",
    "opts": [
      "GET",
      "POST",
      "PUT",
      "SET"
    ],
    "ans": 0,
    "h": "method ન દર્શાવો તો બ્રાઉઝર પૂર્વનિર્ધારિત રીતે GET વાપરે છે."
  },
  {
    "q": "કઈ પદ્ધતિ ફૉર્મની વિગતો URL ના અંતમાં ઉમેરીને સર્વરને મોકલે છે?",
    "opts": [
      "GET",
      "POST",
      "SET",
      "PUT"
    ],
    "ans": 0,
    "h": "GET પદ્ધતિ એક સમયે માત્ર મર્યાદિત માહિતી મોકલી શકે છે."
  },
  {
    "q": "કઈ પદ્ધતિમાં વિગતોને HTTP ટ્રાન્ઝેક્શન દ્વારા બ્લૉક સ્વરૂપે મોકલવામાં આવે છે?",
    "opts": [
      "POST",
      "GET",
      "SET",
      "PUT"
    ],
    "ans": 0,
    "h": "POST માં વિગતોની લંબાઈ બાબતે કોઈ મર્યાદા નથી."
  },
  {
    "q": "ફૉર્મમાં રેડિયો-બટન, ટેક્સ્ટબૉક્સ અને ચેકબૉક્સ જેવાં ફિલ્ડ ઉમેરવા કયો ટૅગ વપરાય છે?",
    "opts": [
      "<input>",
      "<field>",
      "<box>",
      "<select>"
    ],
    "ans": 0,
    "h": "નિવેશ-ઘટકો <input> ટૅગથી ઉમેરાય છે."
  },
  {
    "q": "ફૉર્મમાં નિર્માણ કરવાના ફિલ્ડનો પ્રકાર કઈ લાક્ષણિકતાથી સ્પષ્ટ થાય છે?",
    "opts": [
      "type",
      "name",
      "value",
      "input"
    ],
    "ans": 0,
    "h": "દા.ત. type='radio', type='checkbox', type='text'."
  },
  {
    "q": "ફૉર્મમાં ફિલ્ડને પૂર્વનિર્ધારિત કિંમત સાથે દર્શાવવા કઈ લાક્ષણિકતા વપરાય છે?",
    "opts": [
      "value",
      "type",
      "name",
      "text"
    ],
    "ans": 0,
    "h": "value લાક્ષણિકતા ફિલ્ડની પ્રારંભિક કિંમત નક્કી કરે છે."
  },
  {
    "q": "વિકલ્પોના જૂથમાંથી એક સમયે માત્ર એક જ વિકલ્પ પસંદ કરવા શું વપરાય છે?",
    "opts": [
      "Radio button",
      "Checkbox",
      "Textbox",
      "Submit"
    ],
    "ans": 0,
    "h": "દા.ત. Gender માટે રેડિયો-બટન વપરાય છે."
  },
  {
    "q": "વિકલ્પોના જૂથમાંથી એકસાથે એકથી વધુ વિકલ્પો પસંદ કરવા શું વપરાય છે?",
    "opts": [
      "Checkbox",
      "Radio button",
      "Password",
      "Reset"
    ],
    "ans": 0,
    "h": "દા.ત. Hobby માટે ચેકબૉક્સ વપરાય છે."
  },
  {
    "q": "કયા ફિલ્ડમાં ઉમેરેલા અક્ષરો અવાચ્ય સ્વરૂપમાં રૂપાંતરિત થઈ જાય છે?",
    "opts": [
      "Password",
      "Text",
      "Hidden",
      "Textarea"
    ],
    "ans": 0,
    "h": "Password ફિલ્ડ સુરક્ષા માટે અક્ષરો છુપાવે છે."
  },
  {
    "q": "ફૉર્મમાં દાખલ કરેલી વિગતો દૂર કરી પૂર્વનિર્ધારિત કિંમતો લાવવા કયું બટન વપરાય છે?",
    "opts": [
      "Reset",
      "Submit",
      "Clear",
      "Cancel"
    ],
    "ans": 0,
    "h": "Reset બટન ફૉર્મને મૂળ સ્થિતિમાં લાવે છે."
  },
  {
    "q": "એકથી વધુ લીટીનું લખાણ નિવેશ કરવા માટે કયો ઘટક વપરાય છે?",
    "opts": [
      "Textarea",
      "Input",
      "Select",
      "Option"
    ],
    "ans": 0,
    "h": "નોંધ કે સરનામાં માટે <textarea> વપરાય છે."
  },
  {
    "q": "ટેક્સ્ટ-એરિયામાં સ્ક્રોલ કર્યા વિના દેખાતી હરોળોની સંખ્યા કઈ લાક્ષણિકતાથી નક્કી થાય છે?",
    "opts": [
      "rows",
      "cols",
      "size",
      "height"
    ],
    "ans": 0,
    "h": "rows લાક્ષણિકતા ઊભી લીટીઓની સંખ્યા નક્કી કરે છે."
  },
  {
    "q": "ટેક્સ્ટ-એરિયામાં સ્ક્રોલ કર્યા વિના દેખાતા સ્તંભની સંખ્યા કઈ લાક્ષણિકતાથી નક્કી થાય છે?",
    "opts": [
      "cols",
      "rows",
      "width",
      "length"
    ],
    "ans": 0,
    "h": "cols લાક્ષણિકતા આડા સ્તંભ/અક્ષરો નક્કી કરે છે."
  },
  {
    "q": "ફૉર્મમાં ડ્રૉપડાઉન યાદી કે મેનુની રચના કરવા કયો ઘટક વપરાય છે?",
    "opts": [
      "Select",
      "Input",
      "Textarea",
      "Form"
    ],
    "ans": 0,
    "h": "<select>...</select> થી ડ્રૉપડાઉન મેનુ બને છે."
  },
  {
    "q": "ડ્રૉપડાઉન મેનુમાં દર્શાવવામાં આવનાર કિંમતો ઉમેરવા કયો ટૅગ વપરાય છે?",
    "opts": [
      "<option>",
      "<item>",
      "<choice>",
      "<list>"
    ],
    "ans": 0,
    "h": "<select> ની અંદર <option> ટૅગ વપરાય છે."
  },
  {
    "q": "IDE નું પૂરું નામ શું છે?",
    "opts": [
      "Integrated Development Environment",
      "Internet Design Editor",
      "Internal Data Engine",
      "Integrated Design Editor"
    ],
    "ans": 0,
    "h": "IDE પ્રોગ્રામરને સૉફ્ટવેર વિકાસની સંપૂર્ણ સુવિધા આપે છે."
  },
  {
    "q": "નીચેનામાંથી કયું નિઃશુલ્ક અને ઓપનસોર્સ વેબવિકાસ IDE છે?",
    "opts": [
      "KompoZer",
      "HTML",
      "SciTE",
      "Base"
    ],
    "ans": 0,
    "h": "KompoZer, Eclipse, JBuilder અને Netbeans ઓપનસોર્સ IDE છે."
  },
  {
    "q": "કમ્પોઝર કઈ વેબસાઇટ પરથી ડાઉનલોડ કરી શકાય છે?",
    "opts": [
      "www.KompoZer.net",
      "www.kompozer.com",
      "www.gseb.org",
      "www.html.net"
    ],
    "ans": 0,
    "h": "સત્તાવાર વેબસાઇટ http://www.KompoZer.net છે."
  },
  {
    "q": "WYSIWYG નું પૂરું નામ શું છે?",
    "opts": [
      "What You See Is What You Get",
      "When You See Is When You Get",
      "What You See Is When You Get",
      "When You See Is What You Get"
    ],
    "ans": 0,
    "h": "કમ્પોઝર WYSIWYG વેબપેજ એડિટર પૂરું પાડે છે."
  },
  {
    "q": "કમ્પોઝરમાં કઈ સુવિધા સ્થાનિક અને દૂરસ્થિત સર્વરની ફાઈલોનો ઝડપી ઉપયોગ આપે છે?",
    "opts": [
      "Site Manager",
      "Format Toolbar",
      "Status Bar",
      "Rulers"
    ],
    "ans": 0,
    "h": "Site Manager ડાબી બાજુના વિભાગમાં હોય છે."
  },
  {
    "q": "સાઈટ-મૅનેજર વિભાગને બંધ કરવા કઈ શોર્ટકટ કી વપરાય છે?",
    "opts": [
      "F9",
      "F7",
      "F8",
      "F10"
    ],
    "ans": 0,
    "h": "Close બટન અથવા F9 કીથી Site Manager બંધ થાય છે."
  },
  {
    "q": "કમ્પોઝરમાં Edit Mode ટૂલબાર પર કેટલા મોડ હોય છે?",
    "opts": [
      "3 (Normal, HTML Tags, Preview)",
      "2",
      "4",
      "5"
    ],
    "ans": 0,
    "h": "Normal, HTML Tags અને Preview એમ ત્રણ મોડ હોય છે."
  },
  {
    "q": "કયા વ્યૂમાં તમામ HTML ટૅગની શરૂઆત પીળા રંગના નિશાનથી દર્શાવવામાં આવે છે?",
    "opts": [
      "HTML Tags",
      "Normal",
      "Preview",
      "Source"
    ],
    "ans": 0,
    "h": "HTML Tags વ્યૂમાં પીળા ચિહ્ન પર ક્લિક કરવાથી ઘટક હાઈલાઈટ થાય છે."
  },
  {
    "q": "કયા મોડમાં સ્ક્રિપ્ટ અને લિંકનો અમલ કરવામાં આવતો નથી?",
    "opts": [
      "Preview",
      "Normal",
      "HTML Tags",
      "Design"
    ],
    "ans": 0,
    "h": "Preview મોડ માત્ર પાનાનો દેખાવ દર્શાવે છે."
  },
  {
    "q": "વર્તમાન ઘટકના HTML સૉર્સને ડિઝાઇન સાથે જોવા કયો ટૅબ વપરાય છે?",
    "opts": [
      "Split",
      "Design",
      "Source",
      "Preview"
    ],
    "ans": 0,
    "h": "Design, Split અને Source ત્રણ ટૅબ હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં નવી ફાઇલ બનાવવા કયા મેનૂ વિકલ્પ પર ક્લિક થાય છે?",
    "opts": [
      "File → New",
      "Edit → New",
      "Insert → New",
      "View → New"
    ],
    "ans": 0,
    "h": "File → New થી Create a new document ડાયલોગબૉક્સ ખૂલે છે."
  },
  {
    "q": "હાલમાં જ ખોલવામાં આવી હોય તેવી ફાઇલ ફરી ખોલવા કયો વિકલ્પ વપરાય છે?",
    "opts": [
      "File → Recent Pages",
      "File → Last",
      "Edit → Recent",
      "View → History"
    ],
    "ans": 0,
    "h": "File → Recent Pages માં તાજેતરની ફાઇલોની યાદી મળે છે."
  },
  {
    "q": "કમ્પોઝરમાં નવું ફૉર્મ બનાવવા માટે કયો મેનૂ પાથ છે?",
    "opts": [
      "Insert → Form → Define Form",
      "Format → Form",
      "Tools → Form",
      "View → Form"
    ],
    "ans": 0,
    "h": "Insert → Form → Define Form થી Form Properties ડાયલોગબૉક્સ ખૂલે છે."
  },
  {
    "q": "કમ્પોઝરમાં ફૉર્મની સીમારેખા કેવી દેખાય છે?",
    "opts": [
      "આછા ભૂરા રંગની ટપકાંવાળી",
      "લાલ રંગની ઘાટી",
      "લીલા રંગની",
      "કાળી સળંગ"
    ],
    "ans": 0,
    "h": "સામાન્ય દેખાવમાં ફૉર્મ આછા ભૂરા રંગની તૂટક સીમારેખામાં દેખાય છે."
  },
  {
    "q": "ફૉર્મમાં લેબલ ઉમેરવા માટે કયો મેનૂ પાથ વપરાય છે?",
    "opts": [
      "Insert → Form → Define Label",
      "Insert → Label",
      "Format → Label",
      "Tools → Label"
    ],
    "ans": 0,
    "h": "Define Label થી ફૉર્મમાં લખાણનું લેબલ ઉમેરી શકાય છે."
  },
  {
    "q": "ફૉર્મમાં ટેક્સ્ટફિલ્ડ કે બટન ઉમેરવા કયો મેનૂ વિકલ્પ વપરાય છે?",
    "opts": [
      "Insert → Form → Form Field",
      "Insert → Box",
      "Format → Field",
      "Table → Field"
    ],
    "ans": 0,
    "h": "Form Field Properties માંથી Text, Radio, Checkbox, Submit પસંદ થાય છે."
  },
  {
    "q": "જરૂરી વિગતો ઉમેરતાં પહેલાં ફિલ્ડમાં દેખાતું લખાણ કયા બૉક્સમાં લખાય છે?",
    "opts": [
      "Initial Value",
      "Field Name",
      "Read Only",
      "Title"
    ],
    "ans": 0,
    "h": "દા.ત. E-mail ફિલ્ડમાં Initial Value તરીકે abc@xyz.com."
  },
  {
    "q": "કમ્પોઝરમાં ફાઇલ પ્રથમ વખત સેવ કરતી વખતે કયું ડાયલોગબૉક્સ સૌપ્રથમ ખૂલે છે?",
    "opts": [
      "Page Title",
      "Save As",
      "Open",
      "Form Properties"
    ],
    "ans": 0,
    "h": "સૌપ્રથમ Page Title પૂછે છે, જે બ્રાઉઝરના ટાઈટલબારમાં દેખાય છે."
  },
  {
    "q": "વેબસાઈટનું URL ટાઈપ કરવાથી ખૂલતા હોમપેજનો કયા નામે સંગ્રહ કરવો જોઈએ?",
    "opts": [
      "index.html",
      "home.html",
      "first.html",
      "main.html"
    ],
    "ans": 0,
    "h": "વેબસર્વર પૂર્વનિર્ધારિત રીતે index.html ફાઈલ ખોલે છે."
  },
  {
    "q": "રેડિયો-બટન જૂથમાં તમામ શક્ય જવાબો માટે કયું નામ એકસમાન હોવું જોઈએ?",
    "opts": [
      "Group Name",
      "Field Value",
      "Page Title",
      "Action URL"
    ],
    "ans": 0,
    "h": "દા.ત. Male અને Female બંને માટે Group Name 'gender' રાખવામાં આવે છે."
  },
  {
    "q": "રેડિયો-બટનના Group Name માં શું સમાવી શકાતું નથી?",
    "opts": [
      "જગ્યા (Space)",
      "અંગ્રેજી અક્ષર",
      "નાના અક્ષર",
      "અંક"
    ],
    "ans": 0,
    "h": "Group Name માં space આપી શકાતી નથી."
  },
  {
    "q": "ફૉર્મ ખૂલે ત્યારે રેડિયો-બટનને પહેલેથી પસંદ કરેલું રાખવા કયો વિકલ્પ વપરાય છે?",
    "opts": [
      "Initially Selected",
      "Read Only",
      "Disabled",
      "Auto Check"
    ],
    "ans": 0,
    "h": "ચેકબૉક્સ માટે Initially Checked વિકલ્પ હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં ટેક્સ્ટ-એરિયા ઉમેરવા માટે કયો મેનૂ પાથ છે?",
    "opts": [
      "Insert → Form → Text Area",
      "Format → Text Area",
      "Tools → Text Area",
      "View → Text Area"
    ],
    "ans": 0,
    "h": "Text Area Properties માં Rows, Columns અને Initial Text આપી શકાય છે."
  },
  {
    "q": "ડ્રૉપડાઉન મેનુ ઉમેરવા કમ્પોઝરમાં કયો વિકલ્પ પસંદ કરાય છે?",
    "opts": [
      "Insert → Form → Selection List",
      "Insert → Dropdown",
      "Format → List",
      "Tools → Menu"
    ],
    "ans": 0,
    "h": "Selection List Properties માં Add Option થી વિકલ્પો ઉમેરાય છે."
  },
  {
    "q": "વેબપેજનો બૅકગ્રાઉન્ડ રંગ બદલવા કયો મેનૂ પાથ વપરાય છે?",
    "opts": [
      "Format → Page Colors and Background",
      "Edit → Background",
      "Insert → Color",
      "View → Theme"
    ],
    "ans": 0,
    "h": "તેમાં Use Custom Colors પસંદ કરી Background રંગ બદલી શકાય છે."
  },
  {
    "q": "કોઈ પણ ટૂલબારની ગોઠવણી બદલવા તેના પર રાઈટ ક્લિક કરી કયો વિકલ્પ પસંદ કરાય છે?",
    "opts": [
      "Customize Toolbar",
      "Edit Toolbar",
      "Reset Toolbar",
      "Format Bar"
    ],
    "ans": 0,
    "h": "Customize Toolbar થી ટૂલબાર મનપસંદ રીતે ગોઠવી શકાય છે."
  },
  {
    "q": "કમ્પોઝરમાં CSS દ્વારા સ્ટાઈલને સમર્થન આપવામાં આવે છે તેનું પૂરું નામ શું છે?",
    "opts": [
      "Cascading Style Sheet",
      "Color Style System",
      "Computer Style Sheet",
      "Creative Style Sheet"
    ],
    "ans": 0,
    "h": "CSS વેબપેજના ઘટકોની શૈલી નક્કી કરે છે."
  },
  {
    "q": "પાનાંમાં કોઈ પણ વસ્તુ પર ક્લિક કરતાં તેનું માળખું ક્યાં દર્શાવવામાં આવે છે?",
    "opts": [
      "Status bar",
      "Menu bar",
      "Title bar",
      "Rulers"
    ],
    "ans": 0,
    "h": "વિન્ડોના નીચેના ભાગમાં આવેલા સ્ટેટસબારમાં ટેગનું માળખું દેખાય છે."
  },
  {
    "q": "કમ્પોઝરમાં વેબપેજને પ્રકાશિત (Publish) કરવાનું બટન કયા ટૂલબાર પર હોય છે?",
    "opts": [
      "Composition Toolbar",
      "Format Toolbar 1",
      "Format Toolbar 2",
      "Edit Mode Toolbar"
    ],
    "ans": 0,
    "h": "New, Open, Save અને Publish બટન Composition Toolbar પર હોય છે."
  },
  {
    "q": "ઇન્ટરનેટ પર મેઇલ-એકાઉન્ટ ખોલવા કે નોંધણી કરાવવા માટે શાની જરૂર પડે છે?",
    "opts": [
      "HTML ફૉર્મ",
      "ઓડિયો ફાઇલ",
      "કેલ્ક્યુલેટર",
      "સ્પ્રેડશીટ"
    ],
    "ans": 0,
    "h": "નોંધણી માટે અંગત વિગતો ફૉર્મમાં ભરવાની જરૂર પડે છે."
  },
  {
    "q": "ફૉર્મમાં દાખલ કરેલી વિગતોની યથાર્થતા ચકાસવા માટે કોનો ઉપયોગ થાય છે?",
    "opts": [
      "ફૉર્મના ઘટકો",
      "પેન્ટ",
      "મીડિયા પ્લેયર",
      "ફોટો એડિટર"
    ],
    "ans": 0,
    "h": "ફૉર્મના ઘટકો વિગતો દાખલ કરવા અને યથાર્થતા ચકાસવા વપરાય છે."
  },
  {
    "q": "નીચેનામાંથી કયો ફૉર્મનો ઘટક નથી?",
    "opts": [
      "Form",
      "Input",
      "Text Area",
      "Image Map"
    ],
    "ans": 3,
    "h": "પાઠ્યપુસ્તક મુજબ Form, Input, Text Area, Select અને Option મુખ્ય ઘટકો છે."
  },
  {
    "q": "<form action='register.html' method='post'> માં 'register.html' શું છે?",
    "opts": [
      "ફાઇલનું નામ",
      "મેથડ",
      "બટનનું નામ",
      "પાસવર્ડ"
    ],
    "ans": 0,
    "h": "action લાક્ષણિકતા કિંમત તરીકે ફાઇલનું નામ સ્વીકારે છે."
  },
  {
    "q": "જ્યારે ઉપયોગકર્તા સબમિટ બટન પર ક્લિક કરે ત્યારે કઈ ફાઇલ ખોલવામાં આવે છે?",
    "opts": [
      "action માં આપેલી ફાઇલ",
      "index.html",
      "homepage.html",
      "method ફાઇલ"
    ],
    "ans": 0,
    "h": "action લાક્ષણિકતામાં દર્શાવેલ ફાઇલ પર વિગતો મોકલાય છે."
  },
  {
    "q": "GET પદ્ધતિ ફૉર્મમાંથી વિગતો મેળવીને તેને ક્યાં ઉમેરી સર્વરને મોકલે છે?",
    "opts": [
      "URL ના અંતમાં",
      "URL ની શરૂઆતમાં",
      "હેડર બ્લૉકમાં",
      "ફાઇલના અંતમાં"
    ],
    "ans": 0,
    "h": "GET પદ્ધતિ ડેટાને URL ના અંતમાં જોડીને મોકલે છે."
  },
  {
    "q": "GET પદ્ધતિની મુખ્ય મર્યાદા કઈ છે?",
    "opts": [
      "મર્યાદિત માહિતી જ મોકલી શકાય",
      "તે ખૂબ ધીમી છે",
      "તે કામ કરતી નથી",
      "ફક્ત ચિત્રો મોકલે છે"
    ],
    "ans": 0,
    "h": "GET એક સમયે માત્ર મર્યાદિત માહિતી મોકલવાની અનુમતિ આપે છે."
  },
  {
    "q": "POST પદ્ધતિમાં વિગતોને કેવી રીતે મોકલવામાં આવે છે?",
    "opts": [
      "HTTP ટ્રાન્ઝેક્શન દ્વારા બ્લૉક સ્વરૂપે",
      "URL ના અંતમાં",
      "ઈ-મેઈલ દ્વારા",
      "SMS દ્વારા"
    ],
    "ans": 0,
    "h": "POST વિગતોને વિનંતીમાં બ્લૉક સ્વરૂપે સમાવીને મોકલે છે."
  },
  {
    "q": "કઈ પદ્ધતિમાં વિગતોની લંબાઈ બાબતે કોઈ મર્યાદા હોતી નથી?",
    "opts": [
      "POST",
      "GET",
      "SET",
      "PUT"
    ],
    "ans": 0,
    "h": "POST પદ્ધતિ મોટા પ્રમાણમાં ડેટા મોકલવા યોગ્ય છે."
  },
  {
    "q": "<input> ટૅગને કેવી રીતે લખી શકાય છે?",
    "opts": [
      "<input> અથવા <input>...</input>",
      "ફક્ત </input>",
      "<in>...</in>",
      "<inp>"
    ],
    "ans": 0,
    "h": "આ ઘટક બંને રીતે અમલમાં મૂકી શકાય છે."
  },
  {
    "q": "<input> ટૅગની કઈ લાક્ષણિકતા ફૉર્મમાં આવેલા ફિલ્ડને નામ આપવા વપરાય છે?",
    "opts": [
      "name",
      "type",
      "value",
      "size"
    ],
    "ans": 0,
    "h": "name લાક્ષણિકતા ફિલ્ડની ઓળખ માટે નામ આપે છે."
  },
  {
    "q": "એકસાથે એકથી વધુ ચેકબૉક્સની પસંદગી શક્ય છે?",
    "opts": [
      "હા",
      "ના",
      "ફક્ત બે જ",
      "ક્યારેક જ"
    ],
    "ans": 0,
    "h": "ચેકબૉક્સનો ઉપયોગ એકથી વધુ વિકલ્પો પસંદ કરવા માટે થાય છે."
  },
  {
    "q": "રેડિયો-બટનના જૂથમાંથી એક સમયે કેટલા બટન પસંદ કરી શકાય છે?",
    "opts": [
      "માત્ર કોઈ પણ એક",
      "બધા જ",
      "ઓછામાં ઓછા બે",
      "ત્રણ"
    ],
    "ans": 0,
    "h": "રેડિયો-બટન એક જ વિકલ્પ પસંદ કરવા માટે વપરાય છે."
  },
  {
    "q": "ટેક્સ્ટ-ફિલ્ડમાં ઉપયોગકર્તા કેવી વિગતો ઉમેરી શકે છે?",
    "opts": [
      "ઈચ્છિત કોઈ પણ વિગતો",
      "ફક્ત અંકો",
      "ફક્ત અક્ષરો",
      "ફક્ત ચિહ્નો"
    ],
    "ans": 0,
    "h": "<input type='text'> માં કોઈ પણ લખાણ લખી શકાય છે."
  },
  {
    "q": "નીચેનામાંથી કયો <input> ટૅગ પાસવર્ડ ફિલ્ડની રચના કરે છે?",
    "opts": [
      "<input type='password' name='var'>",
      "<input type='secret'>",
      "<input type='hidden'>",
      "<input type='pass'>"
    ],
    "ans": 0,
    "h": "type='password' થી પાસવર્ડ ફિલ્ડ બને છે."
  },
  {
    "q": "નીચેનામાંથી કયો <input> ટૅગ સબમિટ બટન બનાવે છે?",
    "opts": [
      "<input type='submit' value='label'>",
      "<input type='send'>",
      "<input type='button'>",
      "<input type='ok'>"
    ],
    "ans": 0,
    "h": "submit બટન પર ક્લિક કરવાથી ફૉર્મ action ફાઇલ પર જાય છે."
  },
  {
    "q": "નીચેનામાંથી કયો <input> ટૅગ રિસેટ બટન બનાવે છે?",
    "opts": [
      "<input type='reset' value='label'>",
      "<input type='clear'>",
      "<input type='erase'>",
      "<input type='cancel'>"
    ],
    "ans": 0,
    "h": "reset બટન ફૉર્મની વિગતો દૂર કરી પૂર્વનિર્ધારિત કિંમતો દર્શાવે છે."
  },
  {
    "q": "ટેક્સ્ટ-એરિયા ઘટકનો અમલ કરવા કયો ટૅગ વપરાય છે?",
    "opts": [
      "<textarea>...</textarea>",
      "<text>...</text>",
      "<area>...</area>",
      "<textbox>...</textbox>"
    ],
    "ans": 0,
    "h": "એકથી વધુ લીટીના લખાણ માટે <textarea> વપરાય છે."
  },
  {
    "q": "ટેક્સ્ટ-એરિયામાં કેટલા અક્ષરો ઉમેરી શકાય છે?",
    "opts": [
      "અમર્યાદિત",
      "માત્ર 50",
      "માત્ર 100",
      "માત્ર 255"
    ],
    "ans": 0,
    "h": "<textarea> માં અમર્યાદિત અક્ષરો ઉમેરી શકાય છે."
  },
  {
    "q": "નોંધ (Comment), અહેવાલ (report) કે લાંબી સમજૂતી ઉમેરવા કયો ઘટક યોગ્ય છે?",
    "opts": [
      "Textarea",
      "Text",
      "Password",
      "Radio"
    ],
    "ans": 0,
    "h": "લાંબા લખાણ માટે Textarea વપરાય છે."
  },
  {
    "q": "કોડલિસ્ટિંગ 1.1 માં <BODY bgcolor='lightblue'> નો ઉપયોગ શું છે?",
    "opts": [
      "બૅકગ્રાઉન્ડનો રંગ આછો વાદળી કરવા",
      "ફોન્ટનો રંગ બદલવા",
      "બોર્ડરનો રંગ બદલવા",
      "ટાઇટલ બદલવા"
    ],
    "ans": 0,
    "h": "bgcolor લાક્ષણિકતા વેબપેજનો બૅકગ્રાઉન્ડ રંગ નક્કી કરે છે."
  },
  {
    "q": "કોડલિસ્ટિંગ 1.1 માં ખાલી જગ્યા (space) છોડવા માટે કયા કોડનો ઉપયોગ થયો છે?",
    "opts": [
      "&nbsp;",
      "<br>",
      "<sp>",
      "space()"
    ],
    "ans": 0,
    "h": "&nbsp; નો અર્થ Non-Breaking Space થાય છે."
  },
  {
    "q": "HTML માં રેડિયો-બટનને પહેલેથી પસંદ થયેલું રાખવા કઈ લાક્ષણિકતા વપરાય છે?",
    "opts": [
      "CHECKED",
      "SELECTED",
      "DEFAULT",
      "ACTIVE"
    ],
    "ans": 0,
    "h": "<input type='radio' ... CHECKED> થી તે પહેલેથી પસંદ થયેલું દેખાય છે."
  },
  {
    "q": "HTML માં <option> ટૅગને પહેલેથી પસંદ થયેલો રાખવા કઈ લાક્ષણિકતા વપરાય છે?",
    "opts": [
      "selected",
      "checked",
      "active",
      "on"
    ],
    "ans": 0,
    "h": "<option selected>Rajkot</option> થી Rajkot પસંદ થયેલું દેખાશે."
  },
  {
    "q": "HTML ટૅગનો ઉપયોગ કરીને જાતે ફૉર્મ બનાવવું કેવી પ્રક્રિયા છે?",
    "opts": [
      "કંટાળાજનક",
      "ખૂબ સરળ",
      "સૌથી ઝડપી",
      "અશક્ય"
    ],
    "ans": 0,
    "h": "તેથી જ IDE નો ઉપયોગ કરવો સરળ રીત છે."
  },
  {
    "q": "GUI નું પૂરું નામ શું છે?",
    "opts": [
      "Graphical User Interface",
      "General User Interface",
      "Graphical Utility Input",
      "Global User Internet"
    ],
    "ans": 0,
    "h": "IDE આપણને GUI પૂરું પાડે છે."
  },
  {
    "q": "નીચેનામાંથી કઈ સુવિધા IDE દ્વારા પૂરી પાડવામાં આવે છે?",
    "opts": [
      "GUI, કોડ-એડિટર, કંપાઈલર/ઈન્ટરપ્રિટર, ડીબગર",
      "ફક્ત નોટપેડ",
      "ફક્ત કેલ્ક્યુલેટર",
      "ફક્ત બ્રાઉઝર"
    ],
    "ans": 0,
    "h": "IDE સૉફ્ટવેર વિકાસ માટેની સંપૂર્ણ સુવિધા આપે છે."
  },
  {
    "q": "નીચેનામાંથી કયું ઓપનસોર્સ IDE નું ઉદાહરણ છે?",
    "opts": [
      "આપેલ તમામ (KompoZer, Eclipse, Netbeans)",
      "માત્ર MS Word",
      "માત્ર Paint",
      "માત્ર Excel"
    ],
    "ans": 0,
    "h": "KompoZer, Eclipse, JBuilder અને Netbeans ઓપનસોર્સ IDE છે."
  },
  {
    "q": "કમ્પોઝર એ કેવા પ્રકારની સિસ્ટમ છે?",
    "opts": [
      "વેબ-ઓથરિંગ સિસ્ટમ",
      "ઓપરેટિંગ સિસ્ટમ",
      "ડેટાબેઝ સિસ્ટમ",
      "એન્ટિવાયરસ"
    ],
    "ans": 0,
    "h": "તે વેબપેજના વિકાસ અને વેબફાઈલના વહીવટનું સંચાલન કરે છે."
  },
  {
    "q": "કમ્પોઝરમાં જુદા-જુદા ટૂલબાર દર્શાવવા કયા મેનૂનો ઉપયોગ થાય છે?",
    "opts": [
      "View → Show/Hide",
      "File → View",
      "Edit → Toolbar",
      "Tools → Show"
    ],
    "ans": 0,
    "h": "View → Show/Hide માંથી ટૂલબાર ચાલુ/બંધ કરી શકાય છે."
  },
  {
    "q": "કમ્પોઝરના મેનુબારમાં કેટલા મુખ્ય મેનુ આવેલા છે?",
    "opts": [
      "8",
      "5",
      "4",
      "10"
    ],
    "ans": 0,
    "h": "File, Edit, View, Insert, Format, Table, Tools અને Help એમ 8 મેનુ છે."
  },
  {
    "q": "નીચેનામાંથી કયો વિકલ્પ કમ્પોઝરના મેનુબારમાં આવેલો નથી?",
    "opts": [
      "Form",
      "Insert",
      "Format",
      "Table"
    ],
    "ans": 0,
    "h": "Form મેનુબારમાં નથી, તે Insert મેનુની અંદર આવે છે."
  },
  {
    "q": "નવી ફાઈલ બનાવવા, ખોલવા, સંગ્રહ કરવા તથા પ્રકાશિત કરવા કયો ટૂલબાર વપરાય છે?",
    "opts": [
      "Composition Toolbar",
      "Format Toolbar 1",
      "Format Toolbar 2",
      "Status bar"
    ],
    "ans": 0,
    "h": "આ મુખ્ય ફાઇલ કાર્યો Composition Toolbar પર હોય છે."
  },
  {
    "q": "લખાણની ગોઠવણી કરવા, નિશાની (bullet) અને અનુક્રમ (numbering) ઉમેરવા શું વપરાય છે?",
    "opts": [
      "Format Toolbar 1 અને 2",
      "Composition Toolbar",
      "Edit Mode Toolbar",
      "Site Manager"
    ],
    "ans": 0,
    "h": "ફૉર્મેટિંગ કાર્યો માટે Format Toolbar 1 અને 2 વપરાય છે."
  },
  {
    "q": "સાઈટમાં અથવા એકથી વધુ સાઈટ વચ્ચેના નેવિગેશન માટે કયું સક્ષમ સાધન છે?",
    "opts": [
      "Site Manager",
      "DOM Explorer",
      "Rulers",
      "Status Bar"
    ],
    "ans": 0,
    "h": "Site Manager ડાબી બાજુએ આવેલું હોય છે."
  },
  {
    "q": "નવું વેબપેજ બનાવતી વખતે Page pane માં તે કયા નામે દર્શાવવામાં આવે છે?",
    "opts": [
      "Untitled",
      "New1",
      "Blank",
      "Page1"
    ],
    "ans": 0,
    "h": "સેવ કર્યા પહેલાં તે Untitled (નામ વગરનું) દેખાય છે."
  },
  {
    "q": "Edit mode ટૂલબાર વિન્ડોના કયા ભાગમાં આવેલો હોય છે?",
    "opts": [
      "નીચેની બાજુ જમણે",
      "ઉપરની બાજુ ડાબે",
      "મધ્યમાં",
      "સાઈટ મેનેજરમાં"
    ],
    "ans": 0,
    "h": "તેમાં Normal, HTML Tags અને Preview મોડ હોય છે."
  },
  {
    "q": "કયા મોડમાં કોષ્ટક (table) ની સીમારેખા દર્શાવવામાં આવે છે?",
    "opts": [
      "Normal",
      "Preview",
      "Source",
      "Print"
    ],
    "ans": 0,
    "h": "Normal વ્યૂ Preview જેવો જ છે પણ તેમાં કોષ્ટકની સીમારેખા દેખાય છે."
  },
  {
    "q": "HTML Tags વ્યૂમાં પીળા રંગના નિશાન પર ક્લિક કરવાથી શું થાય છે?",
    "opts": [
      "ઘટકનો સમગ્ર વિભાગ પસંદ થઈ હાઈલાઈટ થાય છે",
      "ઘટક ડીલીટ થાય છે",
      "કોડ છુપાઈ જાય છે",
      "ફાઇલ સેવ થાય છે"
    ],
    "ans": 0,
    "h": "HTML થી પરિચિત ઉપયોગકર્તા માટે તે ખૂબ મદદરૂપ છે."
  },
  {
    "q": "Design, Split અને Source ટૅબ પેજપેનની કઈ બાજુએ દર્શાવવામાં આવ્યા છે?",
    "opts": [
      "નીચે ડાબી બાજુ",
      "ઉપર જમણી બાજુ",
      "સાઈટ મેનેજરની ઉપર",
      "મેનુબારમાં"
    ],
    "ans": 0,
    "h": "તે વેબપેજને ત્રણ અલગ રીતે જોવાની સુવિધા આપે છે."
  },
  {
    "q": "વેબપેજની રૂપરેખા તૈયાર કરવા માટે કયા વિભાગ (tab) નો ઉપયોગ થાય છે?",
    "opts": [
      "Design",
      "Split",
      "Source",
      "Preview"
    ],
    "ans": 0,
    "h": "Design વિભાગમાં વિઝ્યુઅલી પેજ ડિઝાઇન થાય છે."
  },
  {
    "q": "HTML કોડની તમામ વિગતો સુધારવા માટે કયો વિભાગ (tab) વપરાય છે?",
    "opts": [
      "Source",
      "Design",
      "Normal",
      "Split"
    ],
    "ans": 0,
    "h": "Source વિભાગમાં સંપૂર્ણ HTML કોડ દેખાય છે."
  },
  {
    "q": "File → New કરવાથી કયા શીર્ષક સાથે ડાયલોગબૉક્સ ખૂલે છે?",
    "opts": [
      "Create a new document or template",
      "New File",
      "Open Page",
      "Blank Page"
    ],
    "ans": 0,
    "h": "તેમાંથી 'A blank document' પસંદ કરવામાં આવે છે."
  },
  {
    "q": "નવું વેબપેજ નવી ટૅબમાં બનાવવા 'Create in' ડ્રૉપડાઉન મેનુમાંથી શું પસંદ કરાય છે?",
    "opts": [
      "New Tab",
      "New Window",
      "Same Tab",
      "Popup"
    ],
    "ans": 0,
    "h": "New Tab પસંદ કરવાથી નવા વિભાગમાં વેબપેજ બને છે."
  },
  {
    "q": "કમ્પોઝરમાં હયાત ફાઈલ ખોલવા કયા મેનૂ વિકલ્પનો ઉપયોગ થાય છે?",
    "opts": [
      "File → Open",
      "Edit → Open",
      "Insert → File",
      "Tools → Open"
    ],
    "ans": 0,
    "h": "Composition ટૂલબાર પરના Open આઈકનથી પણ ખુલે છે."
  },
  {
    "q": "Form Properties ડાયલોગબૉક્સમાં અતિરિક્ત વિકલ્પો જોવા શેના પર ક્લિક કરાય છે?",
    "opts": [
      "More Properties",
      "Advanced Edit",
      "Show All",
      "Options"
    ],
    "ans": 0,
    "h": "More Properties પર ક્લિક કરવાથી વધારાના વિકલ્પો ખૂલે છે."
  },
  {
    "q": "Form Properties ડાયલોગબૉક્સમાં કઈ ત્રણ મુખ્ય વિગતો આપવી પડે છે?",
    "opts": [
      "Form Name, Action URL, Method",
      "Name, Type, Value",
      "Rows, Cols, Text",
      "Title, Color, Size"
    ],
    "ans": 0,
    "h": "ફૉર્મનું નામ, Action URL અને Method (GET/POST)."
  },
  {
    "q": "ફૉર્મમાં Text Field ઉમેર્યા બાદ Field Name ખાલી હોય અને OK કરીએ તો શું થાય?",
    "opts": [
      "OK બટન નિષ્ક્રિય હોય અથવા નામ આપવું પડે",
      "આપોઆપ સેવ થાય",
      "કમ્પોઝર બંધ થાય",
      "ફૉર્મ ડીલીટ થાય"
    ],
    "ans": 0,
    "h": "ફિલ્ડને ઓળખવા Field Name આપવું જરૂરી છે."
  },
  {
    "q": "લેબલ ફિલ્ડમાંથી બહાર આવવા માટે શું કરવું પડે છે?",
    "opts": [
      "ફિલ્ડ સિવાયના અન્ય કોઈ પણ સ્થાને ક્લિક કરવું",
      "Ctrl+Q દબાવવું",
      "ફાઈલ બંધ કરવી",
      "Delete કી દબાવવી"
    ],
    "ans": 0,
    "h": "બહાર ક્લિક કરવાથી લેબલ ટાઈપિંગ પૂરું થાય છે."
  },
  {
    "q": "Form Field Properties માં ફિલ્ડનું કદ અને મહત્તમ લંબાઈ જોવા શું ક્લિક કરાય?",
    "opts": [
      "More Properties",
      "Read Only",
      "Cancel",
      "Field Type"
    ],
    "ans": 0,
    "h": "More Properties થી વધારાના ગુણધર્મો દેખાય છે."
  },
  {
    "q": "Form Field Properties માં 'Read Only' ચેકબોક્સનો ઉપયોગ શું છે?",
    "opts": [
      "ઉપયોગકર્તા કિંમત બદલી ન શકે",
      "ફિલ્ડ છુપાઈ જાય",
      "ફિલ્ડ મોટું થાય",
      "અક્ષરો ઘાટા થાય"
    ],
    "ans": 0,
    "h": "Read Only ફિલ્ડને ફક્ત વાંચી શકાય છે."
  },
  {
    "q": "સબમિટ બટન બનાવતી વખતે Field Type ડ્રૉપડાઉનમાંથી શું પસંદ કરાય?",
    "opts": [
      "Submit Button",
      "Reset Button",
      "Button",
      "Text"
    ],
    "ans": 0,
    "h": "Field Name અને Field Value માં 'Submit' લખવામાં આવે છે."
  },
  {
    "q": "પાઠ્યપુસ્તક મુજબ Page Title ક્યાં ઉપયોગી થાય છે?",
    "opts": [
      "વિન્ડો ટાઈટલ અને બુકમાર્ક્સમાં પાનાંની ઓળખ માટે",
      "ફૉર્મની અંદર",
      "સ્ટેટસ બારમાં",
      "ફાઇલ ડીલીટ કરવા"
    ],
    "ans": 0,
    "h": "Page Title બ્રાઉઝરના ટાઈટલબાર અને બુકમાર્ક્સમાં દેખાય છે."
  },
  {
    "q": "એકથી વધુ વેબપેજની રચના કરી હોય ત્યારે Page Title તરીકે શું આપવું જોઈએ?",
    "opts": [
      "વેબસાઈટનું નામ",
      "ફક્ત નંબર",
      "ખાલી રાખવું",
      "પાથનું નામ"
    ],
    "ans": 0,
    "h": "જેથી બધા પેજ પર વેબસાઈટની ઓળખ જળવાઈ રહે."
  },
  {
    "q": "કમ્પોઝરમાં HTML ફાઇલનો સંગ્રહ કયા અનુલંબન (extension) સાથે કરવો જોઈએ?",
    "opts": [
      ".html અથવા .htm",
      ".doc અથવા .docx",
      ".txt",
      ".pdf"
    ],
    "ans": 0,
    "h": "વેબપેજ માટે .html કે .htm એક્સ્ટેન્શન વપરાય છે."
  },
  {
    "q": "Registration Form માં 'Heading 1' કયા ટૂલબારમાંથી પસંદ કરવામાં આવે છે?",
    "opts": [
      "Format Toolbar 1",
      "Format Toolbar 2",
      "Composition Toolbar",
      "Edit Mode Toolbar"
    ],
    "ans": 0,
    "h": "Format Toolbar 1 માંથી Body Text/Heading 1 પસંદ થાય છે."
  },
  {
    "q": "Registration Form માં 'Center Align' આઈકોન કયા ટૂલબારમાં હોય છે?",
    "opts": [
      "Format Toolbar 2",
      "Composition Toolbar",
      "Site Manager",
      "Status Bar"
    ],
    "ans": 0,
    "h": "ગોઠવણી (alignment) ના આઈકોન Format Toolbar 2 માં હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં ચેકબૉક્સને શરૂઆતમાં પસંદ થયેલું રાખવા કયો વિકલ્પ વપરાય છે?",
    "opts": [
      "Initially Checked",
      "Initially Selected",
      "Read Only",
      "Disabled"
    ],
    "ans": 0,
    "h": "રેડિયો માટે Initially Selected અને ચેકબૉક્સ માટે Initially Checked."
  },
  {
    "q": "Hobby ફિલ્ડના તમામ ચેકબૉક્સમાં શું સમાન રાખવામાં આવે છે?",
    "opts": [
      "Field Name",
      "Field Value",
      "Label",
      "Size"
    ],
    "ans": 0,
    "h": "બધા ચેકબૉક્સનું Field Name 'hobby' સમાન રખાય છે."
  },
  {
    "q": "Text Area Properties ડાયલોગબૉક્સમાં શરૂઆતનું લખાણ કયા ફિલ્ડમાં લખાય છે?",
    "opts": [
      "Initial Text",
      "Initial Value",
      "Default Text",
      "Start Text"
    ],
    "ans": 0,
    "h": "દા.ત. 'Insert Address Here' Initial Text માં લખાય છે."
  },
  {
    "q": "Text Area Properties માં 'Wrap Mode' ની પૂર્વનિર્ધારિત કિંમત કઈ હોય છે?",
    "opts": [
      "Default",
      "Soft",
      "Hard",
      "Off"
    ],
    "ans": 0,
    "h": "આકૃતિ 1.23 મુજબ Wrap Mode: Default હોય છે."
  },
  {
    "q": "Text Area Properties માં 'Tab Index' અને 'Access Key' શેમાં હોય છે?",
    "opts": [
      "More Properties / Fewer Properties",
      "Field Name",
      "Rows",
      "Columns"
    ],
    "ans": 0,
    "h": "More Properties પર ક્લિક કરવાથી આ વિકલ્પો દેખાય છે."
  },
  {
    "q": "Selection List Properties ડાયલોગબૉક્સમાં નવો વિકલ્પ ઉમેરવા કયું બટન વપરાય?",
    "opts": [
      "Add Option",
      "Add Group",
      "Remove",
      "Move Up"
    ],
    "ans": 0,
    "h": "Add Option થી Ahmedabad, Baroda, Rajkot, Surat ઉમેરાય છે."
  },
  {
    "q": "Selection List Properties માં વિકલ્પનો ક્રમ ઉપર/નીચે કરવા કયા બટન છે?",
    "opts": [
      "Move Up / Move Down",
      "Sort",
      "Drag",
      "Shift"
    ],
    "ans": 0,
    "h": "આ બટનોથી લિસ્ટના વિકલ્પોનો ક્રમ બદલી શકાય છે."
  },
  {
    "q": "Selection List Properties માં કોઈ વિકલ્પ દૂર કરવા કયું બટન વપરાય છે?",
    "opts": [
      "Remove",
      "Clear",
      "Undo",
      "Erase"
    ],
    "ans": 0,
    "h": "Remove બટન પસંદ કરેલો વિકલ્પ કાઢી નાખે છે."
  },
  {
    "q": "Selection List માં કોઈ વિકલ્પ નિષ્ક્રિય રાખવા કયું ચેકબોક્સ છે?",
    "opts": [
      "Disabled",
      "Read Only",
      "Hidden",
      "Locked"
    ],
    "ans": 0,
    "h": "Disabled વિકલ્પ પસંદ કરવાથી તે વિકલ્પ પસંદ ન કરી શકાય."
  },
  {
    "q": "Page Colors and Background ડાયલોગબૉક્સમાં કયો રેડિયો બટન પસંદ કરાય છે?",
    "opts": [
      "Use custom colors",
      "Reader's default colors",
      "Auto colors",
      "None"
    ],
    "ans": 0,
    "h": "Use custom colors પસંદ કરી પોતાનો રંગ આપી શકાય છે."
  },
  {
    "q": "Page Colors and Background માં કયા લખાણના રંગો બદલી શકાય છે?",
    "opts": [
      "Normal, Link, Active link, Visited link",
      "માત્ર Normal text",
      "માત્ર Link text",
      "માત્ર Heading"
    ],
    "ans": 0,
    "h": "ચારેય પ્રકારના ટેક્સ્ટ અને Background રંગ બદલી શકાય છે."
  },
  {
    "q": "વેબપેજના બૅકગ્રાઉન્ડમાં ચિત્ર મૂકવા કયો વિકલ્પ વપરાય છે?",
    "opts": [
      "Background Image",
      "Insert Photo",
      "Wall Paper",
      "Cover"
    ],
    "ans": 0,
    "h": "Page Colors and Background ડાયલોગબૉક્સમાં Background Image હોય છે."
  },
  {
    "q": "Block Background Color ડાયલોગબૉક્સમાં રંગનું હેક્ઝાડેસિમલ મૂલ્ય ક્યાં દેખાય છે?",
    "opts": [
      "Hex બૉક્સમાં (દા.ત. #CCCCCC)",
      "Hue બૉક્સમાં",
      "Red બૉક્સમાં",
      "Name બૉક્સમાં"
    ],
    "ans": 0,
    "h": "દા.ત. #CCCCCC આછા રાખોડી રંગનો Hex કોડ છે."
  },
  {
    "q": "Block Background Color માં કયા ત્રણ મૂળભૂત રંગોના મૂલ્યો આપી શકાય?",
    "opts": [
      "Red, Green, Blue",
      "Yellow, Pink, Black",
      "Cyan, Magenta, White",
      "Orange, Purple, Grey"
    ],
    "ans": 0,
    "h": "RGB (Red, Green, Blue) 0 થી 255 સુધી."
  },
  {
    "q": "કમ્પોઝરમાં તાજેતરમાં પસંદ કરેલો રંગ ફરીથી વાપરવા કયું બટન હોય છે?",
    "opts": [
      "Last-picked color",
      "Previous color",
      "Undo color",
      "Auto color"
    ],
    "ans": 0,
    "h": "Last-picked color બટનથી છેલ્લો રંગ તરત મળી જાય છે."
  },
  {
    "q": "Block Background Color માં પારદર્શક બૅકગ્રાઉન્ડ માટે કયું ચેકબોક્સ છે?",
    "opts": [
      "Transparent",
      "Clear",
      "Empty",
      "None"
    ],
    "ans": 0,
    "h": "Transparent પસંદ કરવાથી બૅકગ્રાઉન્ડ પારદર્શક બને છે."
  },
  {
    "q": "કમ્પોઝરમાં વેબપેજનો દેખાવ સીધો બ્રાઉઝરમાં જોવા Composition Toolbar પર શું હોય છે?",
    "opts": [
      "Browse બટન",
      "Preview બટન",
      "Run બટન",
      "Open બટન"
    ],
    "ans": 0,
    "h": "Browse બટનથી વેબપેજ સીધું બ્રાઉઝરમાં ખૂલે છે."
  },
  {
    "q": "ફૉર્મનો ઉપયોગ શા માટે થાય છે?",
    "opts": [
      "વેબ પર વિગતો સ્વીકારવા",
      "ફક્ત ગેમ રમવા",
      "વિડિયો જોવા",
      "પ્રિન્ટ કાઢવા"
    ],
    "ans": 0,
    "h": "ઉપયોગકર્તા પાસેથી અંગત માહિતી, પ્રતિસાદ, મોજણી વગેરે મેળવવા."
  },
  {
    "q": "કમ્પોઝરમાં 'Strict DTD' વિકલ્પ કયા ડાયલોગબૉક્સમાં જોવા મળે છે?",
    "opts": [
      "Create a new document or template",
      "Save Page As",
      "Page Title",
      "Form Properties"
    ],
    "ans": 0,
    "h": "File → New કરતી વખતે Create a XHTML document સાથે Strict DTD દેખાય છે."
  },
  {
    "q": "કમ્પોઝરમાં ટેમ્પ્લેટ આધારિત નવો દસ્તાવેજ બનાવવા કયો વિકલ્પ છે?",
    "opts": [
      "A new document based on a template",
      "A blank document",
      "A blank template",
      "Open recent"
    ],
    "ans": 0,
    "h": "આ વિકલ્પથી URL અથવા સ્થાનિક ટેમ્પ્લેટ પસંદ કરી શકાય છે."
  },
  {
    "q": "કમ્પોઝરમાં ખાલી ટેમ્પ્લેટ બનાવવા માટે કયો રેડિયો બટન વપરાય છે?",
    "opts": [
      "A blank template",
      "A blank document",
      "New Tab",
      "Create"
    ],
    "ans": 0,
    "h": "Create a new document or template ડાયલોગબૉક્સમાં ત્રણ રેડિયો બટન હોય છે."
  },
  {
    "q": "કમ્પોઝરના Site Manager માં કયું ડ્રૉપડાઉન બધી ફાઈલો દર્શાવે છે?",
    "opts": [
      "View: All files",
      "Sort: Name",
      "Show: HTML",
      "Filter: All"
    ],
    "ans": 0,
    "h": "Site Manager માં View ડ્રૉપડાઉનમાંથી All files પસંદ થાય છે."
  },
  {
    "q": "કમ્પોઝરની વિન્ડોમાં FTP કન્સોલ (FTP console) ક્યાં જોવા મળે છે?",
    "opts": [
      "Site Manager ની નીચે",
      "મેનુબારની ઉપર",
      "Edit Mode Toolbar ની બાજુમાં",
      "Page Tab ની ઉપર"
    ],
    "ans": 0,
    "h": "ડાબી બાજુ Site Manager ની નીચે FTP console અને DOM Explorer હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં HTML ઘટકોનું માળખું દર્શાવતું 'DOM Explorer' ક્યાં આવેલું હોય છે?",
    "opts": [
      "ડાબી બાજુ નીચે",
      "જમણી બાજુ ઉપર",
      "મેનુબારમાં",
      "ટાઇટલબારમાં"
    ],
    "ans": 0,
    "h": "DOM Explorer વેબપેજના ઘટકોનું પદાનુક્રમ દર્શાવે છે."
  },
  {
    "q": "કમ્પોઝરમાં માપપટ્ટી (Rulers) દર્શાવવા કે છુપાવવા કયો મેનૂ પાથ છે?",
    "opts": [
      "View → Show/Hide → Rulers",
      "Format → Rulers",
      "Tools → Rulers",
      "Insert → Rulers"
    ],
    "ans": 0,
    "h": "View → Show/Hide માં Rulers અને Site Manager નો સમાવેશ થાય છે."
  },
  {
    "q": "કમ્પોઝરમાં Status bar પર ફૉર્મની અંદર લેબલ પસંદ હોય તો શું દેખાય છે?",
    "opts": [
      "<html> <body> <form> <label>",
      "ફક્ત <label>",
      "ફક્ત <form>",
      "ફાઇલનું નામ"
    ],
    "ans": 0,
    "h": "સ્ટેટસબારમાં પસંદ કરેલા ઘટક સુધીનો સંપૂર્ણ ટૅગ પાથ દેખાય છે."
  },
  {
    "q": "કમ્પોઝરમાં ફૉર્મમાં 'Text' ઇનપુટ ફિલ્ડ ઉમેરતી વખતે તેની બોર્ડર કયા રંગની દેખાય છે?",
    "opts": [
      "લાલ (Red)",
      "લીલી",
      "વાદળી",
      "કાળી"
    ],
    "ans": 0,
    "h": "આકૃતિ 1.9 મુજબ નોર્મલ વ્યૂમાં ટેક્સ્ટફિલ્ડની આસપાસ લાલ બોર્ડર દેખાય છે."
  },
  {
    "q": "કમ્પોઝરમાં ફૉર્મમાં કામ કરવા માટે વધુ જગ્યા બનાવવા કઈ કી દબાવવામાં આવે છે?",
    "opts": [
      "Enter કી",
      "Shift કી",
      "Esc કી",
      "Tab કી"
    ],
    "ans": 0,
    "h": "એકથી વધુ વાર Enter કી દબાવી ફૉર્મમાં જગ્યા બનાવાય છે."
  },
  {
    "q": "કમ્પોઝરમાં Text Area Properties ડાયલોગબૉક્સ ખોલવા કયો મેનૂ પાથ છે?",
    "opts": [
      "Insert → Form → Text Area",
      "Insert → Text",
      "Format → Area",
      "Table → Text Area"
    ],
    "ans": 0,
    "h": "Form મેનૂમાંથી Text Area પસંદ કરવાથી Text Area Properties ખૂલે છે."
  },
  {
    "q": "કમ્પોઝરમાં ટેક્સ્ટ-એરિયાને ફૉર્મમાં મોટું કરવા માટે 'Rows' ની કિંમત વધારીએ તો શું થાય?",
    "opts": [
      "તેની ઊંચાઈ (હરોળોની સંખ્યા) વધે",
      "તેની પહોળાઈ વધે",
      "ફોન્ટ મોટા થાય",
      "બોર્ડર જાડી થાય"
    ],
    "ans": 0,
    "h": "Rows હરોળોની સંખ્યા એટલે કે ઊંચાઈ નક્કી કરે છે."
  },
  {
    "q": "કમ્પોઝરમાં ટેક્સ્ટ-એરિયાની પહોળાઈ વધારવા કઈ કિંમત વધારવી પડે?",
    "opts": [
      "Columns (cols)",
      "Rows",
      "Tab Index",
      "Access Key"
    ],
    "ans": 0,
    "h": "Columns સ્તંભની સંખ્યા એટલે કે પહોળાઈ નક્કી કરે છે."
  },
  {
    "q": "HTML માં <textarea name='txtAddress' rows='5' cols='70'> નો અર્થ શું છે?",
    "opts": [
      "5 હરોળ અને 70 સ્તંભ",
      "70 હરોળ અને 5 સ્તંભ",
      "5 અક્ષર",
      "70 લીટી"
    ],
    "ans": 0,
    "h": "rows='5' ઊભી લીટી અને cols='70' આડા સ્તંભ દર્શાવે છે."
  },
  {
    "q": "Selection List Properties ડાયલોગબૉક્સમાં 'Add Group' બટનનો ઉપયોગ શું છે?",
    "opts": [
      "વિકલ્પોનું જૂથ બનાવવા",
      "નવો વિકલ્પ ઉમેરવા",
      "વિકલ્પ દૂર કરવા",
      "ક્રમ બદલવા"
    ],
    "ans": 0,
    "h": "Add Group થી ઓપ્શન ગ્રુપ (optgroup) ઉમેરી શકાય છે."
  },
  {
    "q": "Selection List Properties માં મુખ્યત્વે કયા ત્રણ સ્તંભ (columns) દેખાય છે?",
    "opts": [
      "Text, Value, Selected",
      "Name, Type, Size",
      "Row, Col, Text",
      "ID, Class, Value"
    ],
    "ans": 0,
    "h": "આકૃતિ 1.24 અને 1.25 મુજબ Text, Value અને Selected સ્તંભ હોય છે."
  },
  {
    "q": "Selection List માં કોઈ વિકલ્પ 'Initially Selected' હોય તો 'Selected' સ્તંભમાં શું દેખાય છે?",
    "opts": [
      "ખરાની નિશાની (✓)",
      "YES",
      "ON",
      "OK"
    ],
    "ans": 0,
    "h": "આકૃતિ 1.25 માં Rajkot ની સામે ✓ (ટીક) નિશાની દેખાય છે."
  },
  {
    "q": "Form Properties ડાયલોગબૉક્સમાં 'Advanced Edit...' બટનનો ઉપયોગ શું છે?",
    "opts": [
      "HTML લાક્ષણિકતાઓ, ઇનલાઇન સ્ટાઇલ અને JS ઇવેન્ટ્સ ઉમેરવા",
      "ફાઇલ સેવ કરવા",
      "રંગ બદલવા",
      "ફાઇલ બંધ કરવા"
    ],
    "ans": 0,
    "h": "Advanced Property Editor ડાયલોગબૉક્સ ખોલવા તે વપરાય છે."
  },
  {
    "q": "Form Field Properties ડાયલોગબૉક્સમાં નીચેનામાંથી કયો વિકલ્પ 'Field Type' માં નથી હોતો?",
    "opts": [
      "Image Map",
      "Text",
      "Password",
      "Check Box"
    ],
    "ans": 0,
    "h": "Text, Password, Check Box, Radio Button, Submit, Reset, File, Hidden, Image, Button."
  },
  {
    "q": "HTML ફૉર્મમાં લખાણની બાજુમાં જ બીજું ફિલ્ડ રાખવા માટે કોડલિસ્ટિંગ 1.1 માં શેનો ઉપયોગ થયો છે?",
    "opts": [
      "<TABLE> ટૅગ",
      "<LIST> ટૅગ",
      "<DIV> ટૅગ",
      "<SPAN> ટૅગ"
    ],
    "ans": 0,
    "h": "કોડલિસ્ટિંગ 1.1 માં ફૉર્મના ઘટકોને ગોઠવવા <TABLE> નો ઉપયોગ કર્યો છે."
  },
  {
    "q": "કોડલિસ્ટિંગ 1.1 માં <TABLE BORDER='0'> નો અર્થ શું છે?",
    "opts": [
      "કોષ્ટકની સીમારેખા દેખાશે નહીં",
      "કોષ્ટકની સીમારેખા ઘાટી થશે",
      "કોષ્ટક અદ્રશ્ય થશે",
      "બૅકગ્રાઉન્ડ સફેદ થશે"
    ],
    "ans": 0,
    "h": "BORDER='0' રાખવાથી ટેબલની બોર્ડર છુપાઈ જાય છે."
  },
  {
    "q": "કોડલિસ્ટિંગ 1.1 માં 'Registration Form' શીર્ષકને વચ્ચે લાવવા કયો ટૅગ વપરાયો છે?",
    "opts": [
      "<center>",
      "<middle>",
      "<align>",
      "<mid>"
    ],
    "ans": 0,
    "h": "<h1><center>Registration Form</center></h1>."
  },
  {
    "q": "કમ્પોઝરમાં HTML ફાઇલની અંદર 'Source' વ્યૂમાં કયું DOCTYPE લખાયેલું જોવા મળે છે?",
    "opts": [
      "HTML 4.01 Transitional / Strict",
      "HTML 2.0",
      "XHTML 5.0",
      "CSS 3.0"
    ],
    "ans": 0,
    "h": "કમ્પોઝર HTML 4.01 Strict/Transitional DOCTYPE વાપરે છે."
  },
  {
    "q": "કમ્પોઝરમાં વેબપેજમાં અક્ષરોને ઘાટા (Bold) કરવા Format Toolbar 2 પર કયું બટન હોય છે?",
    "opts": [
      "B",
      "I",
      "U",
      "A"
    ],
    "ans": 0,
    "h": "B (Bold), I (Italic), U (Underline) Format Toolbar 2 પર હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં ફૉન્ટનું કદ મોટું કે નાનું કરવા કયા આઈકોન હોય છે?",
    "opts": [
      "A+ અને A-",
      "B અને I",
      "1 અને 2",
      "+ અને -"
    ],
    "ans": 0,
    "h": "Format Toolbar 2 પર Larger/Smaller font size માટે A આઈકોન હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં ચિત્ર (Image) ઉમેરવાનું બટન કયા ટૂલબાર પર હોય છે?",
    "opts": [
      "Composition Toolbar",
      "Format Toolbar 1",
      "Format Toolbar 2",
      "Edit Mode Toolbar"
    ],
    "ans": 0,
    "h": "Anchor, Link, Image, Table, Form બટનો Composition Toolbar પર હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં Anchor, Link અને Table ઉમેરવાના બટનો કયા ટૂલબાર પર હોય છે?",
    "opts": [
      "Composition Toolbar",
      "Format Toolbar 1",
      "Status Bar",
      "Site Manager"
    ],
    "ans": 0,
    "h": "આ મુખ્ય ઇન્સર્ટ આઈકોન્સ Composition Toolbar પર હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં ફૉર્મ ઉમેરવાનું 'Form' બટન કયા ટૂલબાર પર હોય છે?",
    "opts": [
      "Composition Toolbar",
      "Format Toolbar 1",
      "Format Toolbar 2",
      "Status Bar"
    ],
    "ans": 0,
    "h": "Composition Toolbar પર Form આઈકોન પરથી સીધું ફૉર્મ ઉમેરી શકાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Cascade' (CSS) બટન કયા ટૂલબાર પર હોય છે?",
    "opts": [
      "Composition Toolbar",
      "Format Toolbar 1",
      "Format Toolbar 2",
      "Edit Mode Toolbar"
    ],
    "ans": 0,
    "h": "Composition Toolbar પર CSS આઈકોન આવેલો હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Undo' અને 'Redo' બટનો કયા ટૂલબાર પર જોવા મળે છે?",
    "opts": [
      "Composition Toolbar",
      "Format Toolbar 1",
      "Format Toolbar 2",
      "Status Bar"
    ],
    "ans": 0,
    "h": "Browse પછી Undo અને Redo બટનો Composition Toolbar પર હોય છે."
  },
  {
    "q": "Page Colors and Background ડાયલોગબૉક્સમાં 'URL is relative to page location' ક્યારે સક્રિય થાય?",
    "opts": [
      "Background Image પસંદ કરીએ ત્યારે",
      "રંગ પસંદ કરીએ ત્યારે",
      "OK ક્લિક કરીએ ત્યારે",
      "હંમેશાં"
    ],
    "ans": 0,
    "h": "જ્યારે બૅકગ્રાઉન્ડમાં ઇમેજ ફાઇલ ઉમેરીએ ત્યારે તે સક્રિય થાય છે."
  },
  {
    "q": "Block Background Color માં 'Hue', 'Saturation' અને 'Brightness' શાના મૂલ્યો છે?",
    "opts": [
      "રંગની ગોઠવણી (HSB)",
      "ફોન્ટના કદના",
      "બોર્ડરના",
      "કોષ્ટકના"
    ],
    "ans": 0,
    "h": "HSB અને RGB બંને રીતે રંગ પસંદ કરી શકાય છે."
  },
  {
    "q": "કમ્પોઝરમાં સફેદ રંગનો Hex કોડ કયો હોય છે?",
    "opts": [
      "#FFFFFF",
      "#000000",
      "#CCCCCC",
      "#FF0000"
    ],
    "ans": 0,
    "h": "R=255, G=255, B=255 એટલે #FFFFFF (સફેદ)."
  },
  {
    "q": "કમ્પોઝરમાં કાળા રંગનો Hex કોડ કયો હોય છે?",
    "opts": [
      "#000000",
      "#FFFFFF",
      "#CCCCCC",
      "#00FF00"
    ],
    "ans": 0,
    "h": "R=0, G=0, B=0 એટલે #000000 (કાળો)."
  },
  {
    "q": "Save Page As ડાયલોગબૉક્સમાં નવું ફોલ્ડર બનાવવા કયું બટન હોય છે?",
    "opts": [
      "Create Folder",
      "New Dir",
      "Add Folder",
      "Make Folder"
    ],
    "ans": 0,
    "h": "આકૃતિ 1.15 મુજબ જમણી બાજુ ઉપર Create Folder બટન હોય છે."
  },
  {
    "q": "Save Page As ડાયલોગબૉક્સમાં નીચે જમણી બાજુ ફાઇલ પ્રકાર તરીકે શું દેખાય છે?",
    "opts": [
      "HTML Files",
      "Text Files",
      "All Docs",
      "PDF Files"
    ],
    "ans": 0,
    "h": "આકૃતિ 1.15 મુજબ HTML Files પસંદ થયેલું હોય છે."
  },
  {
    "q": "Form Properties ડાયલોગબૉક્સમાં 'Method' ની બાજુમાં શું આવેલું હોય છે?",
    "opts": [
      "ડ્રૉપડાઉન મેનુ (GET/POST)",
      "ચેકબૉક્સ",
      "રેડિયો-બટન",
      "ટેક્સ્ટ-એરિયા"
    ],
    "ans": 0,
    "h": "Method ડ્રૉપડાઉનમાંથી GET અથવા POST પસંદ થાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Define Label' કર્યા પછી કર્સર ક્યાં ગોઠવવું પડે છે?",
    "opts": [
      "ફૉર્મમાં જ્યાં લેબલ ઉમેરવું હોય ત્યાં",
      "મેનુબારમાં",
      "સાઈટ મેનેજરમાં",
      "ફૉર્મની બહાર"
    ],
    "ans": 0,
    "h": "લેબલનું સ્થાન નક્કી કરી ત્યાં લખાણ ટાઈપ કરાય છે."
  },
  {
    "q": "કમ્પોઝરમાં ફૉર્મની અંદર 'Middle Name' અને 'Last Name' ઉમેરવા કયો ફિલ્ડ પ્રકાર વપરાય?",
    "opts": [
      "Text",
      "Password",
      "Radio Button",
      "Check Box"
    ],
    "ans": 0,
    "h": "નામ માટે Text પ્રકારનું ઇનપુટ ફિલ્ડ વપરાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Gender' માટે Male અને Female બંને રેડિયો-બટન વચ્ચે શું અલગ હોય છે?",
    "opts": [
      "Field Value",
      "Group Name",
      "Field Type",
      "Form Name"
    ],
    "ans": 0,
    "h": "Group Name 'gender' સમાન હોય છે પણ Field Value 'male' અને 'female' અલગ હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Hobby' માટે Singing, Dancing, Reading ચેકબૉક્સમાં શું અલગ હોય છે?",
    "opts": [
      "Field Value",
      "Field Name",
      "Field Type",
      "Form Name"
    ],
    "ans": 0,
    "h": "Field Name 'hobby' સમાન હોય છે, Field Value અલગ-અલગ હોય છે."
  },
  {
    "q": "HTML ફૉર્મમાં 'Submit' અને 'Reset' બટન બનાવવા કયો ટૅગ વપરાય છે?",
    "opts": [
      "<input>",
      "<form>",
      "<select>",
      "<textarea>"
    ],
    "ans": 0,
    "h": "type='submit' અને type='reset' થી બટન બને છે."
  },
  {
    "q": "HTML માં 'type=text' ને બદલે ભૂલથી 'type=textbox' લખીએ તો બ્રાઉઝર તેને કેવું ગણે છે?",
    "opts": [
      "Text ફિલ્ડ જ ગણે છે",
      "ભૂલ આપે છે",
      "બટન બનાવે છે",
      "પાસવર્ડ બનાવે છે"
    ],
    "ans": 0,
    "h": "બ્રાઉઝર અજાણ્યા type ને પૂર્વનિર્ધારિત રીતે text ફિલ્ડ તરીકે દર્શાવે છે."
  },
  {
    "q": "HTML માં <form> ની અંદર <form> મૂકી શકાય?",
    "opts": [
      "ના",
      "હા",
      "ફક્ત બે",
      "ક્યારેક"
    ],
    "ans": 0,
    "h": "એક ફૉર્મની અંદર બીજું ફૉર્મ (nested form) માન્ય નથી."
  },
  {
    "q": "કમ્પોઝર કયા પ્રકારનું સૉફ્ટવેર લાઇસન્સ ધરાવે છે?",
    "opts": [
      "નિઃશુલ્ક અને ઓપનસોર્સ",
      "માલિકીહક (Proprietary)",
      "ટ્રાયલ વર્ઝન",
      "પેઇડ"
    ],
    "ans": 0,
    "h": "કમ્પોઝર મુક્તપણે ડાઉનલોડ કરી વાપરી શકાય તેવું ઓપનસોર્સ સૉફ્ટવેર છે."
  },
  {
    "q": "કમ્પોઝરનું મુખ્ય કાર્ય શું છે?",
    "opts": [
      "વેબસાઇટ/વેબપેજની રચના અને વહીવટ",
      "વિડિયો એડિટિંગ",
      "3D એનિમેશન",
      "સ્પ્રેડશીટ ગણતરી"
    ],
    "ans": 0,
    "h": "તે એક સંપૂર્ણ વેબ-ઓથરિંગ સિસ્ટમ છે."
  },
  {
    "q": "કમ્પોઝરમાં દૂરસ્થિત સર્વર પર ફાઇલો અપલોડ કરવા કઈ સુવિધા મદદ કરે છે?",
    "opts": [
      "Site Manager / Publish",
      "Format Toolbar",
      "Rulers",
      "Edit Mode"
    ],
    "ans": 0,
    "h": "કમ્પોઝરથી વેબપેજ અને સંલગ્ન ફાઈલો સર્વર પર અપલોડ થઈ શકે છે."
  },
  {
    "q": "HTML ફૉર્મમાં 'checkbox' ની જગ્યાએ 'radio' વાપરીએ તો શું ફેર પડે?",
    "opts": [
      "એક સમયે માત્ર એક જ વિકલ્પ પસંદ કરી શકાય",
      "બધા વિકલ્પો પસંદ થાય",
      "લખાણ છુપાઈ જાય",
      "બટન બની જાય"
    ],
    "ans": 0,
    "h": "રેડિયો-બટન એકલ પસંદગી (single choice) માટે છે."
  },
  {
    "q": "HTML ફૉર્મમાં 'text' ની જગ્યાએ 'password' વાપરીએ તો શું ફેર પડે?",
    "opts": [
      "ટાઈપ કરેલા અક્ષરો અવાચ્ય સ્વરૂપે દેખાય",
      "લખાણ મોટું થાય",
      "બહુ લીટીનું બૉક્સ બને",
      "બટન બની જાય"
    ],
    "ans": 0,
    "h": "પાસવર્ડ ફિલ્ડમાં સુરક્ષા માટે અક્ષરો દેખાતા નથી."
  },
  {
    "q": "HTML ફૉર્મમાં <input type='reset' value='Clear'> માં બટન પર શું લખેલું દેખાશે?",
    "opts": [
      "Clear",
      "Reset",
      "Submit",
      "OK"
    ],
    "ans": 0,
    "h": "value લાક્ષણિકતા બટન પર દેખાતું લખાણ નક્કી કરે છે."
  },
  {
    "q": "HTML ફૉર્મમાં <input type='submit' value='Send Data'> માં બટન પર શું દેખાશે?",
    "opts": [
      "Send Data",
      "Submit",
      "Send",
      "Data"
    ],
    "ans": 0,
    "h": "value ની કિંમત બટનના લેબલ તરીકે દેખાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Initial Value' બૉક્સ ખાલી રાખીએ તો ટેક્સ્ટફિલ્ડ કેવું દેખાય છે?",
    "opts": [
      "ખાલી (Blank)",
      "Null",
      "Zero",
      "None"
    ],
    "ans": 0,
    "h": "શરૂઆતનું લખાણ ન આપો તો બૉક્સ ખાલી રહે છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Preview' મોડ અને વેબબ્રાઉઝર વચ્ચે મુખ્ય તફાવત શું છે?",
    "opts": [
      "Preview માં સિસ્ક્રપ્ટ અને લિંકનો અમલ થતો નથી",
      "Preview માં રંગ દેખાતા નથી",
      "Preview માં ફૉર્મ દેખાતું નથી",
      "કોઈ તફાવત નથી"
    ],
    "ans": 0,
    "h": "Preview મોડ માત્ર દ્રશ્ય દેખાવ બતાવે છે, સ્ક્રિપ્ટ/લિંક ચલાવતો નથી."
  },
  {
    "q": "કમ્પોઝરમાં કયો ટૂલબાર લખાણના ફૉન્ટનો પ્રકાર (દા.ત. Variable Width) બદલવા વપરાય છે?",
    "opts": [
      "Format Toolbar 2",
      "Format Toolbar 1",
      "Composition Toolbar",
      "Edit Mode Toolbar"
    ],
    "ans": 0,
    "h": "Format Toolbar 2 પર ફૉન્ટ, સાઇઝ, B, I, U, Alignment હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં Bullet અને Numbering લિસ્ટના આઈકોન કયા ટૂલબાર પર હોય છે?",
    "opts": [
      "Format Toolbar 1",
      "Format Toolbar 2",
      "Composition Toolbar",
      "Status Bar"
    ],
    "ans": 0,
    "h": "Format Toolbar 1 પર હેડિંગ, બુલેટ, નંબરિંગ અને ઇન્ડેન્ટ હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Highlight' અથવા ટેક્સ્ટ કલર બદલવાનું બટન કયા ટૂલબાર પર હોય છે?",
    "opts": [
      "Format Toolbar 2",
      "Format Toolbar 1",
      "Composition Toolbar",
      "Edit Mode Toolbar"
    ],
    "ans": 0,
    "h": "Variable Width ની બાજુમાં ટેક્સ્ટ અને બૅકગ્રાઉન્ડ કલર આઈકોન હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Table' ઉમેરવાનું બટન કયા ટૂલબાર પર હોય છે?",
    "opts": [
      "Composition Toolbar",
      "Format Toolbar 1",
      "Format Toolbar 2",
      "Status Bar"
    ],
    "ans": 0,
    "h": "Insert → Table ઉપરાંત Composition Toolbar પરથી પણ ટેબલ ઉમેરાય છે."
  },
  {
    "q": "પાઠ્યપુસ્તક પ્રકરણ 1 ના સ્વાધ્યાય મુજબ નીચેનામાંથી કયો વિકલ્પ 'ફૉર્મ' ની વ્યાખ્યા આપે છે?",
    "opts": [
      "વિવિધ પ્રકારના નિવેશ એકત્રિત કરવા માટેનો સંગ્રાહક",
      "વેબપેજનો રંગ",
      "ફક્ત ચિત્રોની યાદી",
      "ઓપરેટિંગ સિસ્ટમ"
    ],
    "ans": 0,
    "h": "ફૉર્મ એ ઉપયોગકર્તા પાસેથી નિવેશ એકત્રિત કરવા માટેનો સંગ્રાહક છે."
  },
  {
    "q": "પાઠ્યપુસ્તક પ્રકરણ 1 માં 'પ્રાયોગિક સ્વાધ્યાય' માં કયા ફૉર્મ બનાવવાનું કહ્યું છે?",
    "opts": [
      "વિદ્યાર્થીની અંગત વિગતો, પ્રતિસાદ, પ્રવાસ સમીક્ષા",
      "માત્ર કેલ્ક્યુલેટર",
      "માત્ર લોગ-ઇન",
      "માત્ર પેમેન્ટ"
    ],
    "ans": 0,
    "h": "પાના નં. 24 પર આ ત્રણ પ્રાયોગિક સ્વાધ્યાય આપેલા છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Page Title' ડાયલોગબૉક્સમાં Cancel દબાવીએ તો શું થાય?",
    "opts": [
      "ફાઇલ સેવ કરવાની પ્રક્રિયા રદ થાય",
      "ફાઇલ સેવ થઈ જાય",
      "કમ્પોઝર બંધ થાય",
      "ફૉર્મ ડીલીટ થાય"
    ],
    "ans": 0,
    "h": "પ્રથમ વખત સેવ કરતી વખતે Page Title આપ્યા વગર આગળ વધાતું નથી."
  },
  {
    "q": "કમ્પોઝરમાં 'Save As' કર્યા પછી ફાઇલનું નામ ક્યાં દેખાય છે?",
    "opts": [
      "ટાઈટલબાર અને પેજ ટૅબ પર",
      "સ્ટેટસબારમાં",
      "મેનુબારમાં",
      "રૂલર પર"
    ],
    "ans": 0,
    "h": "આકૃતિ 1.27 મુજબ ટૅબ પર ફાઇલનું શીર્ષક/નામ દેખાય છે."
  },
  {
    "q": "HTML માં ફૉર્મની અંદર 'Action' લાક્ષણિકતા ન આપીએ તો શું થાય?",
    "opts": [
      "ફૉર્મ તે જ પાના પર સબમિટ થાય",
      "કમ્પ્યુટર બંધ થાય",
      "ભૂલ આવે",
      "બટન ગાયબ થાય"
    ],
    "ans": 0,
    "h": "action ખાલી હોય તો વર્તમાન પેજ પર જ ડેટા મોકલાય છે."
  },
  {
    "q": "કમ્પોઝરના મેનુબારમાં 'Insert → Form' માં નીચેનામાંથી કયો વિકલ્પ નથી હોતો?",
    "opts": [
      "Page Title",
      "Define Form",
      "Form Field",
      "Text Area"
    ],
    "ans": 0,
    "h": "Page Title એ Insert → Form માં હોતું નથી."
  },
  {
    "q": "કમ્પોઝરમાં 'Form → Define Form' કરતી વખતે ફૉર્મનું નામ શેમાં લખાય છે?",
    "opts": [
      "Form Name",
      "Action URL",
      "Method",
      "Field Name"
    ],
    "ans": 0,
    "h": "Form Properties ડાયલોગબૉક્સમાં પ્રથમ ફિલ્ડ Form Name છે."
  },
  {
    "q": "કમ્પોઝરમાં રેડિયો-બટન ઉમેરતી વખતે 'Group Name' માં શું ન હોવું જોઈએ?",
    "opts": [
      "ખાલી જગ્યા (space)",
      "અંગ્રેજી મૂળાક્ષર",
      "નાના અક્ષરો",
      "શબ્દ"
    ],
    "ans": 0,
    "h": "પાઠ્યપુસ્તક પાના નં. 16 મુજબ નામમાં space સમાવી શકાતી નથી."
  },
  {
    "q": "કમ્પોઝરમાં 'Checkbox' માટે Form Field Properties માં કયો વિકલ્પ હોય છે?",
    "opts": [
      "Initially Checked",
      "Rows",
      "Columns",
      "Wrap Mode"
    ],
    "ans": 0,
    "h": "ચેકબૉક્સ પહેલેથી ટીક રાખવા Initially Checked વપરાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Submit Button' બનાવતી વખતે કયા બે બૉક્સમાં 'Submit' લખાય છે?",
    "opts": [
      "Field Name અને Field Value",
      "Group Name અને Rows",
      "Initial Text અને Cols",
      "Action અને Method"
    ],
    "ans": 0,
    "h": "પાઠ્યપુસ્તક પાના નં. 11 મુજબ બંનેમાં Submit લખાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Reset Button' બનાવતી વખતે Field Type તરીકે શું પસંદ થાય છે?",
    "opts": [
      "Reset Button",
      "Submit Button",
      "Radio Button",
      "Check Box"
    ],
    "ans": 0,
    "h": "ડ્રૉપડાઉનમાંથી Reset Button પસંદ કરી Field Name/Value માં Reset લખાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Selection List' બનાવવા માટે કયા મેનૂનો ઉપયોગ થાય છે?",
    "opts": [
      "Insert → Form → Selection List",
      "Insert → Select",
      "Format → Selection",
      "Table → List"
    ],
    "ans": 0,
    "h": "Selection List થી ડ્રૉપડાઉન મેનુ બને છે."
  },
  {
    "q": "HTML માં 'Registration Form' માં શહેર પસંદ કરવા કયા ટૅગનો ઉપયોગ થયો?",
    "opts": [
      "<select> અને <option>",
      "<radio>",
      "<checkbox>",
      "<textarea>"
    ],
    "ans": 0,
    "h": "શહેરની ડ્રૉપડાઉન યાદી માટે <select> અને <option> વપરાય છે."
  },
  {
    "q": "કમ્પોઝરમાં બ્રાઉઝરમાં દેખાતું 'Registration Form' કઈ ફાઇલથી ખોલવામાં આવ્યું હતું?",
    "opts": [
      "example2.html",
      "form1.html",
      "index.html",
      "test.html"
    ],
    "ans": 0,
    "h": "આકૃતિ 1.28 મુજબ example2.html બ્રાઉઝરમાં ખોલવામાં આવ્યું છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Format → Page Colors and Background' થી કયો રંગ બદલી શકાય છે?",
    "opts": [
      "સમગ્ર વેબપેજનો બૅકગ્રાઉન્ડ અને લખાણનો રંગ",
      "ફક્ત બટનનો રંગ",
      "ફક્ત ટાઈટલબારનો રંગ",
      "મેનુબારનો રંગ"
    ],
    "ans": 0,
    "h": "આ ડાયલોગબૉક્સથી પેજના બૅકગ્રાઉન્ડ અને ટેક્સ્ટ કલર બદલાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Site Manager' બંધ કર્યા પછી ફરી લાવવા કઈ કી દબાવવી પડે?",
    "opts": [
      "F9",
      "F5",
      "F1",
      "F12"
    ],
    "ans": 0,
    "h": "F9 કી ટૉગલ તરીકે Site Manager ખોલે અને બંધ કરે છે."
  },
  {
    "q": "કમ્પોઝરનો ઉપયોગ કરવાથી કયા કંટાળાજનક કાર્યમાંથી મુક્તિ મળે છે?",
    "opts": [
      "લાંબો HTML સૉર્સકોડ જાતે લખવાથી",
      "કમ્પ્યુટર ચાલુ કરવાથી",
      "ફાઇલ સેવ કરવાથી",
      "ઇન્ટરનેટ વાપરવાથી"
    ],
    "ans": 0,
    "h": "WYSIWYG એડિટર હોવાથી જાતે લાંબો કોડ લખવો પડતો નથી."
  },
  {
    "q": "પ્રકરણ 1 ના અંતે આપેલા સારાંશ મુજબ કમ્પોઝર કેવો ઈન્ટરફેસ પૂરો પાડે છે?",
    "opts": [
      "સરળ ગ્રાફિકલ ઈન્ટરફેસ (WYSIWYG)",
      "ફક્ત કમાન્ડ લાઇન",
      "ફક્ત ઓડિયો",
      "મુશ્કેલ કોડિંગ"
    ],
    "ans": 0,
    "h": "કમ્પોઝર સરળ ગ્રાફિકલ ઈન્ટરફેસ ધરાવતું વેબપેજ એડિટર છે."
  },
  {
    "q": "HTML ફૉર્મમાં 'label' ઘટકનો મુખ્ય ઉપયોગ શું છે?",
    "opts": [
      "ફિલ્ડ માટે સ્પષ્ટ નામ કે શીર્ષક દર્શાવવા",
      "ફૉર્મ સબમિટ કરવા",
      "બૅકગ્રાઉન્ડ રંગ બદલવા",
      "પાસવર્ડ છુપાવવા"
    ],
    "ans": 0,
    "h": "લેબલ ઉપયોગકર્તાને સમજાવે છે કે કયા ફિલ્ડમાં કઈ વિગત ભરવી છે."
  },
  {
    "q": "નીચેનામાંથી કયો <form> ટૅગનો યોગ્ય નમૂનો છે?",
    "opts": [
      "<form action=\"register.html\" method=\"post\">",
      "<form target=\"register.html\" send=\"post\">",
      "<form link=\"register.html\" type=\"post\">",
      "<form url=\"register.html\" mode=\"post\">"
    ],
    "ans": 0,
    "h": "action અને method બંને <form> ટૅગની મુખ્ય લાક્ષણિકતાઓ છે."
  },
  {
    "q": "GET પદ્ધતિમાં ફૉર્મની વિગતો URL માં કયા ચિહ્ન પછી ઉમેરવામાં આવે છે?",
    "opts": [
      "પ્રશ્નાર્થ ચિહ્ન (?) પછી",
      "વિસર્ગ (:) પછી",
      "અલ્પવિરામ (,) પછી",
      "અર્ધવિરામ (;) પછી"
    ],
    "ans": 0,
    "h": "GET પદ્ધતિમાં વિગતો URL ના અંતમાં ? પછી જોડાય છે."
  },
  {
    "q": "POST પદ્ધતિનો ઉપયોગ સામાન્ય રીતે ક્યારે વધુ હિતાવહ છે?",
    "opts": [
      "જ્યારે માહિતી મોટી અથવા સંવેદનશીલ હોય",
      "જ્યારે માત્ર એક જ અક્ષર મોકલવાનો હોય",
      "જ્યારે બૅકગ્રાઉન્ડ રંગ બદલવો હોય",
      "જ્યારે ફૉર્મ રિસેટ કરવું હોય"
    ],
    "ans": 0,
    "h": "POST માં વિગતોની લંબાઈની મર્યાદા નથી અને તે URL માં દેખાતી નથી."
  },
  {
    "q": "કમ્પોઝરમાં 'Open' આઈકન કયા ટૂલબાર પર આવેલું હોય છે?",
    "opts": [
      "Composition Toolbar",
      "Format Toolbar 1",
      "Format Toolbar 2",
      "Edit Mode Toolbar"
    ],
    "ans": 0,
    "h": "New, Open, Save અને Publish બટનો Composition Toolbar પર હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં ફાઇલની રચના કર્યા પછી તેનો દેખાવ જોવા કયા બે વિકલ્પો ઉપલબ્ધ છે?",
    "opts": [
      "Preview મોડ અને Browse બટન",
      "Open અને Save",
      "Undo અને Redo",
      "Cut અને Paste"
    ],
    "ans": 0,
    "h": "Edit Mode Toolbar પર Preview અને Composition Toolbar પર Browse."
  },
  {
    "q": "HTML માં <input type=\"radio\"> બનાવતી વખતે જૂથમાંથી એક જ વિકલ્પ પસંદ થાય તે માટે શું જરૂરી છે?",
    "opts": [
      "બધા રેડિયો-બટનનું name એકસમાન હોવું",
      "બધા રેડિયો-બટનનું value એકસમાન હોવું",
      "બધા રેડિયો-બટનનો રંગ એકસમાન હોવો",
      "બધા રેડિયો-બટનની સાઇઝ અલગ હોવી"
    ],
    "ans": 0,
    "h": "name (Group Name) સમાન હોય તો જ રેડિયો-બટન એક જૂથ તરીકે કામ કરે છે."
  },
  {
    "q": "HTML માં <input type=\"checkbox\"> અને <input type=\"radio\"> વચ્ચે મુખ્ય તફાવત શું છે?",
    "opts": [
      "Checkbox માં એકથી વધુ અને Radio માં માત્ર એક જ પસંદગી",
      "Checkbox માં માત્ર એક અને Radio માં એકથી વધુ",
      "બંનેમાં માત્ર એક જ પસંદગી",
      "બંનેમાં લખાણ લખી શકાય"
    ],
    "ans": 0,
    "h": "શોખ માટે Checkbox અને જાતિ માટે Radio Button વપરાય છે."
  },
  {
    "q": "ટેક્સ્ટ-એરિયા ઘટકમાં rows અને cols લાક્ષણિકતાની કિંમત શેમાં આપવામાં આવે છે?",
    "opts": [
      "સંખ્યાત્મક (Numeric) મૂલ્યમાં",
      "ટકાવારી (%) માં",
      "રંગના કોડમાં",
      "અક્ષરોમાં"
    ],
    "ans": 0,
    "h": "દા.ત. rows=\"4\" cols=\"20\"."
  },
  {
    "q": "કમ્પોઝરમાં 'Insert → Form → Selection List' દ્વારા બનેલો ઘટક HTML માં કયો ટૅગ બનાવે છે?",
    "opts": [
      "<select> અને <option>",
      "<textarea>",
      "<input type=\"radio\">",
      "<input type=\"checkbox\">"
    ],
    "ans": 0,
    "h": "Selection List ડ્રૉપડાઉન મેનુ એટલે કે <select> ટૅગ બનાવે છે."
  },
  {
    "q": "કમ્પોઝરમાં ફાઇલ સેવ કરતી વખતે 'Save in folder' વિકલ્પ શું દર્શાવે છે?",
    "opts": [
      "ફાઇલ કયા ફોલ્ડરમાં સંગ્રહિત થશે તે સ્થાન",
      "ફાઇલનું કદ",
      "ફાઇલનો પ્રકાર",
      "ફાઇલનું શીર્ષક"
    ],
    "ans": 0,
    "h": "Save Page As ડાયલોગબૉક્સમાં Save in folder સ્થાન બતાવે છે."
  },
  {
    "q": "કમ્પોઝરમાં વેબપેજનું શીર્ષક (Page Title) બ્રાઉઝરમાં ક્યાં દેખાય છે?",
    "opts": [
      "ટાઈટલબાર (અથવા બ્રાઉઝર ટૅબ) પર",
      "સ્ટેટસબાર પર",
      "ફૉર્મની અંદર",
      "ફૂટરમાં"
    ],
    "ans": 0,
    "h": "વેબપેજનું શીર્ષક બ્રાઉઝર વિન્ડોના ટાઈટલબારમાં દર્શાવાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Format → Page Colors and Background' ડાયલોગબૉક્સમાં પૂર્વનિર્ધારિત રીતે કયો રેડિયો બટન પસંદ હોય છે?",
    "opts": [
      "Reader's default colors",
      "Use custom colors",
      "Custom Theme",
      "Dark Mode"
    ],
    "ans": 0,
    "h": "પોતાનો રંગ આપવા 'Use custom colors' પસંદ કરવું પડે છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Active link text' અને 'Visited link text' ના રંગ ક્યાંથી બદલી શકાય છે?",
    "opts": [
      "Format → Page Colors and Background",
      "Insert → Form",
      "Edit → Preferences",
      "View → Show/Hide"
    ],
    "ans": 0,
    "h": "Page Colors વિભાગમાં ચારેય પ્રકારના લખાણના રંગ આપી શકાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'A blank document' પસંદ કર્યા બાદ નવી ફાઇલ બનાવવા કયા બટન પર ક્લિક કરાય છે?",
    "opts": [
      "Create",
      "OK",
      "Next",
      "Finish"
    ],
    "ans": 0,
    "h": "Create a new document or template ડાયલોગબૉક્સમાં Create બટન હોય છે."
  },
  {
    "q": "કમ્પોઝરમાં Edit Mode Toolbar માં 'HTML Tags' વ્યૂ કયા ઉપયોગકર્તા માટે વધુ મદદરૂપ છે?",
    "opts": [
      "જેઓ HTML થી પરિચિત છે તેમના માટે",
      "જેઓ માત્ર ચિત્રો દોરે છે તેમના માટે",
      "જેઓ ઓડિયો સાંભળે છે તેમના માટે",
      "જેઓ ગેમ રમે છે તેમના માટે"
    ],
    "ans": 0,
    "h": "HTML Tags વ્યૂમાં દરેક ટૅગની શરૂઆત પીળા ચિહ્નથી દેખાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Split' વ્યૂમાં સ્ક્રીન પર શું દેખાય છે?",
    "opts": [
      "વર્તમાન ઘટકનો HTML સૉર્સ અને ડિઝાઇન બંને",
      "માત્ર PDF ફાઇલ",
      "માત્ર ચિત્ર",
      "માત્ર ટૂલબાર"
    ],
    "ans": 0,
    "h": "Split વિભાગ વર્તમાન ઘટકના HTML સૉર્સને દર્શાવે છે."
  },
  {
    "q": "HTML ફૉર્મમાં <input type=\"text\" name=\"txtName\" value=\"Guest\"> માં ટેક્સ્ટબૉક્સની અંદર શરૂઆતમાં શું દેખાશે?",
    "opts": [
      "Guest",
      "txtName",
      "text",
      "ખાલી રહેશે"
    ],
    "ans": 0,
    "h": "value લાક્ષણિકતા ફિલ્ડને પૂર્વનિર્ધારિત કિંમત સાથે દર્શાવે છે."
  },
  {
    "q": "HTML ફૉર્મમાં <form> ટૅગના અંતમાં કયો ક્લોઝિંગ ટૅગ મૂકવો જરૂરી છે?",
    "opts": [
      "</form>",
      "<endform>",
      "</input>",
      "</htmlform>"
    ],
    "ans": 0,
    "h": "ફૉર્મના તમામ ઘટકો <form> અને </form> વચ્ચે મૂકાય છે."
  },
  {
    "q": "કમ્પોઝરમાં 'Form Field Properties' ડાયલોગબૉક્સમાં 'Check Box' પસંદ કરતી વખતે કઈ બે મુખ્ય વિગતો અપાય છે?",
    "opts": [
      "Field Name અને Field Value",
      "Rows અને Columns",
      "Action URL અને Method",
      "Hue અને Saturation"
    ],
    "ans": 0,
    "h": "દરેક ચેકબૉક્સ માટે Field Name અને Field Value આપવામાં આવે છે."
  }
]
};
