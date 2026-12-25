export type Lang = 'zh' | 'en';

export interface BibleQuote {
  reference: string;
  paraphrase: string;
  note?: string;
}

export interface SubScene {
  id: string;
  label: string;
  title: string;
  imageWebp: string;
  imageJpg: string;
  imageAlt: string;
  paragraphs: string[];
  scripture: BibleQuote;
  historicalNote?: string;
}

export interface GospelPillar {
  icon: 'heart' | 'sun' | 'shield' | 'infinity';
  title: string;
  description: string;
}

export interface ChapterData {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  imageWebp: string;
  imageJpg: string;
  imageAlt: string;
  paragraphs: string[];
  scripture?: BibleQuote;
  historicalNote?: string;
  subScenes?: SubScene[];
  pillars?: GospelPillar[];
}

export interface SiteStrings {
  brandTitle: string;
  brandSubtitle: string;
  navChapters: string;
  navShare: string;
  musicOn: string;
  musicOff: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  scrollHint: string;
  scriptureLabel: string;
  paraphraseDisclaimer: string;
  chapters: ChapterData[];
  conclusion: {
    eyebrow: string;
    title: string;
    featuredLines: string[];
    featuredEmphasis: string;
    closingParagraphs: string[];
    learnMoreToggle: string;
    learnMoreClose: string;
    learnMoreIntro: string;
    learnMoreCards: { title: string; body: string }[];
    gentlePrayerTitle: string;
    gentlePrayerText: string;
    noPressureNote: string;
  };
  sharing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cardPreviewTitle: string;
    cardPreviewNote: string;
    downloadGif: string;
    downloadMp4: string;
    downloadWebp: string;
    whatsappTipTitle: string;
    whatsappTipBody: string;
    messageSectionTitle: string;
    urlLabel: string;
    urlHint: string;
    copyMessageBtn: string;
    copiedMsg: string;
    copyUrlBtn: string;
    copiedUrl: string;
    nativeShareBtn: string;
    whatsappDirectBtn: string;
    qrTitle: string;
    qrSubtitle: string;
    downloadQrBtn: string;
    ogTitle: string;
    ogSubtitle: string;
    ogCardTitle: string;
    ogCardDesc: string;
  };
  footer: {
    blessing: string;
    accuracyTitle: string;
    accuracyText: string;
    copyright: string;
  };
}

