    (() => {
      const tuner = document.getElementById('tuner');
      const readout = document.getElementById('freqReadout');
      const display = document.getElementById('display');
      const state = document.getElementById('signalState');
      const message = document.getElementById('broadcastText');
      const shell = document.getElementById('shell');
      const live = document.getElementById('live');
      const rangeVisible = document.getElementById('rangeVisible');
      const homeHref = '/index.html';
      const SIGNALS = [{value:52,messageKey:'lockedMessageOne'},{value:112,messageKey:'lockedMessageTwo'},{value:172,messageKey:'lockedMessageThree'}];
      const SIGNAL_VALUES = SIGNALS.map(signal=>signal.value);
      const signalAt = value => SIGNALS.find(signal=>signal.value===value) || null;
      const tuneStory = '“If you found this frequency, the page you wanted has gone quiet. Don’t follow the static. The home signal is still there—steady, just beyond the red mark. We kept it on for you. End transmission.”';
      const fragments = [
        '..// ER#_QUTE_404? mist over relay 04..? voice lost in rain..',
        '...north window // one last light watched through the rain...',
        '...homeward bearing is steady // leave one light on for the next signal...'
      ];
      let fragmentIndex = 0;
      document.querySelector('.home-link').href = homeHref;
      const translations = {
        en: {
          toggle:'EN', pageControls:'Page controls', brandLabel:'The Quiet Array. Tap three times for a hidden note.', statusLine:'carrier unstable · one trace remains', audioOff:'Audio: Off', audioOn:'Audio: On', motionNormal:'Motion: Normal', motionReduced:'Motion: Reduced', topHome:'Return Home', kicker:'Transmission 404 · page not found', title:'The page went quiet.', intro:'We couldn’t find the page at this address. The station has gone quiet, but one signal still remembers the way home. Tune the receiver below to bring back its last message.', addressLabel:'Unanswered address', homeLink:'Return to the station’s home frequency ↗', homeNote:'This route works even if you arrived in a fresh tab.', fragmentMeta:'FRG-01 // UNSYNCED', fragmentTitle:'Carrier fragment [{n}/03]', fragmentHelp:'A damaged packet from the northern junction. Find its frequency to hear the rest.', cycle:'Cycle packet', noLock:'NO LOCK', lock:'LOCK', packetCount:'Packet {n} of 3 · {state}', packetLost:'no lock', packetFound:'locked', receiverTitle:'Longwave receiver · Array N-7', logOpen:'Open station log', logClose:'Close station log', frequency:'Frequency', searching:'Searching for carrier', recovered:'Carrier recovered', passed:'Signal passed', tunerLabel:'Tune from 88.0 to 108.0 megahertz. The final broadcast is near the red mark.', recordedMark:'recorded mark', tuneHelp:'Use ← → or the buttons to tune slowly. Listen for the carrier to settle.', downLabel:'Tune down by 0.1 megahertz', upLabel:'Tune up by 0.1 megahertz', signalLabel:'Signal', signalStrength:'Signal strength', archiveNote:'FIELD NOTE N-7 · One receiver stayed listening after the array went quiet. “Someone will need the way back.”', footerLeft:'ARCHIVE N-7 · SIGNAL RECORDED, ORIGIN UNKNOWN', footerRight:'All transmissions are silent until you choose otherwise.', creditsTitle:'Credits & tools', creditsText:'Solo project by Harshi. ChatGPT: design and implementation discussions; Codex: code edits and review; Gemini: visual references and ideas; V-I-D-A and Manus: prompts and idea generation. Supabase stores the shared guestbook. Artwork uses inline SVG/CSS and audio is synthesized in the browser; no external art, font, or audio files are used.', secretHeading:'LAST MARGIN ·', secretMessage:'If you found this note, leave one small light on for the next traveler. The home frequency is always listening.', secretFound:'Hidden operator note revealed.', gameEyebrow:'FIELD TEST · 25 SECONDS', gameTitle:'Catch the carrier', gameIntro:'Signals blink in and out. Catch each green carrier before it fades. You have 25 seconds.', gameReady:'Ready when you are.', gamePing:'Carrier incoming — catch it!', gameCaught:'Signal caught! Stay ready.', gameMissed:'That carrier drifted away.', gameFinished:'Shift complete. Nice listening.', timeLabel:'Time', catchButton:'Catch signal', startGame:'Start 25-second game', playAgain:'Play again', currentScore:'Current', bestScore:'Best', guestEyebrow:'NIGHT ARCHIVE · VISITOR NOTES', guestTitle:'Guestbook of the lost', guestIntro:'Leave a small note for the next traveler who tunes in.', guestLabel:'Your note for the next traveler', guestPlaceholder:'A little note for the next traveler…', pinNote:'Leave note', guestEmpty:'No notes yet. Be the first to leave a light on.', guestScope:'Notes are saved in this browser only.', guestSaved:'Your note is saved for the next visitor on this browser.', languageChanged:'Language changed to English.', recoveredAnnouncement:'Broadcast recovered. The station says the page is gone and the home signal is still there.', fragmentOne:'..// ER#_QUTE_404? mist over relay 04..? voice lost in rain..', fragmentTwo:'...north window // one last light watched through the rain...', fragmentThree:'...homeward bearing is steady // leave one light on for the next signal...', story:'“If you found this frequency, the page you wanted has gone quiet. Don’t follow the static. The home signal is still there—steady, just beyond the red mark. We kept it on for you. End transmission.”'
        },
        hi: {
          toggle:'हिं', pageControls:'पृष्ठ नियंत्रण', brandLabel:'द क्वाइट ऐरे। छिपा संदेश देखने के लिए तीन बार दबाएँ।', statusLine:'संकेत अस्थिर · एक निशान बाकी', audioOff:'ध्वनि: बंद', audioOn:'ध्वनि: चालू', motionNormal:'गति: सामान्य', motionReduced:'गति: कम', topHome:'घर लौटें', kicker:'ट्रांसमिशन 404 · पृष्ठ नहीं मिला', title:'पृष्ठ की आवाज़ खो गई।', intro:'हम इस पते पर पृष्ठ नहीं ढूँढ पाए। स्टेशन शांत है, लेकिन एक संकेत अब भी घर का रास्ता जानता है। उसका आख़िरी संदेश पाने के लिए नीचे का रिसीवर ट्यून करें।', addressLabel:'अनुत्तरित पता', homeLink:'स्टेशन की होम फ़्रीक्वेंसी पर लौटें ↗', homeNote:'नए टैब से आने पर भी यह रास्ता काम करेगा।', fragmentMeta:'FRG-01 // असमकालिक', fragmentTitle:'वाहक संदेश [{n}/03]', fragmentHelp:'उत्तरी जंक्शन से टूटा हुआ संदेश। बाकी सुनने के लिए उसकी फ़्रीक्वेंसी खोजें।', cycle:'पैकेट बदलें', noLock:'संकेत नहीं', lock:'संकेत मिला', packetCount:'पैकेट {n} / 3 · {state}', packetLost:'संकेत नहीं', packetFound:'संकेत मिला', receiverTitle:'लॉन्गवेव रिसीवर · Array N-7', logOpen:'स्टेशन लॉग खोलें', logClose:'स्टेशन लॉग बंद करें', frequency:'फ़्रीक्वेंसी', searching:'संकेत खोज रहे हैं', recovered:'संकेत मिल गया', passed:'संकेत आगे निकल गया', tunerLabel:'88.0 से 108.0 मेगाहर्ट्ज़ तक ट्यून करें। आख़िरी प्रसारण लाल निशान के पास है।', recordedMark:'रिकॉर्ड किया निशान', tuneHelp:'धीरे ट्यून करने के लिए ← → या बटन दबाएँ। संकेत के स्थिर होने की प्रतीक्षा करें।', downLabel:'0.1 मेगाहर्ट्ज़ नीचे करें', upLabel:'0.1 मेगाहर्ट्ज़ ऊपर करें', signalLabel:'संकेत', signalStrength:'संकेत की ताकत', archiveNote:'फ़ील्ड नोट N-7 · ऐरे शांत होने के बाद ऑपरेटर ने एक रिसीवर चालू छोड़ा। “किसी को वापस जाने का रास्ता चाहिए होगा।”', footerLeft:'आर्काइव N-7 · संकेत दर्ज, स्रोत अज्ञात', footerRight:'आपकी अनुमति तक सभी प्रसारण मौन हैं।', creditsTitle:'श्रेय और टूल', creditsText:'हरशी का एकल प्रोजेक्ट। ChatGPT: डिज़ाइन और कार्यान्वयन पर चर्चा; Codex: कोड संपादन और समीक्षा; Gemini: दृश्य संदर्भ और विचार; V-I-D-A और Manus: प्रॉम्प्ट और विचार निर्माण। साझा गेस्टबुक Supabase में संग्रहीत है। चित्र inline SVG/CSS से बने हैं और ध्वनि ब्राउज़र में तैयार होती है; कोई बाहरी चित्र, फ़ॉन्ट या ऑडियो फ़ाइल उपयोग नहीं की गई।', secretHeading:'ऑपरेटर का नोट ·', secretMessage:'अगर आपको यह संदेश मिला, तो अगले यात्री के लिए एक छोटी रोशनी जलती छोड़ें। होम फ़्रीक्वेंसी सुन रही है।', secretFound:'ऑपरेटर का छिपा संदेश खुल गया।', gameEyebrow:'फ़ील्ड टेस्ट · 25 सेकंड', gameTitle:'संकेत पकड़ें', gameIntro:'संकेत पल भर के लिए चमकते हैं। मिटने से पहले हरे संकेत को पकड़ें। आपके पास 25 सेकंड हैं।', gameReady:'जब चाहें शुरू करें।', gamePing:'संकेत आ रहा है — पकड़ें!', gameCaught:'संकेत पकड़ लिया! तैयार रहें।', gameMissed:'वह संकेत निकल गया।', gameFinished:'ड्यूटी पूरी। बहुत बढ़िया!', timeLabel:'समय', catchButton:'संकेत पकड़ें', startGame:'25 सेकंड का खेल शुरू करें', playAgain:'फिर खेलें', currentScore:'अभी', bestScore:'सबसे अच्छा', guestEyebrow:'रात का आर्काइव · मेहमानों के नोट', guestTitle:'खोए यात्रियों की पुस्तिका', guestIntro:'अगले यात्री के लिए एक छोटा संदेश छोड़ें।', guestLabel:'अगले यात्री के लिए आपका संदेश', guestPlaceholder:'अगले यात्री के लिए छोटा संदेश…', pinNote:'नोट छोड़ें', guestEmpty:'अभी कोई नोट नहीं। पहला संदेश आप छोड़ें।', guestScope:'नोट केवल इसी ब्राउज़र में सहेजे जाते हैं।', guestSaved:'आपका नोट इसी ब्राउज़र के अगले यात्री के लिए सहेजा गया।', languageChanged:'भाषा हिंदी में बदल गई।', recoveredAnnouncement:'प्रसारण मिल गया। पृष्ठ चला गया है, लेकिन होम संकेत अब भी मौजूद है।', fragmentOne:'..// उत्तर का रिले 04..? धुंध में आवाज़ खो गई..', fragmentTwo:'...उत्तर की खिड़की // आख़िरी दीप बुझने तक ऑपरेटर रुका रहा...', fragmentThree:'...घर की दिशा स्थिर है // अगले संकेत के लिए एक दीप जलाएँ...', story:'“अगर आपको यह फ़्रीक्वेंसी मिली है, तो आपका पृष्ठ शांत हो गया है। शोर के पीछे मत जाएँ। घर का संकेत अभी भी है—लाल निशान के पास स्थिर। हमने इसे आपके लिए चालू रखा। प्रसारण समाप्त।”'
        },
        te: {
          toggle:'తెలు', pageControls:'పేజీ నియంత్రణలు', brandLabel:'ది క్వయెట్ అరే. రహస్య నోట్ కోసం మూడుసార్లు నొక్కండి.', statusLine:'సంకేతం అస్థిరం · ఒక జాడ మిగిలింది', audioOff:'శబ్దం: ఆఫ్', audioOn:'శబ్దం: ఆన్', motionNormal:'చలనం: సాధారణం', motionReduced:'చలనం: తగ్గింది', topHome:'హోమ్‌కు వెళ్ళండి', kicker:'ట్రాన్స్‌మిషన్ 404 · పేజీ కనబడలేదు', title:'పేజీ నిశ్శబ్దమైంది.', intro:'ఈ చిరునామాలో ఆ పేజీ కనిపించలేదు. స్టేషన్ నిశ్శబ్దంగా ఉంది, కానీ ఒక సంకేతానికి ఇంటికి దారి ఇంకా గుర్తుంది. దాని చివరి సందేశం కోసం కింద ఉన్న రిసీవర్‌ను ట్యూన్ చేయండి.', addressLabel:'స్పందించని చిరునామా', homeLink:'స్టేషన్ హోమ్ ఫ్రీక్వెన్సీకి వెళ్ళండి ↗', homeNote:'కొత్త ట్యాబ్‌లో తెరిచినా ఈ దారి పనిచేస్తుంది.', fragmentMeta:'FRG-01 // సమకాలీకరించలేదు', fragmentTitle:'సంకేత భాగం [{n}/03]', fragmentHelp:'ఉత్తర కూడలి నుంచి దెబ్బతిన్న సంకేతం. మిగతాది వినడానికి ఫ్రీక్వెన్సీని కనుగొనండి.', cycle:'ప్యాకెట్ మార్చండి', noLock:'సంకేతం లేదు', lock:'సంకేతం దొరికింది', packetCount:'ప్యాకెట్ {n} / 3 · {state}', packetLost:'సంకేతం లేదు', packetFound:'సంకేతం దొరికింది', receiverTitle:'లాంగ్‌వేవ్ రిసీవర్ · Array N-7', logOpen:'స్టేషన్ లాగ్ తెరవండి', logClose:'స్టేషన్ లాగ్ మూసేయండి', frequency:'ఫ్రీక్వెన్సీ', searching:'సంకేతం కోసం వెతుకుతోంది', recovered:'సంకేతం దొరికింది', passed:'సంకేతం దాటిపోయింది', tunerLabel:'88.0 నుంచి 108.0 మెగాహెర్ట్జ్ వరకు ట్యూన్ చేయండి. చివరి ప్రసారం ఎరుపు గుర్తు దగ్గర ఉంది.', recordedMark:'రికార్డు గుర్తు', tuneHelp:'నెమ్మదిగా ట్యూన్ చేయడానికి ← → లేదా బటన్‌లను వాడండి. సంకేతం స్థిరపడే వరకు వినండి.', downLabel:'0.1 మెగాహెర్ట్జ్ తగ్గించండి', upLabel:'0.1 మెగాహెర్ట్జ్ పెంచండి', signalLabel:'సంకేతం', signalStrength:'సంకేత బలం', archiveNote:'ఫీల్డ్ నోట్ N-7 · అరే నిశ్శబ్దమైన తర్వాత ఆపరేటర్ ఒక రిసీవర్‌ను ఆన్‌లో ఉంచారు. “ఎవరికైనా తిరుగు దారి అవసరం అవుతుంది.”', footerLeft:'ఆర్కైవ్ N-7 · సంకేతం నమోదైంది, మూలం తెలియదు', footerRight:'మీరు అనుమతించే వరకు ప్రసారాలు నిశ్శబ్దంగా ఉంటాయి.', creditsTitle:'క్రెడిట్స్ మరియు టూల్స్', creditsText:'హర్షి ఒంటరిగా చేసిన ప్రాజెక్ట్. ChatGPT: డిజైన్, అమలు చర్చలు; Codex: కోడ్ ఎడిటింగ్, సమీక్ష; Gemini: విజువల్ రిఫరెన్స్‌లు, ఆలోచనలు; V-I-D-A మరియు Manus: ప్రాంప్ట్‌లు, ఆలోచనల రూపకల్పన. పంచుకునే గెస్ట్‌బుక్‌ను Supabase నిల్వ చేస్తుంది. చిత్రాలు inline SVG/CSSతో రూపొందించబడ్డాయి; ఆడియో బ్రౌజర్‌లోనే తయారవుతుంది. బయటి చిత్రాలు, ఫాంట్లు లేదా ఆడియో ఫైళ్లు వాడలేదు.', secretHeading:'ఆపరేటర్ నోట్ ·', secretMessage:'ఈ నోట్ మీకు కనిపిస్తే, తర్వాతి ప్రయాణికుడి కోసం ఒక చిన్న దీపాన్ని వెలిగించి ఉంచండి. హోమ్ ఫ్రీక్వెన్సీ వింటూనే ఉంటుంది.', secretFound:'రహస్య ఆపరేటర్ నోట్ బయటపడింది.', gameEyebrow:'ఫీల్డ్ టెస్ట్ · 25 సెకన్లు', gameTitle:'సంకేతాన్ని పట్టుకోండి', gameIntro:'సంకేతాలు మెరిసి మాయమవుతాయి. పచ్చ సంకేతం మాయమయ్యేలోపు పట్టుకోండి. మీకు 25 సెకన్లు ఉన్నాయి.', gameReady:'మీరు సిద్ధమైనప్పుడు మొదలుపెట్టండి.', gamePing:'సంకేతం వస్తోంది — పట్టుకోండి!', gameCaught:'సంకేతం పట్టుకున్నారు! సిద్ధంగా ఉండండి.', gameMissed:'ఆ సంకేతం జారిపోయింది.', gameFinished:'పని పూర్తయింది. బాగా విన్నారు!', timeLabel:'సమయం', catchButton:'సంకేతాన్ని పట్టుకోండి', startGame:'25 సెకన్ల ఆట మొదలుపెట్టండి', playAgain:'మళ్లీ ఆడండి', currentScore:'ప్రస్తుత', bestScore:'ఉత్తమం', guestEyebrow:'రాత్రి ఆర్కైవ్ · సందర్శకుల నోట్లు', guestTitle:'దారి తప్పినవారి పుస్తకం', guestIntro:'తర్వాత వచ్చే ప్రయాణికుడి కోసం ఒక చిన్న నోట్ వదలండి.', guestLabel:'తర్వాతి ప్రయాణికుడి కోసం మీ నోట్', guestPlaceholder:'తర్వాతి ప్రయాణికుడికి చిన్న సందేశం…', pinNote:'నోట్ వదలండి', guestEmpty:'ఇంకా నోట్లు లేవు. మొదటి దీపాన్ని మీరే వెలిగించండి.', guestScope:'నోట్లు ఈ బ్రౌజర్‌లో మాత్రమే సేవ్ అవుతాయి.', guestSaved:'ఈ బ్రౌజర్‌లో తర్వాత వచ్చే వారి కోసం మీ నోట్ సేవ్ అయింది.', languageChanged:'భాష తెలుగులోకి మార్చబడింది.', recoveredAnnouncement:'ప్రసారం దొరికింది. పేజీ లేకపోయినా హోమ్ సంకేతం ఇంకా ఉంది.', fragmentOne:'..// ఉత్తర రీలే 04..? పొగమంచులో స్వరం పోయింది..', fragmentTwo:'...ఉత్తర కిటికీ // చివరి దీపం ఆరే వరకు ఆపరేటర్ ఉన్నారు...', fragmentThree:'...ఇంటికి దారి స్థిరంగా ఉంది // తర్వాతి సంకేతం కోసం దీపం వెలిగించండి...', story:'“ఈ ఫ్రీక్వెన్సీ మీకు దొరికితే, మీరు వెతికిన పేజీ నిశ్శబ్దమైంది. శబ్దాన్ని వెంబడించవద్దు. హోమ్ సంకేతం ఇంకా ఉంది—ఎరుపు గుర్తు పక్కన స్థిరంగా. మీకోసం దాన్ని ఆన్‌లో ఉంచాం. ప్రసారం ముగిసింది.”'
        }
      };
      Object.assign(translations.en,{gameTitle:'Paper Toss · Wind Challenge',gameIntro:'Drag the folded transmission back and up, then release to toss it into the receiver. The wind shifts. You have 25 seconds. Click the note or press Space for a test toss.',gameReady:'A folded message is ready. Aim for the receiver slot.',gamePing:'Message in flight…',gameCaught:'Delivered! Another message is ready.',gameMissed:'The wind carried it past the slot. Try again.',gameFinished:'Dispatch closed. See how many got through.',catchButton:'Toss letter',startGame:'Start Wind Challenge · 25s',moveLeft:'Aim lower',moveRight:'Aim higher',tossStageLabel:'Paper toss playfield. Drag the note back and upward, then release to throw it into the return slot.',tossNoteLabel:'Folded message. Drag back and up to aim; release to toss.',windCalm:'WIND · CALM',windLeft:'WIND · LEFT',windRight:'WIND · RIGHT',slotLabel:'RETURN SLOT',noCarrierMessage:'NO CARRIER · Tune toward the red mark. Something is still breathing between stations.',lockedMessage:'SIGNAL FOUND · {freq} MHz — Array N-7 whispers: “Don’t answer the knock behind you.”'});
      Object.assign(translations.hi,{gameTitle:'काग़ज़ की चिट्ठी · हवा की चुनौती',gameIntro:'मुड़े हुए संदेश को पीछे और ऊपर खींचें, फिर रिसीवर में फेंकने के लिए छोड़ें। हवा बदलेगी। आपके पास 25 सेकंड हैं। चिट्ठी पर क्लिक करें या Space दबाकर अभ्यास करें।',gameReady:'मुड़ा संदेश तैयार है। रिसीवर के स्लॉट पर निशाना लगाएँ।',gamePing:'संदेश हवा में है…',gameCaught:'संदेश पहुँच गया! अगला संदेश तैयार है।',gameMissed:'हवा उसे स्लॉट से आगे ले गई। फिर कोशिश करें।',gameFinished:'डाक बंद। देखें कितने संदेश पहुँचे।',catchButton:'चिट्ठी फेंकें',startGame:'हवा की चुनौती शुरू · 25 सेकंड',moveLeft:'निशाना नीचे करें',moveRight:'निशाना ऊपर करें',tossStageLabel:'काग़ज़ फेंकने का खेल। संदेश को पीछे और ऊपर खींचें, फिर वापसी स्लॉट में फेंकने के लिए छोड़ें।',tossNoteLabel:'मुड़ा संदेश। निशाना लगाने के लिए पीछे और ऊपर खींचें, फिर छोड़ें।',windCalm:'हवा · शांत',windLeft:'हवा · बाएँ',windRight:'हवा · दाएँ',slotLabel:'वापसी स्लॉट',noCarrierMessage:'कोई संकेत नहीं · लाल निशान की ओर ट्यून करें। दो स्टेशनों के बीच कोई साँस ले रहा है।',lockedMessage:'संकेत मिला · {freq} MHz — Array N-7 फुसफुसाता है: “पीछे की दस्तक का जवाब मत देना।”'});
      Object.assign(translations.te,{gameTitle:'కాగితపు చీటీ · గాలి ఛాలెంజ్',gameIntro:'మడిచిన సందేశాన్ని వెనక్కి, పైకి లాగి రిసీవర్‌లోకి విసరడానికి వదలండి. గాలి మారుతూ ఉంటుంది. మీకు 25 సెకన్లు ఉన్నాయి. చీటీని క్లిక్ చేయండి లేదా Space నొక్కి ప్రాక్టీస్ చేయండి.',gameReady:'మడిచిన సందేశం సిద్ధంగా ఉంది. రిసీవర్ స్లాట్‌ను గురి పెట్టండి.',gamePing:'సందేశం గాలిలో వెళ్తోంది…',gameCaught:'సందేశం చేరింది! మరో సందేశం సిద్ధంగా ఉంది.',gameMissed:'గాలి సందేశాన్ని స్లాట్ దాటించింది. మళ్లీ ప్రయత్నించండి.',gameFinished:'పోస్టు మూసివేశారు. ఎన్ని చేరాయో చూడండి.',catchButton:'చీటీ విసరండి',startGame:'గాలి ఛాలెంజ్ మొదలు · 25సె',moveLeft:'గురిని కిందకు జరపండి',moveRight:'గురిని పైకి జరపండి',tossStageLabel:'కాగితపు సందేశం ఆట. సందేశాన్ని వెనక్కి, పైకి లాగి తిరుగు స్లాట్‌లోకి విసరడానికి వదలండి.',tossNoteLabel:'మడిచిన సందేశం. గురి పెట్టేందుకు వెనక్కి, పైకి లాగి విసరడానికి వదలండి.',windCalm:'గాలి · నిశ్శబ్దం',windLeft:'గాలి · ఎడమ',windRight:'గాలి · కుడి',slotLabel:'తిరుగు స్లాట్',noCarrierMessage:'సంకేతం లేదు · ఎరుపు గుర్తు వైపు ట్యూన్ చేయండి. స్టేషన్ల మధ్య ఎవరో ఊపిరి తీసుకుంటున్నారు.',lockedMessage:'సంకేతం దొరికింది · {freq} MHz — Array N-7 గుసగుస: “వెనుక నుంచి వినిపించిన తలుపు తట్టుకి సమాధానం ఇవ్వకు.”'});
      Object.assign(translations.en,{gameAim:'Pull back and up to aim the message.'});
      Object.assign(translations.hi,{gameAim:'निशाना लगाने के लिए संदेश को पीछे और ऊपर खींचें।'});
      Object.assign(translations.te,{gameAim:'గురి పెట్టడానికి సందేశాన్ని వెనక్కి, పైకి లాగండి.'});
      Object.assign(translations.en,{gameTitle:'Relay Run · Jetpack Trial',gameIntro:'Hold to fire your jetpack and rise; release to drift down. Fly through the gaps between relay pipes for 25 seconds.',gameReady:'Ready — hold to lift off.',gamePing:'Thrusters on!',gameCaught:'Clean gap! Keep flying.',gameMissed:'Pipe clipped! Your shift is over.',gameCollision:'Relay contact. Flight ended.',gameFinished:'Shift complete. Nice flying.',catchButton:'↑ Lift',diveButton:'↓ Dive',startGame:'Start 25-second flight',playAgain:'Fly again',currentScore:'Gaps',jetHint:'Hold anywhere on the field to rise. Use ↑/Space to lift and ↓ to dive; buttons below work too.',jetStageLabel:'Jetpack game. Hold the playfield or Lift/ Dive buttons; use Up/Space to rise and Down to dive through pipe gaps.'});
      Object.assign(translations.hi,{gameTitle:'रिले रन · जेटपैक उड़ान',gameIntro:'जेटपैक चलाकर ऊपर उठने के लिए दबाए रखें; नीचे धीरे आने के लिए छोड़ें। 25 सेकंड तक रिले पाइपों के बीच के रास्ते से उड़ें।',gameReady:'तैयार — उठने के लिए दबाए रखें।',gamePing:'जेटपैक चालू!',gameCaught:'साफ़ रास्ता! उड़ते रहें।',gameMissed:'पाइप से टक्कर! उड़ान खत्म।',gameCollision:'रिले से टक्कर। उड़ान समाप्त।',gameFinished:'शिफ्ट पूरी। बढ़िया उड़ान!',catchButton:'↑ ऊपर उठें',diveButton:'↓ नीचे जाएँ',startGame:'25 सेकंड की उड़ान शुरू करें',playAgain:'फिर उड़ें',currentScore:'पार किए रास्ते',jetHint:'मैदान पर दबाकर रखें या ↑/Space से ऊपर जाएँ; ↓ से नीचे जाएँ। नीचे के बटन भी इस्तेमाल करें।',jetStageLabel:'जेटपैक खेल। मैदान या लिफ्ट/डाइव बटन दबाएँ; ऊपर के लिए ↑/Space और नीचे के लिए ↓ दबाएँ।'});
      Object.assign(translations.te,{gameTitle:'రిలే రన్ · జెట్‌ప్యాక్ ప్రయాణం',gameIntro:'పైకి ఎగరడానికి జెట్‌ప్యాక్‌ను నొక్కి పట్టుకోండి; కిందికి రావడానికి వదలండి. 25 సెకన్ల పాటు రిలే పైపుల మధ్య ఖాళీల గుండా ఎగరండి.',gameReady:'సిద్ధం — పైకి ఎగరడానికి నొక్కి పట్టుకోండి.',gamePing:'జెట్‌ప్యాక్ ఆన్!',gameCaught:'చక్కగా దాటారు! ఎగురుతూ ఉండండి.',gameMissed:'పైపును తాకారు! ప్రయాణం ముగిసింది.',gameCollision:'రిలేను ఢీకొన్నారు. ప్రయాణం ముగిసింది.',gameFinished:'షిఫ్ట్ పూర్తైంది. బాగా ఎగిరారు!',catchButton:'↑ పైకి ఎగరండి',diveButton:'↓ కిందికి దిగండి',startGame:'25 సెకన్ల ప్రయాణం మొదలు',playAgain:'మళ్లీ ఎగరండి',currentScore:'దాటిన ఖాళీలు',jetHint:'పైకి ఎగరడానికి ఆటస్థలాన్ని నొక్కి పట్టుకోండి లేదా ↑/Space వాడండి; కిందికి దిగడానికి ↓ వాడండి. కింద బటన్లూ ఉన్నాయి.',jetStageLabel:'జెట్‌ప్యాక్ ఆట. ఆటస్థలాన్ని లేదా లిఫ్ట్/డైవ్ బటన్లను నొక్కండి; పైకి ↑/Space, కిందికి ↓ వాడి పైపుల మధ్య వెళ్లండి.'});
      Object.assign(translations.en,{guestIntro:'Leave a brief transmission, up to 180 characters, for the next traveler.',callsignLabel:'Callsign (optional)',callsignPlaceholder:'e.g. RELAY-09',messageLabel:'Transmission message',guestPlaceholder:'Leave a signal for whoever comes next…',recentTransmissions:'Recent transmissions',liveFeed:'Live feed',guestScope:'Callsign is optional. Notes are shared with everyone. Keep it kind and skip personal details.',guestSaved:'Transmission added to the archive.',guestbookOffline:'The shared guestbook still needs its database connection.',guestbookError:'Could not reach the shared archive. Please try again.',guestEmpty:'No transmissions yet. Leave the first signal.',guestAnonymous:'UNLISTED SIGNAL',pinNote:'✦ Transmit note ↗'});
      Object.assign(translations.hi,{guestIntro:'अगले यात्री के लिए 180 अक्षरों तक का छोटा संदेश छोड़ें।',callsignLabel:'कॉलसाइन (वैकल्पिक)',callsignPlaceholder:'जैसे RELAY-09',messageLabel:'संदेश',guestPlaceholder:'अगले यात्री के लिए एक संकेत छोड़ें…',recentTransmissions:'हाल के संदेश',liveFeed:'लाइव फ़ीड',guestScope:'कॉलसाइन वैकल्पिक है। संदेश सबके साथ साझा होंगे। कृपया सभ्य संदेश लिखें और निजी जानकारी न दें।',guestSaved:'संदेश आर्काइव में जुड़ गया।',guestbookOffline:'साझा अतिथि-पुस्तिका का डेटाबेस अभी जोड़ना बाकी है।',guestbookError:'साझा आर्काइव से संपर्क नहीं हो पाया। फिर कोशिश करें।',guestEmpty:'अभी कोई संदेश नहीं। पहला संकेत छोड़ें।',guestAnonymous:'अज्ञात संकेत',pinNote:'✦ संदेश भेजें ↗'});
      Object.assign(translations.te,{guestIntro:'తర్వాతి ప్రయాణికుడి కోసం 180 అక్షరాల్లోపు చిన్న సందేశం వదలండి.',callsignLabel:'కాల్‌సైన్ (ఐచ్ఛికం)',callsignPlaceholder:'ఉదా. RELAY-09',messageLabel:'సందేశం',guestPlaceholder:'తర్వాతి ప్రయాణికుడి కోసం ఒక సంకేతం వదలండి…',recentTransmissions:'ఇటీవలి ప్రసారాలు',liveFeed:'లైవ్ ఫీడ్',guestScope:'కాల్‌సైన్ ఐచ్ఛికం. నోట్లు అందరితో పంచబడతాయి. దయచేసి మంచిగా రాయండి; వ్యక్తిగత వివరాలు వద్దు.',guestSaved:'సందేశం ఆర్కైవ్‌లో చేరింది.',guestbookOffline:'పంచుకునే గెస్ట్‌బుక్‌కు ఇంకా డేటాబేస్ కనెక్ట్ చేయాలి.',guestbookError:'పంచుకున్న ఆర్కైవ్‌ను చేరుకోలేకపోయాం. మళ్లీ ప్రయత్నించండి.',guestEmpty:'ఇంకా ప్రసారాలు లేవు. మొదటి సంకేతం వదలండి.',guestAnonymous:'తెలియని సంకేతం',pinNote:'✦ సందేశం పంపండి ↗'});
      Object.assign(translations.en,{towerLabel:'Click or tap the red wave or tower light to receive a message.',towerInterrupted:'SIGNAL INTERRUPTED · The light answers from inside the tower.',towerInterruptedAgain:'THE LIGHT BLINKS BACK · A second signal is closer.',towerInterruptedThird:'CARRIER LOST · Something moved behind the tower.',characterPrompt:'Touch the signal bearer',characterLabel:'Touch the illustrated signal bearer to hear a message.',characterWhisperOne:'“I was drawn here before the station went quiet.”',characterWhisperTwo:'“The red light is counting your touches.”',characterWhisperThree:'“There is one more shadow than there should be.”',fragmentHelp:'Touch the blinking red tower light for a reply. Tune to any of the three recorded frequencies.',tunerLabel:'Tune from 88.0 to 108.0 megahertz. Listen for three red recorded marks.'});
      Object.assign(translations.hi,{towerLabel:'संदेश पाने के लिए लाल तरंग या टावर की बत्ती छुएँ।',towerInterrupted:'सिग्नल बाधित · टावर के भीतर से रोशनी जवाब देती है।',towerInterruptedAgain:'रोशनी ने फिर जवाब दिया · दूसरा संकेत और पास है।',towerInterruptedThird:'वाहक संकेत खो गया · टावर के पीछे कुछ हिला।',characterPrompt:'संकेतवाहक को छुएँ',characterLabel:'संदेश सुनने के लिए संकेतवाहक चित्र को छुएँ।',characterWhisperOne:'“स्टेशन के शांत होने से पहले मुझे यहाँ बनाया गया था।”',characterWhisperTwo:'“लाल बत्ती तुम्हारे स्पर्श गिन रही है।”',characterWhisperThree:'“यहाँ एक परछाईं ज़्यादा है।”',fragmentHelp:'जवाब पाने के लिए लाल तरंग, टावर की बत्ती या खाली बैकग्राउंड छुएँ। पूरा संदेश पाने के लिए रिसीवर ट्यून करें।'});
      Object.assign(translations.te,{towerLabel:'సందేశం కోసం ఎర్ర తరంగాన్ని లేదా టవర్ లైట్‌ను తాకండి.',towerInterrupted:'సిగ్నల్ అంతరాయం · టవర్ లోపలి నుంచి వెలుగు స్పందిస్తోంది.',towerInterruptedAgain:'లైట్ మళ్లీ మెరిసింది · రెండో సంకేతం దగ్గరగా ఉంది.',towerInterruptedThird:'సిగ్నల్ పోయింది · టవర్ వెనుక ఏదో కదిలింది.',characterPrompt:'సిగ్నల్ బేరర్‌ను తాకండి',characterLabel:'సందేశం కోసం చిత్రంలోని సిగ్నల్ బేరర్‌ను తాకండి.',characterWhisperOne:'“స్టేషన్ నిశ్శబ్దం కాకముందే నన్ను ఇక్కడ గీశారు.”',characterWhisperTwo:'“ఎర్ర లైట్ నీ స్పర్శలను లెక్కిస్తోంది.”',characterWhisperThree:'“ఇక్కడ ఉండాల్సిన దానికంటే ఒక నీడ ఎక్కువగా ఉంది.”',fragmentHelp:'స్పందన కోసం టవర్‌పై మెరుస్తున్న ఎర్ర లైట్‌ను తాకండి. రికార్డ్ చేసిన మూడు ఫ్రీక్వెన్సీలలో దేనికైనా ట్యూన్ చేయండి.',tunerLabel:'88.0 నుంచి 108.0 మెగాహెర్ట్జ్ వరకు ట్యూన్ చేయండి. మూడు ఎర్ర గుర్తులను వెతకండి.'});
      Object.assign(translations.en,{towerLabel:'Touch the blinking red light on the tower for a message.',towerInterrupted:'SIGNAL INTERRUPTED · The tower answers from inside.',towerInterruptedAgain:'THE LIGHT BLINKS BACK · Something heard you.',towerInterruptedThird:'CARRIER LOST · A shadow moved behind the tower.',recordedMarkOne:'93.2',recordedMarkTwo:'99.2',recordedMarkThree:'105.2',lockedMessageOne:'SIGNAL FOUND · {freq} MHz — “The station is still here.”',lockedMessageTwo:'SIGNAL FOUND · {freq} MHz — “I found you.” The voice is too close to the microphone.',lockedMessageThree:'SIGNAL FOUND · {freq} MHz — “Don’t turn around. I’m standing in the doorway.”',fragmentHelp:'Touch the blinking red tower light for a reply. Tune to any of the three recorded frequencies.',tunerLabel:'Tune from 88.0 to 108.0 megahertz. Listen for three red recorded marks.',gameTitle:'Relay Run · Jetpack Trial',gameIntro:'Hold to rise, release to drift. The flight waits until you lift. Guide the courier through the relay gaps for 25 seconds.',gameReady:'Paused at the launch point. Hold Lift when you are ready.',gameStarted:'Flight in progress · hold Lift to rise.',gameCaught:'Clear! Keep flying.',gameCollision:'Relay contact · flight ended.',gameFinished:'Flight complete. Nice flying.',catchButton:'↑ Lift',diveButton:'↓ Dive',startGame:'Start 25-second flight',playAgain:'Fly again',jetHint:'The courier waits at the launch point. Hold ↑ Lift or Space to rise; release to drift down. ↓ Dive lowers you.',tossStageLabel:'Jetpack flight field. Hold Lift or Space to rise, release to drift, and use Dive to descend.'});
      Object.assign(translations.hi,{towerLabel:'संदेश के लिए टावर की झपकती लाल बत्ती छुएँ।',towerInterrupted:'सिग्नल बाधित · टावर के भीतर से जवाब आया।',towerInterruptedAgain:'बत्ती ने जवाब दिया · किसी ने आपको सुन लिया।',towerInterruptedThird:'संकेत खो गया · टावर के पीछे एक परछाईं हिली।',recordedMarkOne:'93.2',recordedMarkTwo:'99.2',recordedMarkThree:'105.2',lockedMessageOne:'संकेत मिला · {freq} MHz — “स्टेशन अभी भी यहीं है।”',lockedMessageTwo:'संकेत मिला · {freq} MHz — “मैंने तुम्हें ढूँढ़ लिया।” आवाज़ माइक के बहुत पास है।',lockedMessageThree:'संकेत मिला · {freq} MHz — “पीछे मत देखो। मैं दरवाज़े पर खड़ा हूँ।”',fragmentHelp:'जवाब के लिए टावर की झपकती लाल बत्ती छुएँ। तीन छिपे संकेत पाने के लिए रिसीवर ट्यून करें।',gameReady:'लॉन्च पर रुका है। तैयार हों तो लिफ्ट दबाकर रखें।',gameStarted:'उड़ान जारी · ऊपर उठने के लिए लिफ्ट दबाकर रखें।',gameCaught:'रास्ता साफ़! उड़ते रहें।',gameCollision:'रिले से टक्कर · उड़ान समाप्त।',gameFinished:'उड़ान पूरी। बढ़िया उड़ान!',catchButton:'↑ ऊपर उठें',diveButton:'↓ नीचे जाएँ',startGame:'25 सेकंड की उड़ान शुरू करें',playAgain:'फिर उड़ें',jetHint:'कूरियर लॉन्च पर इंतज़ार करेगा। ऊपर उठने के लिए ↑ Lift या Space दबाकर रखें; नीचे आने के लिए ↓ Dive दबाएँ।',tossStageLabel:'जेटपैक उड़ान। ऊपर उठने के लिए Lift या Space दबाकर रखें, नीचे आने दें, और उतरने के लिए Dive दबाएँ।'});
      Object.assign(translations.te,{towerLabel:'సందేశం కోసం టవర్‌పై మెరుస్తున్న ఎర్ర లైట్‌ను తాకండి.',towerInterrupted:'సిగ్నల్ అంతరాయం · టవర్ లోపలి నుంచి సమాధానం వచ్చింది.',towerInterruptedAgain:'లైట్ తిరిగి మెరిసింది · ఎవరో నిన్ను విన్నారు.',towerInterruptedThird:'సంకేతం పోయింది · టవర్ వెనుక ఒక నీడ కదిలింది.',recordedMarkOne:'93.2',recordedMarkTwo:'99.2',recordedMarkThree:'105.2',lockedMessageOne:'సంకేతం దొరికింది · {freq} MHz — “స్టేషన్ ఇంకా ఇక్కడే ఉంది.”',lockedMessageTwo:'సంకేతం దొరికింది · {freq} MHz — “నిన్ను కనుగొన్నాను.” ఆ స్వరం మైక్‌కు చాలా దగ్గరగా ఉంది.',lockedMessageThree:'సంకేతం దొరికింది · {freq} MHz — “వెనక్కి తిరగకు. తలుపు దగ్గర నేనున్నాను.”',fragmentHelp:'స్పందన కోసం టవర్‌పై మెరుస్తున్న ఎర్ర లైట్‌ను తాకండి. మూడు రహస్య సంకేతాల కోసం రిసీవర్‌ను ట్యూన్ చేయండి.',gameReady:'ప్రారంభ స్థానం వద్ద ఆగి ఉంది. సిద్ధమైనప్పుడు Lift నొక్కి పట్టుకోండి.',gameStarted:'విమాన ప్రయాణం మొదలైంది · పైకి లేవడానికి Lift నొక్కి పట్టుకోండి.',gameCaught:'దారి ఖాళీ! ఎగురుతూ ఉండండి.',gameCollision:'రిలేను తాకారు · ప్రయాణం ముగిసింది.',gameFinished:'ప్రయాణం పూర్తైంది. బాగా ఎగిరారు!',catchButton:'↑ పైకి లేవండి',diveButton:'↓ కిందికి దిగండి',startGame:'25 సెకన్ల ప్రయాణం మొదలు',playAgain:'మళ్లీ ఎగరండి',jetHint:'కూరియర్ ప్రారంభ స్థానం వద్ద వేచి ఉంటుంది. పైకి లేవడానికి ↑ Lift లేదా Space నొక్కి పట్టుకోండి; కిందికి దిగడానికి ↓ Dive వాడండి.',tossStageLabel:'జెట్‌ప్యాక్ ప్రయాణం. పైకి లేవడానికి Lift లేదా Space నొక్కి పట్టుకోండి, కిందికి రావడానికి వదలండి, దిగడానికి Dive వాడండి.'});
      let towerInterrupted = false;
      let activeTowerMessage = 'towerInterrupted';
      let language = 'en';
      let gameActive = false;
      let gameHasPlayed = false;
      let gameStatusKey = 'gameReady';
      let windKey = 'windCalm';
      const tr = key => translations[language][key] || translations.en[key] || key;
      const updateFragmentTitle = () => { document.getElementById('fragmentTitle').textContent = tr('fragmentTitle').replace('{n}',String(fragmentIndex+1).padStart(2,'0')); };
      const languageToggle = document.getElementById('languageToggle');
      function applyLanguage() {
        const t = translations[language];
        document.documentElement.lang = language;
        document.title = language==='en' ? 'Signal Lost — 404' : language==='hi' ? 'संकेत खो गया — 404' : 'సంకేతం పోయింది — 404';
        languageToggle.textContent = t.toggle;
        languageToggle.setAttribute('aria-label',language==='en'?'Change language':language==='hi'?'भाषा बदलें':'భాషను మార్చండి');
        document.getElementById('beaconHotspot').setAttribute('aria-label',t.towerLabel);
        document.getElementById('characterButton').setAttribute('aria-label',t.characterLabel);
        document.querySelectorAll('[data-i18n]').forEach(el => { const key=el.dataset.i18n; if(t[key]) el.textContent=t[key]; });
        updateFragmentTitle();
        document.querySelectorAll('[data-i18n-aria]').forEach(el => { const key=el.dataset.i18nAria; if(t[key]) el.setAttribute('aria-label',t[key]); });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { const key=el.dataset.i18nPlaceholder; if(t[key]) el.placeholder=t[key]; });
        document.getElementById('topActions').setAttribute('aria-label',t.pageControls);
        document.getElementById('secretTrigger').setAttribute('aria-label',t.brandLabel);
        soundToggle.textContent = soundOn ? t.audioOn : t.audioOff;
        motionToggle.textContent = document.body.classList.contains('motion-off') ? t.motionReduced : t.motionNormal;
        const foundSignal = signalAt(Number(tuner.value));
        const found = Boolean(foundSignal);
        state.textContent = found ? t.recovered : Number(tuner.value)>SIGNAL_VALUES[SIGNAL_VALUES.length-1] ? t.passed : t.searching;
        const mhz = (88+Number(tuner.value)/10).toFixed(1);
        document.getElementById('receiverMessage').textContent = towerInterrupted ? t[activeTowerMessage] : foundSignal ? t[foundSignal.messageKey].replace('{freq}',mhz) : t.noCarrierMessage;
        document.getElementById('fragmentLock').textContent = found ? t.lock : t.noLock;
        message.textContent = foundSignal ? t[foundSignal.messageKey].replace('{freq}',mhz) : t[`fragment${['One','Two','Three'][fragmentIndex]}`];
        message.className = found ? '' : 'broadcast-idle';
        document.getElementById('packetCount').textContent = t.packetCount.replace('{n}',fragmentIndex+1).replace('{state}',found?t.packetFound:t.packetLost);
        document.getElementById('logToggle').textContent = document.getElementById('archiveNote').hidden ? t.logOpen : t.logClose;
        document.getElementById('gameStatusText').textContent = tr(gameStatusKey);
        document.getElementById('gameStart').textContent = gameActive ? tr('startGame') : (gameHasPlayed ? tr('playAgain') : tr('startGame'));
        document.getElementById('cycleFragment').textContent=t.cycle;
        renderGuestbook();
        guestStatus.textContent=tr(guestStatusKey);
      }
      languageToggle.addEventListener('click', () => {
        language = language === 'en' ? 'te' : language === 'te' ? 'hi' : 'en';
        applyLanguage();
        live.textContent = tr('languageChanged');
      });
      const beaconHotspot=document.getElementById('beaconHotspot');
      const towerMessage=document.getElementById('towerMessage');
      const characterButton=document.getElementById('characterButton');
      const receiverMessageNode=document.getElementById('receiverMessage');
      let towerTapCount=0, characterTapCount=0, towerMessageTimer, characterGlowTimer;
      function positionBeaconHotspot(){
        const scene=document.querySelector('.landscape'),rect=scene.getBoundingClientRect();
        const scale=Math.max(rect.width/1600,rect.height/900),drawnWidth=1600*scale,drawnHeight=900*scale;
        const x=rect.left+(rect.width-drawnWidth)/2+835*scale+window.scrollX;
        const y=rect.top+(rect.height-drawnHeight)/2+330*scale+window.scrollY;
        beaconHotspot.style.left=`${x}px`;beaconHotspot.style.top=`${y}px`;
      }
      positionBeaconHotspot();
      window.addEventListener('resize',positionBeaconHotspot,{passive:true});
      window.visualViewport?.addEventListener('resize',positionBeaconHotspot,{passive:true});
      function announceTransmission(key){
        activeTowerMessage=key;
        const text=tr(key);
        receiverMessageNode.textContent=text;
        live.textContent=text;
        towerMessage.textContent=text;
        towerMessage.hidden=false;
        document.getElementById('shell').classList.add('tower-hit');
        clearTimeout(towerMessageTimer);
        towerMessageTimer=window.setTimeout(()=>{
          towerMessage.hidden=true;document.getElementById('shell').classList.remove('tower-hit');towerInterrupted=false;
          const value=Number(tuner.value),signal=signalAt(value);
          receiverMessageNode.textContent=signal?tr(signal.messageKey).replace('{freq}',(88+value/10).toFixed(1)):tr('noCarrierMessage');
        },2800);
      }
      function interruptFromTower(){
        towerInterrupted=true;
        const keys=['towerInterrupted','towerInterruptedAgain','towerInterruptedThird'];
        announceTransmission(keys[towerTapCount++%keys.length]);
      }
      function answerFromCharacter(){
        towerInterrupted=true;
        const keys=['characterWhisperOne','characterWhisperTwo','characterWhisperThree'];
        announceTransmission(keys[characterTapCount++%keys.length]);
        characterButton.classList.add('character-replied');
        clearTimeout(characterGlowTimer);
        characterGlowTimer=window.setTimeout(()=>characterButton.classList.remove('character-replied'),650);
      }
      beaconHotspot.addEventListener('click',interruptFromTower);
      characterButton.addEventListener('click',answerFromCharacter);
      const rainLayer = document.getElementById('rainLayer');
      const rainCount = matchMedia('(max-width: 600px)').matches ? 55 : 105;
      for (let i=0;i<rainCount;i++) {
        const drop=document.createElement('i');
        const x=Math.random()<.78 ? 30+Math.random()*70 : Math.random()*38;
        drop.className='rain-drop';
        drop.style.left=`${x}%`;
        drop.style.top=`${Math.random()*100}%`;
        drop.style.height=`${16+Math.random()*17}px`;
        drop.style.setProperty('--rain-speed',`${1.05+Math.random()*1.5}s`);
        drop.style.setProperty('--rain-delay',`${-Math.random()*2.6}s`);
        drop.style.setProperty('--rain-drift',`${Math.random()*5-2.5}px`);
        drop.style.setProperty('--rain-opacity',`${.16+Math.random()*.18}`);
        rainLayer.append(drop);
      }
      const lightStyle=document.documentElement.style;
      let touchLightTimer;
      function moveGlobalLight(event) {
        lightStyle.setProperty('--pointer-x',`${event.clientX}px`);
        lightStyle.setProperty('--pointer-y',`${event.clientY}px`);
        lightStyle.setProperty('--global-light','1');
        if(event.pointerType==='touch') {
          clearTimeout(touchLightTimer);
          touchLightTimer=setTimeout(()=>lightStyle.setProperty('--global-light','0'),1400);
        }
      }
      window.addEventListener('pointermove',moveGlobalLight,{passive:true});
      window.addEventListener('pointerdown',moveGlobalLight,{passive:true});
      window.addEventListener('pointerup',event=>{
        if(event.pointerType==='touch') {
          clearTimeout(touchLightTimer);
          touchLightTimer=setTimeout(()=>lightStyle.setProperty('--global-light','0'),1400);
        }
      },{passive:true});
      window.addEventListener('pointerleave',()=>lightStyle.setProperty('--global-light','0'));
      const gameCatch=document.getElementById('gameCatch');
      const gameDive=document.getElementById('gameDive');
      const gameStart=document.getElementById('gameStart');
      const gameTime=document.getElementById('gameTime');
      const currentScoreNode=document.getElementById('currentScore');
      const bestScoreNode=document.getElementById('bestScore');
      const gameStatusNode=document.getElementById('gameStatusText');
      const jetStage=document.getElementById('jetStage');
      const jetCanvas=document.getElementById('jetCanvas');
      const jetContext=jetCanvas.getContext('2d');
      const jetCrash=document.getElementById('jetCrash');
      const reducedGameMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
      let gameScore=0,gameBest=0,gameTicker=null,jetFrame=0,jetLastFrame=0,gameEndsAt=0,gameAwaitingInput=false;
      let stageWidth=0,stageHeight=0,playerX=0,playerY=0,playerVelocity=0,playerRadius=14;
      let pipeWidth=52,pipeGap=120,pipeSpeed=126,pipeTimer=0,pipes=[],jetThrust=0;
      try { gameBest=Number(localStorage.getItem('quiet-array-jetpack-best')||0); } catch (_) { gameBest=0; }
      bestScoreNode.textContent=String(gameBest);
      function setGameStatus(key) { gameStatusKey=key; gameStatusNode.textContent=tr(key); }
      function resizeJetCanvas() {
        const rect=jetStage.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
        stageWidth=rect.width; stageHeight=rect.height; jetCanvas.width=Math.round(stageWidth*dpr); jetCanvas.height=Math.round(stageHeight*dpr);
        jetContext.setTransform(dpr,0,0,dpr,0,0); playerX=stageWidth*.25; playerRadius=Math.max(13,Math.min(17,stageWidth*.05));
        pipeWidth=Math.max(48,Math.min(68,stageWidth*.16)); pipeGap=Math.min(188,stageHeight*.68); playerY=playerY||stageHeight*.5;
        if(!gameActive) pipes=[{x:stageWidth*1.18,gapY:stageHeight*.54,passed:false}];
        drawJetGame();
      }
      function drawJetGame() {
        if(!jetContext||!stageWidth||!stageHeight)return;
        const ctx=jetContext,w=stageWidth,h=stageHeight,r=playerRadius;
        ctx.clearRect(0,0,w,h);
        for(let i=0;i<22;i++){const sx=(i*79+31)%w,sy=(i*47+17)%h;ctx.fillStyle=i%4===0?'#e5d9ca88':'#b9c2c455';ctx.fillRect(sx,sy,i%4===0?2:1,i%4===0?2:1);}
        pipes.forEach(pipe=>{
          const gapTop=pipe.gapY-pipeGap/2,gapBottom=pipe.gapY+pipeGap/2;
          const metal=ctx.createLinearGradient(pipe.x,0,pipe.x+pipeWidth,0);metal.addColorStop(0,'#252d31');metal.addColorStop(.22,'#778078');metal.addColorStop(.5,'#394247');metal.addColorStop(.82,'#89917f');metal.addColorStop(1,'#252c30');
          ctx.fillStyle=metal;ctx.strokeStyle='#171b1d';ctx.lineWidth=3;
          ctx.fillRect(pipe.x,0,pipeWidth,gapTop);ctx.strokeRect(pipe.x,0,pipeWidth,gapTop);
          ctx.fillRect(pipe.x,gapBottom,pipeWidth,h-gapBottom);ctx.strokeRect(pipe.x,gapBottom,pipeWidth,h-gapBottom);
          ctx.fillStyle='#a16a4c';ctx.fillRect(pipe.x-5,gapTop-12,pipeWidth+10,12);ctx.fillRect(pipe.x-5,gapBottom,pipeWidth+10,12);
          ctx.fillStyle='#e0b887';for(let mark=0;mark<3;mark++){const my=gapTop-37-mark*15;if(my>8){ctx.fillRect(pipe.x+pipeWidth*.35,my,pipeWidth*.3,3);}}
          ctx.fillStyle='#d0b995';ctx.font='9px ui-monospace,monospace';ctx.textAlign='center';ctx.fillText('N-7',pipe.x+pipeWidth/2,gapTop-18);
        });
        const y=Math.max(r,Math.min(h-r,playerY));
        if(jetThrust){const flame=jetThrust>0?1:-1;ctx.fillStyle='#ffb454';ctx.beginPath();ctx.moveTo(playerX-7,y+flame*11);ctx.lineTo(playerX,y+flame*(34+Math.random()*6));ctx.lineTo(playerX+7,y+flame*11);ctx.closePath();ctx.fill();ctx.fillStyle='#ffe7a3';ctx.fillRect(playerX-2,y+flame*13,4,12);}
        ctx.fillStyle='#b44943';ctx.fillRect(playerX-16,y-7,9,22);ctx.fillStyle='#d99460';ctx.fillRect(playerX-15,y-3,7,4);ctx.fillRect(playerX-15,y+5,7,4);
        ctx.fillStyle='#647d78';ctx.beginPath();ctx.roundRect(playerX-11,y+4,22,22,7);ctx.fill();ctx.strokeStyle='#c7d3c3';ctx.lineWidth=2;ctx.stroke();
        ctx.fillStyle='#dce9e2';ctx.beginPath();ctx.arc(playerX,y-5,15,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#8ab3ae';ctx.lineWidth=2;ctx.stroke();
        ctx.fillStyle='#26383d';ctx.beginPath();ctx.ellipse(playerX+2,y-6,9,10,-.1,0,Math.PI*2);ctx.fill();
        ctx.fillStyle='#f1c879';ctx.beginPath();ctx.arc(playerX+4,y-7,2,0,Math.PI*2);ctx.fill();
        ctx.fillStyle='#d5c7b8';ctx.font='10px ui-monospace,monospace';ctx.textAlign='left';ctx.fillText('COURIER',12,h-12);
      }
      function saveGameBest(){if(gameScore>gameBest){gameBest=gameScore;bestScoreNode.textContent=String(gameBest);try{localStorage.setItem('quiet-array-jetpack-best',String(gameBest));}catch(_){/* Keep this visit's score if storage is unavailable. */}}}
      function finishGame(statusKey='gameFinished'){
        if(!gameActive)return;gameActive=false;gameAwaitingInput=false;clearInterval(gameTicker);if(jetFrame)cancelAnimationFrame(jetFrame);jetFrame=0;jetThrust=0;gameCatch.disabled=true;gameDive.disabled=true;gameTime.textContent='0';gameHasPlayed=true;saveGameBest();setGameStatus(statusKey);gameStart.textContent=tr('playAgain');if(statusKey==='gameCollision')jetCrash.hidden=false;drawJetGame();
      }
      function hitPipe(){finishGame('gameCollision');}
      function startGameClock(){
        if(!gameAwaitingInput)return;
        gameAwaitingInput=false;
        gameEndsAt=Date.now()+25000;
        gameTicker=setInterval(()=>{const remaining=Math.max(0,Math.ceil((gameEndsAt-Date.now())/1000));gameTime.textContent=String(remaining);if(remaining===0)finishGame();},100);
        setGameStatus('gameStarted');
      }
      function animateJetpack(timestamp){
        if(!gameActive)return;const dt=Math.min(.04,Math.max(0,(timestamp-jetLastFrame)/1000||0));jetLastFrame=timestamp;
        if(gameAwaitingInput){drawJetGame();jetFrame=requestAnimationFrame(animateJetpack);return;}
        const r=playerRadius;
        const reduced=reducedGameMotion.matches||document.body.classList.contains('motion-off');
        playerVelocity+=jetThrust===1?-520*dt:jetThrust===-1?520*dt:300*dt;playerVelocity=Math.max(-205,Math.min(220,playerVelocity));playerY+=playerVelocity*dt;
        const speed=(92+Math.min(42,gameScore*2))*(reduced ? .78 : 1);pipes.forEach(pipe=>pipe.x-=speed*dt);
        pipeTimer+=dt;if(pipeTimer>2.15){pipeTimer=0;const min=pipeGap/2+8,max=stageHeight-pipeGap/2-8;pipes.push({x:stageWidth+pipeWidth,gapY:min+Math.random()*Math.max(0,max-min),passed:false});}
        pipes=pipes.filter(pipe=>pipe.x+pipeWidth>-8);
        for(const pipe of pipes){
          const gapTop=pipe.gapY-pipeGap/2,gapBottom=pipe.gapY+pipeGap/2;
          if(playerX+r>pipe.x&&playerX-r<pipe.x+pipeWidth&&(playerY-r<gapTop||playerY+r>gapBottom)){hitPipe();return;}
          if(!pipe.passed&&pipe.x+pipeWidth<playerX-r){pipe.passed=true;gameScore++;currentScoreNode.textContent=String(gameScore);saveGameBest();setGameStatus('gameCaught');}
        }
        if(playerY<r+1||playerY>stageHeight-r-1){hitPipe();return;}
        drawJetGame();jetFrame=requestAnimationFrame(animateJetpack);
      }
      function beginThrust(event,direction=1){if(!gameActive)return;event?.preventDefault?.();startGameClock();jetThrust=direction;playerVelocity=direction>0?Math.min(playerVelocity,-145):Math.max(playerVelocity,145);}
      function endThrust(){jetThrust=0;}
      function startJetpackGame(){
        clearInterval(gameTicker);if(jetFrame)cancelAnimationFrame(jetFrame);gameTicker=null;gameActive=true;gameAwaitingInput=true;gameHasPlayed=true;gameScore=0;currentScoreNode.textContent='0';gameTime.textContent='25';playerY=stageHeight*.5;playerVelocity=0;pipeSpeed=92;pipeTimer=0;pipes=[{x:stageWidth*1.18,gapY:stageHeight*.54,passed:false}];jetThrust=0;jetCrash.hidden=true;gameStart.textContent=tr('startGame');gameCatch.disabled=false;gameDive.disabled=false;setGameStatus('gameReady');jetLastFrame=performance.now();jetFrame=requestAnimationFrame(animateJetpack);gameCatch.focus({preventScroll:true});
      }
      gameStart.addEventListener('click',startJetpackGame);
      jetStage.addEventListener('pointerdown',event=>{if(gameActive){jetStage.setPointerCapture?.(event.pointerId);beginThrust(event);}});
      jetStage.addEventListener('pointerup',endThrust);jetStage.addEventListener('pointercancel',endThrust);jetStage.addEventListener('lostpointercapture',endThrust);
      gameCatch.addEventListener('pointerdown',event=>{if(gameActive){gameCatch.setPointerCapture?.(event.pointerId);beginThrust(event);}});
      gameCatch.addEventListener('pointerup',endThrust);gameCatch.addEventListener('pointercancel',endThrust);gameCatch.addEventListener('lostpointercapture',endThrust);
      gameCatch.addEventListener('click',()=>{if(gameActive){startGameClock();if(!jetThrust)playerVelocity=Math.min(playerVelocity,-145);}});
      gameDive.addEventListener('pointerdown',event=>{if(gameActive){gameDive.setPointerCapture?.(event.pointerId);beginThrust(event,-1);}});
      gameDive.addEventListener('pointerup',endThrust);gameDive.addEventListener('pointercancel',endThrust);gameDive.addEventListener('lostpointercapture',endThrust);
      gameDive.addEventListener('click',()=>{if(gameActive){startGameClock();if(!jetThrust)playerVelocity=Math.max(playerVelocity,145);}});
      window.addEventListener('keydown',event=>{if((event.code==='Space'||event.code==='ArrowUp'||event.code==='ArrowDown')&&!event.repeat&&!/INPUT|TEXTAREA|SELECT/.test(event.target.tagName)){if(gameActive){event.preventDefault();beginThrust(event,event.code==='ArrowDown'?-1:1);}}});
      window.addEventListener('keyup',event=>{if(event.code==='Space'||event.code==='ArrowUp'||event.code==='ArrowDown')endThrust();});
      window.addEventListener('blur',endThrust);
      window.addEventListener('resize',resizeJetCanvas,{passive:true});
      resizeJetCanvas();
const GUESTBOOK_PROJECT_URL='https://eiffulatibmhzkncuztw.supabase.co';
const GUESTBOOK_PUBLISHABLE_KEY='sb_publishable_EqGbnV9VylQ7Fwb5YCmBlw_fCpZG0aN';
      const guestbookReady=GUESTBOOK_PROJECT_URL.startsWith('https://')&&!GUESTBOOK_PROJECT_URL.includes('PASTE_')&&GUESTBOOK_PUBLISHABLE_KEY.startsWith('sb_publishable_');
      const guestEndpoint=guestbookReady?`${GUESTBOOK_PROJECT_URL.replace(/\/+$/,'')}/rest/v1/guestbook_notes`:'';
      const guestList=document.getElementById('guestList');
      const guestStatus=document.getElementById('guestStatus');
      const guestForm=document.getElementById('guestForm');
      const guestInput=document.getElementById('guestInput');
      const guestCallsign=document.getElementById('guestCallsign');
      const guestCount=document.getElementById('guestCount');
      const guestFeedNumber=document.getElementById('guestFeedNumber');
      const guestSubmit=guestForm.querySelector('button[type="submit"]');
      let guestNotes=[];
      let guestStatusKey='guestScope';
      function setGuestStatus(key){guestStatusKey=key;guestStatus.textContent=tr(key);}
      function renderGuestbook(){
        guestList.replaceChildren();
        guestFeedNumber.textContent=String(guestNotes.length).padStart(2,'0');
        if(!guestNotes.length){const empty=document.createElement('li');empty.textContent=tr('guestEmpty');guestList.append(empty);return;}
        guestNotes.slice(0,8).forEach(entry=>{const item=document.createElement('li');const callsign=document.createElement('span');callsign.className='guest-persona';callsign.textContent=(entry.callsign||'').trim()||tr('guestAnonymous');const time=document.createElement('time');time.className='guest-time';const date=new Date(entry.created_at);time.dateTime=Number.isNaN(date.getTime())?'':date.toISOString();time.textContent=Number.isNaN(date.getTime())?'':date.toISOString().slice(0,16).replace('T',' ')+' UTC';const note=document.createElement('span');note.className='guest-quote';note.textContent=entry.note;item.append(callsign,time,note);guestList.append(item);});
      }
      function updateGuestCount(){guestCount.textContent=`${guestInput.value.length}/180`;}
      guestInput.addEventListener('input',updateGuestCount);
      async function refreshGuestbook(quiet=false){
        if(!guestbookReady){guestNotes=[];renderGuestbook();setGuestStatus('guestbookOffline');return;}
        try{
          const response=await fetch(`${guestEndpoint}?select=id,callsign,note,created_at&order=created_at.desc&limit=8`,{headers:{apikey:GUESTBOOK_PUBLISHABLE_KEY,Accept:'application/json'},cache:'no-store'});
          if(!response.ok)throw new Error(`Guestbook read failed (${response.status})`);
          const records=await response.json();guestNotes=Array.isArray(records)?records.filter(row=>row&&typeof row.note==='string'&&(row.callsign===null||typeof row.callsign==='string')).slice(0,8):[];
          renderGuestbook();setGuestStatus('guestScope');
        }catch(error){if(!quiet)setGuestStatus('guestbookError');}
      }
      guestForm.addEventListener('submit',async event=>{
        event.preventDefault();const note=guestInput.value.trim().slice(0,180);const callsign=guestCallsign.value.trim().slice(0,24)||null;if(!note)return;
        if(!guestbookReady){setGuestStatus('guestbookOffline');live.textContent=tr('guestbookOffline');return;}
        guestSubmit.disabled=true;
        try{
          const response=await fetch(guestEndpoint,{method:'POST',headers:{apikey:GUESTBOOK_PUBLISHABLE_KEY,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({callsign,note})});
          if(!response.ok)throw new Error(`Guestbook write failed (${response.status})`);
          guestInput.value='';guestCallsign.value='';updateGuestCount();await refreshGuestbook(true);setGuestStatus('guestSaved');live.textContent=tr('guestSaved');
        }catch(error){setGuestStatus('guestbookError');live.textContent=tr('guestbookError');}
        finally{guestSubmit.disabled=false;}
      });
      updateGuestCount();
      refreshGuestbook();
      window.setInterval(()=>{if(document.visibilityState==='visible')refreshGuestbook(true);},20000);
      document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refreshGuestbook(true);});
      let secretTaps = 0;
      let secretTimer;
      document.getElementById('secretTrigger').addEventListener('click', () => {
        secretTaps++;
        clearTimeout(secretTimer);
        if (secretTaps >= 3) {
          const secret = document.getElementById('secretNote');
          secret.hidden = false;
          live.textContent = tr('secretFound');
          secret.focus?.();
          secretTaps = 0;
        } else secretTimer = setTimeout(() => { secretTaps = 0; }, 1800);
      });
      const tickRoot = document.getElementById('ticks');
      for (let i = 0; i <= 20; i++) {
        const tick = document.createElement('i');
        tick.setAttribute('aria-hidden', 'true');
        tickRoot.append(tick);
      }
      const wave = document.getElementById('wave');
      for (let i = 0; i < 39; i++) {
        const bar = document.createElement('i');
        bar.style.setProperty('--bar', `${12 + ((i * 17 + 13) % 46)}px`);
        wave.append(bar);
      }
      function paint() {
        towerInterrupted=false;
        const value = Number(tuner.value);
        const mhz = (88 + value / 10).toFixed(1);
        readout.textContent = mhz;
        rangeVisible.style.setProperty('--knob', `${value / 2}%`);
        const foundSignal = signalAt(value);
        const found = Boolean(foundSignal);
        const wasFound = display.classList.contains('locked');
        const distance = Math.min(...SIGNAL_VALUES.map(signalValue=>Math.abs(value-signalValue)));
        const strength = found ? 100 : Math.max(8, Math.round(100 - distance * 1.6));
        document.getElementById('signalProgress').value = strength;
        document.getElementById('signalPercent').textContent = `${strength}%`;
        display.classList.toggle('locked', found);
        shell.classList.toggle('locked', found);
        state.textContent = found ? tr('recovered') : value>SIGNAL_VALUES[SIGNAL_VALUES.length-1] ? tr('passed') : tr('searching');
        if(towerInterrupted) document.getElementById('receiverMessage').textContent=tr(activeTowerMessage);
        else if(foundSignal) document.getElementById('receiverMessage').textContent=tr(foundSignal.messageKey).replace('{freq}',mhz);
        else if(wasFound) document.getElementById('receiverMessage').textContent=tr('noCarrierMessage');
        document.getElementById('fragmentLock').textContent = found ? tr('lock') : tr('noLock');
        document.getElementById('packetCount').textContent = tr('packetCount').replace('{n}',fragmentIndex+1).replace('{state}',found?tr('packetFound'):tr('packetLost'));
        updateStatic(value, found);
        if (foundSignal && message.dataset.signalKey !== foundSignal.messageKey) {
          message.className = '';
          message.textContent = tr(foundSignal.messageKey).replace('{freq}',mhz);
          message.dataset.signalKey = foundSignal.messageKey;
          live.textContent = tr('recoveredAnnouncement');
          chirp();
        } else if (!foundSignal && message.dataset.signalKey) {
          message.className = 'broadcast-idle';
          message.textContent = tr(`fragment${['One','Two','Three'][fragmentIndex]}`);
          delete message.dataset.signalKey;
        }
      }
      tuner.addEventListener('input', paint);
      document.getElementById('down').addEventListener('click', () => { tuner.value = Math.max(0, Number(tuner.value) - 1); paint(); tuner.focus(); });
      document.getElementById('up').addEventListener('click', () => { tuner.value = Math.min(200, Number(tuner.value) + 1); paint(); tuner.focus(); });
      let audioContext = null;
      let noiseSource = null;
      let noiseFilter = null;
      let noiseGain = null;
      let soundOn = false;
      function ensureAudio() {
        if (audioContext) return;
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        audioContext = new Audio();
        const buffer = audioContext.createBuffer(1, audioContext.sampleRate * 2, audioContext.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * .55;
        noiseSource = audioContext.createBufferSource();
        noiseSource.buffer = buffer;
        noiseSource.loop = true;
        noiseFilter = audioContext.createBiquadFilter();
        noiseFilter.type = 'bandpass';
        noiseFilter.frequency.value = 1250;
        noiseFilter.Q.value = .7;
        noiseGain = audioContext.createGain();
        noiseGain.gain.value = 0;
        noiseSource.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(audioContext.destination);
        noiseSource.start();
      }
      function updateStatic(value, found) {
        if (!soundOn) return;
        try {
          ensureAudio();
          if (!audioContext || !noiseGain) return;
          if (audioContext.state === 'suspended') audioContext.resume();
          const distance = Math.min(...SIGNAL_VALUES.map(signalValue=>Math.abs(value-signalValue)));
          const target = found ? .0001 : .012 + Math.min(distance, 100) * .00023;
          noiseGain.gain.setTargetAtTime(target, audioContext.currentTime, .12);
        } catch (_) { /* Audio is an optional enhancement. */ }
      }
      function chirp() {
        if (!soundOn) return;
        try {
          const Audio = window.AudioContext || window.webkitAudioContext;
          if (!Audio) return;
          audioContext ||= new Audio();
          if (audioContext.state === 'suspended') audioContext.resume();
          const osc = audioContext.createOscillator();
          const gain = audioContext.createGain();
          const now = audioContext.currentTime;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(660, now);
          osc.frequency.exponentialRampToValueAtTime(880, now + .12);
          gain.gain.setValueAtTime(.0001, now);
          gain.gain.exponentialRampToValueAtTime(.075, now + .018);
          gain.gain.setValueAtTime(.075, now + .11);
          gain.gain.exponentialRampToValueAtTime(.0001, now + .28);
          osc.connect(gain); gain.connect(audioContext.destination);
          osc.start(now); osc.stop(now + .29);
        } catch (_) { /* Sound remains optional if the browser has no Web Audio support. */ }
      }
      const soundToggle = document.getElementById('soundToggle');
      soundToggle.addEventListener('click', () => {
        soundOn = !soundOn;
        soundToggle.setAttribute('aria-pressed', String(soundOn));
        soundToggle.textContent = soundOn ? tr('audioOn') : tr('audioOff');
        if (soundOn) {
          ensureAudio();
          if (audioContext?.state === 'suspended') audioContext.resume();
          updateStatic(Number(tuner.value), SIGNAL_VALUES.includes(Number(tuner.value)));
        } else if (noiseGain && audioContext) {
          noiseGain.gain.setTargetAtTime(.0001, audioContext.currentTime, .04);
        }
      });
      const motionToggle = document.getElementById('motionToggle');
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) { document.body.classList.add('motion-off'); motionToggle.textContent = tr('motionReduced'); motionToggle.setAttribute('aria-pressed','true'); }
      motionToggle.addEventListener('click', () => {
        const off = document.body.classList.toggle('motion-off');
        motionToggle.setAttribute('aria-pressed', String(off));
        motionToggle.textContent = off ? tr('motionReduced') : tr('motionNormal');
      });
      document.getElementById('cycleFragment').addEventListener('click', () => {
        fragmentIndex = (fragmentIndex + 1) % fragments.length;
        updateFragmentTitle();
        if (!message.dataset.signalKey) message.textContent = tr(`fragment${['One','Two','Three'][fragmentIndex]}`);
        const found=SIGNAL_VALUES.includes(Number(tuner.value));
        document.getElementById('packetCount').textContent = tr('packetCount').replace('{n}',fragmentIndex+1).replace('{state}',found?tr('packetFound'):tr('packetLost'));
      });
      const logToggle = document.getElementById('logToggle');
      logToggle.addEventListener('click', () => {
        const open = document.getElementById('archiveNote').hidden;
        document.getElementById('archiveNote').hidden = !open;
        logToggle.setAttribute('aria-expanded', String(open));
        logToggle.textContent = open ? tr('logClose') : tr('logOpen');
      });
      paint();
      renderGuestbook();
      applyLanguage();
    })();
  