export const CONTENT: Record<Lang, SiteStrings> = {
  zh: {
    brandTitle: '最珍貴的禮物',
    brandSubtitle: '聖誕福音互動繪本',
    navChapters: '故事章節',
    navShare: '分享聖誕卡',
    musicOn: '音樂開啟',
    musicOff: '背景音樂',
    heroBadge: '獻給親友的聖誕繪本故事',
    heroTitle: '最珍貴的禮物',
    heroSubtitle: '在繁星閃爍的伯利恆夜空下，重新發現二千多年前那份改變世界、充滿愛與盼望的聖誕故事。',
    heroPrimaryCta: '翻開第一章',
    heroSecondaryCta: '下載及分享聖誕卡',
    scrollHint: '向下滑動，靜心細閱',
    scriptureLabel: '和合本聖經',
    paraphraseDisclaimer: '以上經文引自《和合本聖經》（繁體，公有領域）。',
    chapters: [
      {
        id: 'chapter-1',
        number: '01',
        eyebrow: '第一章 · Chapter 1',
        title: '盼望之夜',
        subtitle: '在燈飾與禮物以外，聖誕節還有一個更深的故事',
        imageWebp: './images/ch1-bethlehem.webp',
        imageJpg: './images/ch1-bethlehem.jpg',
        imageAlt: '深藍星空與金色星光照耀下的伯利恆石屋小城',
        paragraphs: [
          '每逢十二月，香港的大街小巷都掛滿璀璨的聖誕燈飾，商場響起輕快的歌聲，大家忙著挑選禮物、約親友聚餐。熱鬧和歡聚固然美好，但當夜深人靜的時候，你會否也曾好奇：聖誕節最初是從哪裡開始的？',
          '二千多年前，在遙遠猶大山地的一座小城——伯利恆，沒有華麗的霓虹燈，也沒有喧鬧的派對。那是一個看似平凡、靜謐的夜晚，無數繁星在深藍的夜空中靜靜閃耀。',
          '然而，就在那個寂靜的夜晚，一份超越禮物盒與節日裝飾、能夠真正安撫人心的盼望，悄悄來到了人間。',
        ],
      },
      {
        id: 'chapter-2',
        number: '02',
        eyebrow: '第二章 · Chapter 2',
        title: '耶穌降生',
        subtitle: '最尊貴的生命，誕生在最謙卑的地方',
        imageWebp: './images/ch2-manger.webp',
        imageJpg: './images/ch2-manger.jpg',
        imageAlt: '馬利亞與約瑟在溫暖的木馬槽旁溫柔凝望剛降生的嬰孩耶穌',
        paragraphs: [
          '當時羅馬帝國頒布命令，要求各地居民返回原籍辦理戶口登記。約瑟便帶著身懷六甲的未婚妻馬利亞，長途跋涉從拿撒勒來到大衛的城——伯利恆。',
          '他們抵達時，城裡早已擠滿了歸鄉的人，連客店也沒有多餘的房間。就在那段日子，馬利亞生產的時刻到了。她生下頭胎兒子，用柔軟的布包好，輕輕放在飼養牲畜用的馬槽裡。',
          '創造天地的主，沒有選擇出生在金碧輝煌的皇宮，而是降生在尋常百姓最容易親近的地方——提醒我們，祂來到世上，是為了貼近每一個平凡人的心。',
        ],
        scripture: {
          reference: '路加福音 2:6–7',
          paraphrase: '他們在那裡的時候，馬利亞的產期到了，就生了頭胎的兒子，用布包起來，放在馬槽裡，因為客店裡沒有地方。',
        },
        historicalNote: '聖經原文明確記載嬰孩耶穌被放在「馬槽」中；至於木造馬廄、牛驢相伴等畫面，則屬於歷代藝術家為呈現當時簡樸環境所作的溫馨詮釋。',
      },
      {
        id: 'chapter-3',
        number: '03',
        eyebrow: '第三章 · Chapter 3',
        title: '天使的好消息',
        subtitle: '這份大喜的信息，是為世上所有人預備的',
        imageWebp: './images/ch3-angels.webp',
        imageJpg: './images/ch3-angels.jpg',
        imageAlt: '伯利恆郊外夜空綻放金色光芒，天使向驚訝的牧羊人報喜訊',
        paragraphs: [
          '就在伯利恆郊外的山坡上，幾位牧羊人在微涼的夜裡輪班看守羊群。在當時的社會中，牧羊人只是默默無聞的基層勞動者，很少受人重視。',
          '忽然，一道柔和而榮耀的光芒照亮整片夜空，主的使者站在他們面前。牧羊人起初非常驚怕，天使卻溫柔地安慰他們，說自己帶來一個關乎萬民的極大喜訊：就在這一天，救主已經在大衛的城裡誕生，祂就是主基督。',
          '接著，天空中出現一大隊天軍，一同讚美神，宣告至高之處的榮耀歸於神，在地上平安歸於祂所喜悅的人。這個好消息，不是留給權貴的專利，而是獻給每一個渴望平安的人。',
        ],
        scripture: {
          reference: '路加福音 2:10–14',
          paraphrase: '那天使對他們說：「不要懼怕！我報給你們大喜的信息，是關乎萬民的；因今天在大衛的城裡，為你們生了救主，就是主基督。你們要看見一個嬰孩，包著布，臥在馬槽裡，那就是記號了。」忽然，有一大隊天兵同那天使讚美神說：「在至高之處榮耀歸與神！在地上平安歸與他所喜悅的人！」',
        },
      },
      {
        id: 'chapter-4',
        number: '04',
        eyebrow: '第四章 · Chapter 4',
        title: '牧羊人與東方博士',
        subtitle: '兩段不同的旅程，同樣的敬拜與尋求',
        imageWebp: './images/ch4-shepherds.webp',
        imageJpg: './images/ch4-shepherds.jpg',
        imageAlt: '牧羊人來到馬槽前探望嬰孩耶穌',
        paragraphs: [
          '在不少聖誕畫作與佈置裡，牧羊人和東方博士常常同框出現。不過，如果細心閱讀聖經，我們會發現這其實是發生在兩個不同時間點的動人故事——一位是當晚就在近處的平凡牧人，另一群則是後來遠道而來的智者。',
        ],
        subScenes: [
          {
            id: 'shepherds',
            label: '事件一 · 降生當晚',
            title: '牧羊人急忙前來探望',
            imageWebp: './images/ch4-shepherds.webp',
            imageJpg: './images/ch4-shepherds.jpg',
            imageAlt: '牧羊人跪在木馬槽前歡喜探望嬰孩耶穌、馬利亞與約瑟',
            paragraphs: [
              '天使離開後，牧羊人彼此商量，決定立刻動身去伯利恆親眼看看這件神所指示的事。他們急忙趕到，果然找到馬利亞、約瑟，以及安睡在馬槽裡的嬰孩。',
              '親眼見證之後，牧羊人滿心歡喜地把天使所說的話傳開，並一邊回去一邊讚美神。馬利亞則把這一切細細記在心裡，反覆思量。',
            ],
            scripture: {
              reference: '路加福音 2:16–20',
              paraphrase: '他們急忙去了，就尋見馬利亞和約瑟，又有那嬰孩臥在馬槽裡。既然看見，就把天使論這孩子的話傳開了。凡聽見的，就詫異牧羊之人對他們所說的話。馬利亞卻把這一切的事存在心裡，反復思想。牧羊的人回去了，因所聽見所看見的一切事，正如天使向他們所說的，就歸榮耀與神，讚美他。',
            },
          },
          {
            id: 'wisemen',
            label: '事件二 · 較後時期（獨立事件）',
            title: '東方博士追隨星光遠道而來',
            imageWebp: './images/ch4-wisemen.webp',
            imageJpg: './images/ch4-wisemen.jpg',
            imageAlt: '東方博士騎著駱駝在深藍夜空下追隨金色巨星前往伯利恆',
            paragraphs: [
              '在聖經《馬太福音》的記載中，另一段尋訪發生在耶穌降生後的一段時間。來自東方的星象學者（博士）看見一顆特別的星，便踏上漫長旅途，先來到耶路撒冷查問新生猶太王的下落，其後在星光引領下抵達伯利恆。',
              '這時候，耶穌已經是一位「小孩子」，並與母親馬利亞住在「房子」裡，而非降生當晚的馬槽。博士們滿心歡喜地進屋俯伏敬拜，並打開寶盒，獻上黃金、乳香和沒藥作為尊貴的禮物。',
            ],
            scripture: {
              reference: '馬太福音 2:9–11',
              paraphrase: '他們聽見王的話，就去了。在東方所看見的那星，忽然在他們前頭行，直行到小孩子的地方，就在上頭停住了。他們看見那星，就大大的歡喜；進了房子，看見小孩子和他母親馬利亞，就俯伏拜那小孩子，揭開寶盒，拿黃金、乳香、沒藥為禮物獻給他。',
            },
            historicalNote: '聖經小知識：馬太福音沒有說明博士的確實人數，傳統常繪作「三位」，是源於他們獻上的三樣禮物（黃金、乳香、沒藥）；且他們的來訪是獨立於降生當晚的較後事件。',
          },
        ],
      },
      {
        id: 'chapter-5',
        number: '05',
        eyebrow: '第五章 · Chapter 5',
        title: '耶穌為何而來',
        subtitle: '馬槽只是開始，背後是神對你我最深的愛',
        imageWebp: './images/ch5-hope.webp',
        imageJpg: './images/ch5-hope.jpg',
        imageAlt: '一道溫暖的金色星光照亮橄欖樹林間蜿蜒的石徑，遠方泛起黎明盼望的光輝',
        paragraphs: [
          '或許你會問：耶穌降生在二千年前，跟我今天的生活有什麼關係呢？其實，我們每個人在人生路上，都曾遇過疲憊、迷失、遺憾，或是難以言喻的孤單。我們都渴望被真誠地愛著，也渴望內心有真正的平安。',
          '聖經告訴我們，耶穌來到世界，正是為了回應人心最深的需要。祂的名字「耶穌」，意思就是「救主」——祂不是高高在上地批判我們，而是親自走進人類的軟弱與掙扎之中，把神無條件的愛、寬恕與新的生命帶給我們。',
        ],
        pillars: [
          {
            icon: 'heart',
            title: '神對世人無條件的愛',
            description: '神並沒有遺忘這個忙碌而紛亂的世界。祂親自賜下自己的獨生子，向每一個人證明：你的生命在祂眼中極其寶貴。',
          },
          {
            icon: 'sun',
            title: '困境中的真實盼望',
            description: '就像星光劃破漆黑的夜空，耶穌的同在提醒我們，即使身處低谷與不確定的日子，我們從來不是孤單前行。',
          },
          {
            icon: 'shield',
            title: '寬恕與生命的更新',
            description: '人人都會有犯錯與無力的時候。耶穌來，是要赦免我們的過犯，修復我們與神、與自己之間的關係，帶來釋放與自由。',
          },
          {
            icon: 'infinity',
            title: '永恆生命的禮物',
            description: '透過相信耶穌基督，神白白賜下一份不會褪色、也不會被時間奪走的禮物——與祂同在的豐盛與永恆生命。',
          },
        ],
        scripture: {
          reference: '約翰福音 3:16 · 馬太福音 1:21',
          paraphrase: '「神愛世人，甚至將他的獨生子賜給他們，叫一切信他的，不至滅亡，反得永生。」（約翰福音 3:16）\n「他將要生一個兒子，你要給他起名叫耶穌，因他要將自己的百姓從罪惡裡救出來。」（馬太福音 1:21）',
        },
      },
    ],
    conclusion: {
      eyebrow: '第六章 · Chapter 6',
      title: '一份送給你的禮物',
      featuredLines: [
        '聖誕節最珍貴的禮物，',
        '不是放在聖誕樹下的禮物，',
        '而是神賜給世界的愛。',
      ],
      featuredEmphasis: '這份愛，就是耶穌基督。',
      closingParagraphs: [
        '謝謝你花這幾分鐘，靜靜走過這段關於星光、馬槽與愛的故事。無論你今年過得順遂還是充滿挑戰，願這份來自天上的平安與溫暖，輕輕陪伴在你身旁。',
        '一份真正的禮物，從來不需要你用任何條件去交換，只需要打開心門去認識與領受。祝你和家人聖誕快樂，新一年滿有盼望與平安。',
      ],
      learnMoreToggle: '如果想多認識一點耶穌與基督信仰',
      learnMoreClose: '收起延伸閱讀',
      learnMoreIntro: '這純粹是一個開放而輕鬆的小空間，沒有任何壓力，你可以按自己的步伐隨時看看：',
      learnMoreCards: [
        {
          title: '從一篇故事開始讀起',
          body: '如果你好奇耶穌生平做過什麼、說過什麼，不妨翻閱新約聖經的《路加福音》或《約翰福音》，用日常閱讀的心情認識這位充滿憐憫與智慧的朋友。',
        },
        {
          title: '和身邊的基督徒朋友聊聊',
          body: '把這張聖誕卡送給你的朋友，一定很樂意跟你分享他的故事，也歡迎你在沒有壓力的情況下提出任何疑問。',
        },
        {
          title: '給自己一段安靜思考的時間',
          body: '信仰不是一場考試，而是一段真實的關係。你隨時可以在安靜的晚上，把心中的困惑或願望向神傾訴。',
        },
      ],
      gentlePrayerTitle: '一段簡短的靜心禱文（可按心意自由默念）',
      gentlePrayerText: '「親愛的神，謝謝祢在這個聖誕節提醒我，我是被愛的。如果祢真的存在，求祢讓我認識祢的愛與平安，陪伴我走過未來的每一步。阿們。」',
      noPressureNote: '你完全不需要在此刻作任何決定或填寫任何資料。願你今天心裡溫暖平安。',
    },
    sharing: {
      eyebrow: '把這份溫暖傳開 · Share The Gift',
      title: '分享這份聖誕禮物給親友',
      subtitle: '把動態聖誕賀卡與故事連結一起發送到 WhatsApp 或 WeChat，送上一份窩心的聖誕祝福。',
      cardPreviewTitle: '動態聖誕賀卡預覽（9 秒無縫循環）',
      cardPreviewNote: '支援 GIF、MP4 及 WebP 格式下載，專為手機傳送優化。',
      downloadGif: '下載動態 GIF',
      downloadMp4: '下載 MP4 短片',
      downloadWebp: '下載 WebP 動圖',
      whatsappTipTitle: 'WhatsApp / WeChat 分享小貼士',
      whatsappTipBody: '由於 WhatsApp 與 WeChat 中的 GIF 動圖本身無法直接點擊跳轉連結，建議先下載動態賀卡傳送給親友，再緊貼複製下方的「祝福訊息（含可點擊網址）」一同發送，對方就能邊欣賞動畫、邊一按打開完整聖誕故事！',
      messageSectionTitle: '一鍵複製 WhatsApp / WeChat 祝福訊息',
      urlLabel: '網站分享連結（部署後會自動套用正式網址，亦可手動修改測試）',
      urlHint: '點擊下方按鈕即可複製含可點擊網址的完整祝福訊息。',
      copyMessageBtn: '複製完整祝福訊息',
      copiedMsg: '已複製祝福訊息！',
      copyUrlBtn: '只複製網站連結',
      copiedUrl: '已複製網站連結！',
      nativeShareBtn: '使用手機原生分享',
      whatsappDirectBtn: '直接開啟 WhatsApp 分享',
      qrTitle: '掃描 QR Code 打開故事',
      qrSubtitle: '適合列印在聖誕卡、聚會單張，或直接讓身邊朋友掃描閱讀。',
      downloadQrBtn: '下載高清 QR Code',
      ogTitle: '社交平台連結預覽效果',
      ogSubtitle: '發送網址到 WhatsApp、WeChat 或 Facebook 時會呈現的專屬卡片預覽：',
      ogCardTitle: '一份送給你的聖誕禮物 🎁',
      ogCardDesc: '今年想送你一份特別的聖誕禮物 ❤️ 這是一個關於愛、希望與耶穌降生的溫暖繪本故事。',
    },
    footer: {
      blessing: '願平安、喜樂與愛，在這個聖誕節充滿你的家。',
      accuracyTitle: '聖經忠實性與版權說明',
      accuracyText: '本故事忠實依據新約聖經《路加福音》1–2 章、《馬太福音》1–2 章及《約翰福音》3:16 編寫，清晰區分聖經史實與藝術詮釋（例如牧羊人與東方博士之探訪屬不同時期事件）。頁面中之中文經文均引自《和合本聖經》（繁體，公有領域）。',
      copyright: 'The Greatest Gift — A Christmas Story · 最珍貴的禮物',
    },
  },
  en: {
    brandTitle: 'The Greatest Gift',
    brandSubtitle: 'An Interactive Christmas Story',
    navChapters: 'Chapters',
    navShare: 'Share Card',
    musicOn: 'Music On',
    musicOff: 'Soft Music',
    heroBadge: 'An Interactive Illustrated Christmas Story',
    heroTitle: 'The Greatest Gift',
    heroSubtitle: 'Beneath the quiet starry sky of Bethlehem, rediscover the timeless story of love, hope, and the birth of Jesus Christ.',
    heroPrimaryCta: 'Begin Chapter 1',
    heroSecondaryCta: 'Share Greeting Card',
    scrollHint: 'Scroll gently to read',
    scriptureLabel: 'Biblical Account (Paraphrase)',
    paraphraseDisclaimer: 'Original modern-language paraphrase faithful to Scripture, respecting Bible translation copyrights.',
    chapters: [
      {
        id: 'chapter-1',
        number: '01',
        eyebrow: 'Chapter 1 · 第一章',
        title: 'A Night of Hope',
        subtitle: 'More than presents, lights, and celebrations',
        imageWebp: './images/ch1-bethlehem.webp',
        imageJpg: './images/ch1-bethlehem.jpg',
        imageAlt: 'Ancient Bethlehem village glowing softly under a deep midnight starry sky and radiant star',
        paragraphs: [
          'Every December, streets glow with festive lights, music fills the air, and families gather to exchange gifts. Those moments of warmth and celebration are wonderful—yet in the quiet hours of the night, have you ever wondered where Christmas truly began?',
          'More than two thousand years ago, in the small hillside town of Bethlehem, there were no dazzling city lights or crowded shopping streets. It was a still, ordinary night beneath a vast midnight sky filled with stars.',
          'Yet on that quiet night, a hope far deeper than wrapped presents or seasonal decorations entered the world.',
        ],
      },
      {
        id: 'chapter-2',
        number: '02',
        eyebrow: 'Chapter 2 · 第二章',
        title: 'The Birth of Jesus',
        subtitle: 'The greatest King arrived in the humblest place',
        imageWebp: './images/ch2-manger.webp',
        imageJpg: './images/ch2-manger.jpg',
        imageAlt: 'Mary and Joseph gazing tenderly at baby Jesus resting in a softly glowing wooden manger',
        paragraphs: [
          'When a Roman census required everyone to return to their ancestral town, Joseph traveled from Nazareth to Bethlehem—the town of David—with Mary, who was expecting a child.',
          'The town was crowded with travelers, and there was no guest room available for them. While they were there, the time came for the baby to be born. Mary gave birth to her firstborn son, wrapped him snugly in strips of cloth, and laid him gently in a manger.',
          'He did not arrive in a marble palace guarded by soldiers. He came into a humble place anyone could approach—showing that God came near to ordinary people.',
        ],
        scripture: {
          reference: 'Luke 2:1–7',
          paraphrase: 'While Joseph and Mary were in Bethlehem for the census, she gave birth to her firstborn son, wrapped him in cloths, and placed him in a manger because there was no guest room available for them.',
        },
        historicalNote: 'Scripture specifically mentions the manger (feeding trough). Elements such as a wooden stable and nearby animals reflect gentle artistic tradition portraying that humble setting.',
      },
      {
        id: 'chapter-3',
        number: '03',
        eyebrow: 'Chapter 3 · 第三章',
        title: "The Angels' Good News",
        subtitle: 'Great joy announced for all people',
        imageWebp: './images/ch3-angels.webp',
        imageJpg: './images/ch3-angels.jpg',
        imageAlt: 'Shepherds on the hills near Bethlehem looking up in awe as radiant golden angels illuminate the night sky',
        paragraphs: [
          'Out in the fields nearby, shepherds were keeping watch over their flocks through the cool night. In that era, shepherds were humble, overlooked workers—rarely the first to hear royal news.',
          'Suddenly, the night sky shone with radiant glory and an angel of the Lord appeared. Though they were startled at first, the angel reassured them: "Do not be afraid. I bring you good news of great joy for all people—today in the town of David, a Savior has been born to you; He is Christ the Lord."',
          'Then a vast company of heavenly angels filled the sky, praising God and proclaiming peace on earth. This good news was never reserved for the powerful—it was given for everyone.',
        ],
        scripture: {
          reference: 'Luke 2:8–14',
          paraphrase: 'An angel appeared to shepherds in the fields, telling them not to be afraid because a Savior—Christ the Lord—had been born that day in Bethlehem, followed by a heavenly host praising God and declaring peace on earth.',
        },
      },
      {
        id: 'chapter-4',
        number: '04',
        eyebrow: 'Chapter 4 · 第四章',
        title: 'The Shepherds and the Wise Men',
        subtitle: 'Two distinct journeys, one shared wonder',
        imageWebp: './images/ch4-shepherds.webp',
        imageJpg: './images/ch4-shepherds.jpg',
        imageAlt: 'Shepherds kneeling warmly beside the manger to see baby Jesus',
        paragraphs: [
          'Traditional Christmas scenes often picture the shepherds and the wise men standing side by side at the manger. Reading the Gospels carefully, however, reveals two separate visits that took place at different times.',
        ],
        subScenes: [
          {
            id: 'shepherds',
            label: 'Event 1 · The Night of His Birth',
            title: 'The Shepherds Hurry to the Manger',
            imageWebp: './images/ch4-shepherds.webp',
            imageJpg: './images/ch4-shepherds.jpg',
            imageAlt: 'Humble shepherds kneeling in quiet joy beside Mary, Joseph, and baby Jesus in the manger',
            paragraphs: [
              'As soon as the angels returned to heaven, the shepherds hurried into Bethlehem to see what God had told them about. They found Mary and Joseph, and the baby lying peacefully in the manger.',
              'Overjoyed, they shared the news with everyone they met and returned to their fields praising God, while Mary treasured all these things quietly in her heart.',
            ],
            scripture: {
              reference: 'Luke 2:15–20',
              paraphrase: 'The shepherds hurried to Bethlehem, found Mary, Joseph, and the baby in the manger, spread the word about what the angels had told them, and returned praising God.',
            },
          },
          {
            id: 'wisemen',
            label: 'Event 2 · A Separate Later Visit',
            title: 'The Wise Men Follow the Star from the East',
            imageWebp: './images/ch4-wisemen.webp',
            imageJpg: './images/ch4-wisemen.jpg',
            imageAlt: 'Wise men traveling on camels across moonlit hills following a bright golden star in the night sky',
            paragraphs: [
              'In the Gospel of Matthew, we read of a separate event that happened later. Wise men (magi) from the East observed a remarkable star and made a long journey to honor the newborn king.',
              'By the time the star guided them to Bethlehem, Jesus was a young child living with Mary in a house—no longer a newborn in the manger. Entering the house, the wise men bowed in worship and offered gifts of gold, frankincense, and myrrh.',
            ],
            scripture: {
              reference: 'Matthew 2:1–12',
              paraphrase: 'Wise men from the East followed the star until it stopped over the place where the young child was. Entering the house, they saw the child with Mary, bowed in worship, and presented gold, frankincense, and myrrh.',
            },
            historicalNote: 'Biblical note: Matthew does not state how many wise men came—the tradition of "three" comes from their three gifts—and their visit occurred later in a house, separate from the shepherds on the night of Jesus’ birth.',
          },
        ],
      },
      {
        id: 'chapter-5',
        number: '05',
        eyebrow: 'Chapter 5 · 第五章',
        title: 'Why Jesus Came',
        subtitle: 'The manger was the beginning of God’s greatest love story',
        imageWebp: './images/ch5-hope.webp',
        imageJpg: './images/ch5-hope.jpg',
        imageAlt: 'Golden starlight shining down a peaceful stone path through olive trees toward a luminous dawn horizon',
        paragraphs: [
          'You might wonder what a birth two thousand years ago means for life today. Every one of us knows seasons of weariness, regret, uncertainty, or quiet longing to be deeply loved and truly at peace.',
          'The Bible shares that Jesus came to meet our deepest need. His very name means "the Lord saves." He did not come to stand far away and judge us; He stepped into our world to bring God’s love, forgiveness, and new life within reach of every heart.',
        ],
        pillars: [
          {
            icon: 'heart',
            title: "God's Love for Humanity",
            description: 'God never forgot this busy, hurting world. By sending His Son, He showed that every single person is deeply known and cherished.',
          },
          {
            icon: 'sun',
            title: 'Hope in Difficult Times',
            description: 'Like starlight breaking through the darkest night, Jesus reminds us that even in hard or uncertain seasons, we never walk alone.',
          },
          {
            icon: 'shield',
            title: 'Forgiveness & Salvation',
            description: 'We all fall short and carry burdens we cannot fix alone. Jesus came to forgive, heal, and restore our relationship with God.',
          },
          {
            icon: 'infinity',
            title: 'The Gift of Eternal Life',
            description: 'Through faith in Jesus Christ, God freely offers a gift that never fades—abundant, eternal life with Him.',
          },
        ],
        scripture: {
          reference: 'John 3:16 · Matthew 1:21',
          paraphrase: 'God loved the world so deeply that He gave His one and only Son, so that everyone who believes in Him will not perish but have eternal life. He was named Jesus because He would save His people from their sins.',
        },
      },
    ],
    conclusion: {
      eyebrow: 'Chapter 6 · 第六章',
      title: 'A Gift for You',
      featuredLines: [
        'The most precious gift of Christmas',
        'is not wrapped beneath a tree,',
        "but God's own love given to the world.",
      ],
      featuredEmphasis: 'And that love is Jesus Christ.',
      closingParagraphs: [
        'Thank you for taking these quiet moments to walk through this story of starlight, humility, and love. Whatever this year has held for you, may God’s gentle peace rest over your heart and home.',
        'A true gift can never be earned—it is simply received. Wishing you and your loved ones a warm, peaceful, and hope-filled Christmas.',
      ],
      learnMoreToggle: 'Curious to learn more about Jesus?',
      learnMoreClose: 'Hide reflection notes',
      learnMoreIntro: 'No pressure at all—just a few gentle ways to explore further at your own pace:',
      learnMoreCards: [
        {
          title: 'Read His Story Directly',
          body: 'The Gospel of Luke or the Gospel of John in the Bible are welcoming, readable starting points to discover Jesus’ life and words for yourself.',
        },
        {
          title: 'Chat with a Friend',
          body: 'The friend who shared this Christmas card with you would likely be glad to talk, listen, or answer any honest questions over coffee.',
        },
        {
          title: 'Take a Quiet Moment',
          body: 'Faith is a relationship, not a test. You are always welcome to bring your honest thoughts and questions to God in quiet reflection.',
        },
      ],
      gentlePrayerTitle: 'A Simple Optional Reflection',
      gentlePrayerText: '“Dear God, thank You for reminding me this Christmas that I am loved. If You are real, help me to know Your love, peace, and presence in my life. Amen.”',
      noPressureNote: 'There is no sign-up, no form, and no obligation—just a warm Christmas blessing for you.',
    },
    sharing: {
      eyebrow: 'Pass The Blessing On · 分享祝福',
      title: 'Share This Christmas Gift',
      subtitle: 'Send the animated Christmas card together with the clickable story link on WhatsApp or WeChat.',
      cardPreviewTitle: 'Animated Christmas Greeting Card (9s Seamless Loop)',
      cardPreviewNote: 'Available in GIF, MP4, and WebP formats, optimized for mobile sharing.',
      downloadGif: 'Download GIF',
      downloadMp4: 'Download MP4',
      downloadWebp: 'Download WebP',
      whatsappTipTitle: 'WhatsApp & WeChat Sharing Tip',
      whatsappTipBody: 'Animated GIFs cannot hold clickable links inside WhatsApp or WeChat. Download the greeting card to send in chat, then paste the ready-to-copy message below so your friends get both the animation and the clickable link!',
      messageSectionTitle: 'Ready-to-Copy Greeting Message',
      urlLabel: 'Website URL (auto-detects live domain once deployed; editable for preview)',
      urlHint: 'Tap below to copy the full greeting with a clickable URL.',
      copyMessageBtn: 'Copy Greeting Message',
      copiedMsg: 'Greeting Copied!',
      copyUrlBtn: 'Copy Website Link',
      copiedUrl: 'Link Copied!',
      nativeShareBtn: 'Share via Device',
      whatsappDirectBtn: 'Share on WhatsApp',
      qrTitle: 'Scan QR Code to Open',
      qrSubtitle: 'Great for printed Christmas cards, gatherings, or scanning directly from another phone.',
      downloadQrBtn: 'Download QR Code PNG',
      ogTitle: 'Link Preview Card',
      ogSubtitle: 'When you paste your deployed URL into WhatsApp, WeChat, or social media, recipients see:',
      ogCardTitle: '一份送給你的聖誕禮物 🎁',
      ogCardDesc: '今年想送你一份特別的聖誕禮物 ❤️ 這是一個關於愛、希望與耶穌降生的溫暖繪本故事。',
    },
    footer: {
      blessing: 'May peace, warmth, and hope fill your home this Christmas.',
      accuracyTitle: 'Biblical Accuracy & Copyright Note',
      accuracyText: 'This story faithfully follows Luke 1–2, Matthew 1–2, and John 3:16, clearly distinguishing biblical narrative from artistic tradition (such as the shepherds’ visit and the wise men’s later visit being separate events). Traditional Chinese scripture quotations are taken from the Chinese Union Version (CUV, public domain); English summaries use original paraphrases respecting Bible translation copyrights.',
      copyright: 'The Greatest Gift — A Christmas Story · 最珍貴的禮物',
    },
  },
};
