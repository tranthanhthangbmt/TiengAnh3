(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  App.UNIT11 = {
    id: 'unit11',
    unitLabel: 'Unit 11: My family',
    vnSubtitle: 'Gia đình của tôi (Trang 6–11 SGK)',
    vocabulary: {
      family: [
        { word: 'mother', ipa: '/ˈmʌðə/', meaning: 'mẹ', emoji: '👩', img: 'assets/unit11/l1_act2_mother.png', example: "It's my mother." },
        { word: 'father', ipa: '/ˈfɑːðə/', meaning: 'bố', emoji: '👨', img: 'assets/unit11/l1_act2_father.png', example: "It's my father." },
        { word: 'brother', ipa: '/ˈbrʌðə/', meaning: 'anh trai / em trai', emoji: '👦', img: 'assets/unit11/l1_act2_brother.png', example: "It's my brother." },
        { word: 'sister', ipa: '/ˈsɪstə/', meaning: 'chị gái / em gái', emoji: '👧', img: 'assets/unit11/l1_act2_sister.png', example: "It's my sister." }
      ],
      numbers: [
        { num: 11, word: 'eleven', ipa: '/ɪˈlevn/', meaning: 'số mười một (11)' },
        { num: 12, word: 'twelve', ipa: '/twelv/', meaning: 'số mười hai (12)' },
        { num: 13, word: 'thirteen', ipa: '/ˌθɜːˈtiːn/', meaning: 'số mười ba (13)' },
        { num: 14, word: 'fourteen', ipa: '/ˌfɔːˈtiːn/', meaning: 'số mười bốn (14)' },
        { num: 15, word: 'fifteen', ipa: '/ˌfɪfˈtiːn/', meaning: 'số mười lăm (15)' },
        { num: 16, word: 'sixteen', ipa: '/ˌsɪksˈtiːn/', meaning: 'số mười sáu (16)' },
        { num: 17, word: 'seventeen', ipa: '/ˌsevnˈtiːn/', meaning: 'số mười bảy (17)' },
        { num: 18, word: 'eighteen', ipa: '/ˌeɪˈtiːn/', meaning: 'số mười tám (18)' },
        { num: 19, word: 'nineteen', ipa: '/ˌnaɪnˈtiːn/', meaning: 'số mười chín (19)' },
        { num: 20, word: 'twenty', ipa: '/ˈtwenti/', meaning: 'số hai mươi (20)' }
      ],
      extras: [
        { word: 'old', ipa: '/əʊld/', meaning: '(bao nhiêu) tuổi; cũ', emoji: '🎂', example: 'How old is your brother?' },
        { word: 'sure', ipa: '/ʃʊə/', meaning: 'chắc chắn', emoji: '🤔', example: 'Are you sure?' }
      ]
    },

    lessons: [
      {
        id: 'lesson1',
        title: 'Lesson 1',
        vnTitle: 'Hỏi về thành viên trong gia đình (Who\'s this / that?)',
        pages: 'Trang 6 – 7',
        grammarTip: {
          title: 'Ghi nhớ nhanh Lesson 1',
          points: [
            "<strong>Who's this?</strong> (Đây là ai?) → Dùng khi người được hỏi ở <strong>gần</strong>.",
            "<strong>Who's that?</strong> (Kia là ai?) → Dùng khi người được hỏi ở <strong>xa</strong>.",
            "Trả lời: <strong>It's my + [thành viên gia đình].</strong> (Đó là ... của mình.)"
          ]
        },
        activities: {
          act1: {
            title: '1. Look, listen and repeat',
            vnTitle: 'Nhìn, nghe và nhắc lại (Track 2)',
            scenes: [
              {
                label: 'a',
                img: 'assets/unit11/l1_act1_a.png',
                caption: 'Mary và Lucy xem ảnh trên máy tính bảng',
                lines: [
                  { speaker: 'Mary', voiceVariant: 'A', en: "Who's this?", vn: 'Đây là ai vậy?' },
                  { speaker: 'Lucy', voiceVariant: 'B', en: "It's my sister.", vn: 'Đó là em gái của mình.' }
                ]
              },
              {
                label: 'b',
                img: 'assets/unit11/l1_act1_b.png',
                caption: 'Nam và Mai chỉ ra bạn trai đang đá bóng ở đằng xa',
                lines: [
                  { speaker: 'Nam', voiceVariant: 'B', en: "Who's that?", vn: 'Kia là ai vậy?' },
                  { speaker: 'Mai', voiceVariant: 'A', en: "It's my brother.", vn: 'Đó là anh/em trai của mình.' }
                ]
              }
            ]
          },
          act2: {
            title: '2. Listen, point and say',
            vnTitle: 'Nghe, chỉ và nói (Track 3)',
            patternQ: "Who's this / that?",
            patternA: "It's my ___.",
            cards: [
              { label: 'a', word: 'mother', ipa: '/ˈmʌðə/', vn: 'mẹ', img: 'assets/unit11/l1_act2_mother.png', q: "Who's this?", a: "It's my mother." },
              { label: 'b', word: 'father', ipa: '/ˈfɑːðə/', vn: 'bố', img: 'assets/unit11/l1_act2_father.png', q: "Who's this?", a: "It's my father." },
              { label: 'c', word: 'brother', ipa: '/ˈbrʌðə/', vn: 'anh / em trai', img: 'assets/unit11/l1_act2_brother.png', q: "Who's that?", a: "It's my brother." },
              { label: 'd', word: 'sister', ipa: '/ˈsɪstə/', vn: 'chị / em gái', img: 'assets/unit11/l1_act2_sister.png', q: "Who's that?", a: "It's my sister." }
            ]
          },
          act3: {
            title: "3. Let's talk",
            vnTitle: 'Cùng nói theo tranh công viên (Chạm vào từng người trong tranh!)',
            img: 'assets/unit11/l1_act3_park.png',
            hotspots: [
              { id: 'hs_father', label: 'Bố', x: 24, y: 46, q: "Who's that?", a: "It's my father.", vn: 'Kia là ai? – Đó là bố của mình (ở xa trên ghế đá).' },
              { id: 'hs_mother', label: 'Mẹ', x: 29, y: 50, q: "Who's that?", a: "It's my mother.", vn: 'Kia là ai? – Đó là mẹ của mình (ở xa trên ghế đá).' },
              { id: 'hs_brother', label: 'Em trai', x: 47, y: 65, q: "Who's this?", a: "It's my brother.", vn: 'Đây là ai? – Đó là em trai của mình (đang chơi cầu lông).' },
              { id: 'hs_sister', label: 'Chị gái', x: 75, y: 60, q: "Who's this?", a: "It's my sister.", vn: 'Đây là ai? – Đó là chị gái của mình (đang chơi cầu lông).' }
            ]
          },
          act4: {
            title: '4. Listen and tick',
            vnTitle: 'Nghe và đánh dấu tick (Track 4 – Chấm điểm ngay)',
            questions: [
              {
                id: 'l1_q1',
                prompt: 'Câu 1: Bấm loa để nghe và chọn hình đúng (a hoặc b)',
                audioLines: [
                  { text: "Who's this?", voiceVariant: 'A' },
                  { text: "It's my father.", voiceVariant: 'B' }
                ],
                transcript: "A: Who's this? — B: It's my father.",
                answer: 'a',
                options: [
                  { key: 'a', img: 'assets/unit11/l1_act4_1a.png', caption: 'father (bố)' },
                  { key: 'b', img: 'assets/unit11/l1_act4_1b.png', caption: 'brother (anh/em trai)' }
                ],
                explain: "Trong đoạn nghe có câu 'It's my father.' (Đó là bố của mình) → chọn hình a."
              },
              {
                id: 'l1_q2',
                prompt: 'Câu 2: Bấm loa để nghe và chọn hình đúng (a hoặc b)',
                audioLines: [
                  { text: "Who's that?", voiceVariant: 'A' },
                  { text: "It's my sister.", voiceVariant: 'B' }
                ],
                transcript: "A: Who's that? — B: It's my sister.",
                answer: 'b',
                options: [
                  { key: 'a', img: 'assets/unit11/l1_act4_2a.png', caption: 'mother (mẹ)' },
                  { key: 'b', img: 'assets/unit11/l1_act4_2b.png', caption: 'sister (em gái)' }
                ],
                explain: "Trong đoạn nghe có câu 'It's my sister.' (Đó là em gái của mình) → chọn hình b."
              }
            ]
          },
          act5: {
            title: '5. Look, complete and read',
            vnTitle: 'Nhìn tranh, điền từ còn thiếu và đọc to (Chấm điểm ngay)',
            wordBank: ['mother', 'father', 'sister', 'brother'],
            items: [
              {
                id: 'l1_c1',
                num: 1,
                img: 'assets/unit11/l1_act5_1.png',
                q: "A: Who's this?",
                prefix: "B: It's my ",
                suffix: '.',
                answer: 'mother',
                vnHint: 'Mẹ đang phơi quần áo'
              },
              {
                id: 'l1_c2',
                num: 2,
                img: 'assets/unit11/l1_act5_2.png',
                q: "A: Who's that?",
                prefix: "B: It's my ",
                suffix: '.',
                answer: 'father',
                vnHint: 'Bố đang rửa xe ô tô đỏ'
              },
              {
                id: 'l1_c3',
                num: 3,
                img: 'assets/unit11/l1_act5_3.png',
                q: "A: Who's this?",
                prefix: "B: It's my ",
                suffix: '.',
                answer: 'sister',
                vnHint: 'Em gái đang cầm búp bê'
              },
              {
                id: 'l1_c4',
                num: 4,
                img: 'assets/unit11/l1_act5_4.png',
                q: "A: Who's that?",
                prefix: "B: It's my ",
                suffix: '.',
                answer: 'brother',
                vnHint: 'Anh/em trai đang đạp xe'
              }
            ]
          },
          act6: {
            title: "6. Let's sing: My family",
            vnTitle: 'Cùng hát bài "My family" (Track 5)',
            songTitle: 'My family',
            imgs: ['assets/unit11/l1_act6_kids.png', 'assets/unit11/l1_act6_parents.png'],
            stanzas: [
              [
                { en: "Who's this?", vn: 'Đây là ai?' },
                { en: "It's my brother.", vn: 'Là anh/em trai của mình.' },
                { en: "Who's this?", vn: 'Đây là ai?' },
                { en: "It's my sister.", vn: 'Là chị/em gái của mình.' },
                { en: 'My brother and my sister.', vn: 'Anh/em trai và chị/em gái của mình.' }
              ],
              [
                { en: "Who's that?", vn: 'Kia là ai?' },
                { en: "It's my mother.", vn: 'Là mẹ của mình.' },
                { en: "Who's that?", vn: 'Kia là ai?' },
                { en: "It's my father.", vn: 'Là bố của mình.' },
                { en: 'My mother and my father.', vn: 'Mẹ và bố của mình.' }
              ]
            ]
          }
        }
      },

      {
        id: 'lesson2',
        title: 'Lesson 2',
        vnTitle: 'Hỏi và trả lời về tuổi (Số 11 – 20)',
        pages: 'Trang 8 – 9',
        grammarTip: {
          title: 'Ghi nhớ nhanh Lesson 2',
          points: [
            '<strong>How old is he?</strong> (Anh ấy / em trai ấy bao nhiêu tuổi?) → <strong>He\'s ... years old.</strong>',
            '<strong>How old is she?</strong> (Chị ấy / em gái ấy bao nhiêu tuổi?) → <strong>She\'s ... years old.</strong>',
            'Có thể hỏi cụ thể: <strong>How old is your brother / sister?</strong>',
            '<strong>Are you sure?</strong> → Bạn có chắc không?'
          ]
        },
        activities: {
          act1: {
            title: '1. Look, listen and repeat',
            vnTitle: 'Nhìn, nghe và nhắc lại (Track 6)',
            scenes: [
              {
                label: 'a',
                img: 'assets/unit11/l2_act1_a.png',
                caption: 'Ben giới thiệu chị gái đang ngồi máy tính cho Minh',
                lines: [
                  { speaker: 'Ben', voiceVariant: 'B', en: 'This is my sister.', vn: 'Đây là chị gái của mình.' },
                  { speaker: 'Minh', voiceVariant: 'A', en: 'How old is she?', vn: 'Chị ấy bao nhiêu tuổi?' },
                  { speaker: 'Ben', voiceVariant: 'B', en: "She's thirteen years old.", vn: 'Chị ấy mười ba tuổi.' }
                ]
              },
              {
                label: 'b',
                img: 'assets/unit11/l2_act1_b.png',
                caption: 'Bill và Mary nói chuyện về anh trai đang vẽ tranh',
                lines: [
                  { speaker: 'Bill', voiceVariant: 'B', en: 'How old is your brother?', vn: 'Anh trai của bạn bao nhiêu tuổi?' },
                  { speaker: 'Mary', voiceVariant: 'A', en: "He's twenty years old.", vn: 'Anh ấy hai mươi tuổi.' },
                  { speaker: 'Bill', voiceVariant: 'B', en: 'Are you sure?', vn: 'Bạn có chắc không?' }
                ]
              }
            ]
          },
          act2: {
            title: '2. Listen, point and say',
            vnTitle: 'Nghe, chỉ và nói các số 11 – 20 (Track 7)',
            patternQ: 'How old is he / she?',
            patternA: "He's / She's ___.",
            cards: [
              { label: 'a', word: 'twelve', num: 12, pronoun: 'she', img: 'assets/unit11/l2_act2_12.png', q: 'How old is she?', a: "She's twelve." },
              { label: 'b', word: 'fourteen', num: 14, pronoun: 'he', img: 'assets/unit11/l2_act2_14.png', q: 'How old is he?', a: "He's fourteen." },
              { label: 'c', word: 'eighteen', num: 18, pronoun: 'she', img: 'assets/unit11/l2_act2_18.png', q: 'How old is she?', a: "She's eighteen." },
              { label: 'd', word: 'nineteen', num: 19, pronoun: 'he', img: 'assets/unit11/l2_act2_19.png', q: 'How old is he?', a: "He's nineteen." }
            ]
          },
          act3: {
            title: "3. Let's talk",
            vnTitle: 'Cùng nói ở sân chơi (Chạm vào từng người để hỏi và đáp về tuổi!)',
            img: 'assets/unit11/l2_act3_playground.png',
            hotspots: [
              { id: 'pg_sister', label: 'Chị gái (trái)', x: 18, y: 55, q: 'How old is she?', a: "She's thirteen years old.", vn: 'Chị ấy bao nhiêu tuổi? – Chị ấy 13 tuổi.' },
              { id: 'pg_ben', label: 'Em trai (cầu trượt)', x: 30, y: 62, q: 'How old is he?', a: "He's nine years old.", vn: 'Bạn ấy bao nhiêu tuổi? – Bạn ấy 9 tuổi.' },
              { id: 'pg_girl', label: 'Em gái (vòng quay)', x: 66, y: 54, q: 'How old is she?', a: "She's eight years old.", vn: 'Em ấy bao nhiêu tuổi? – Em ấy 8 tuổi.' },
              { id: 'pg_brother', label: 'Anh trai (phải)', x: 85, y: 45, q: 'How old is he?', a: "He's seventeen years old.", vn: 'Anh ấy bao nhiêu tuổi? – Anh ấy 17 tuổi.' }
            ]
          },
          act4: {
            title: '4. Listen and number',
            vnTitle: 'Nghe và đánh số 1 – 4 cho đúng bức tranh (Track 8)',
            audioItems: [
              {
                num: 1,
                targetKey: 'a',
                lines: [
                  { text: 'How old is your sister?', voiceVariant: 'A' },
                  { text: "She's eleven years old.", voiceVariant: 'B' }
                ],
                transcript: "1. How old is your sister? — She's eleven years old."
              },
              {
                num: 2,
                targetKey: 'd',
                lines: [
                  { text: 'How old is your brother?', voiceVariant: 'A' },
                  { text: "He's nineteen years old.", voiceVariant: 'B' }
                ],
                transcript: "2. How old is your brother? — He's nineteen years old."
              },
              {
                num: 3,
                targetKey: 'c',
                lines: [
                  { text: 'How old is he?', voiceVariant: 'A' },
                  { text: "He's twelve years old.", voiceVariant: 'B' }
                ],
                transcript: "3. How old is he? — He's twelve years old."
              },
              {
                num: 4,
                targetKey: 'b',
                lines: [
                  { text: 'How old is she?', voiceVariant: 'A' },
                  { text: "She's eighteen years old.", voiceVariant: 'B' }
                ],
                transcript: "4. How old is she? — She's eighteen years old."
              }
            ],
            pictures: [
              { key: 'a', img: 'assets/unit11/l2_act4_a.png', caption: 'Bạn gái áo vàng (11 tuổi)', correctNum: 1 },
              { key: 'b', img: 'assets/unit11/l2_act4_b.png', caption: 'Chị gái áo kẻ (18 tuổi)', correctNum: 4 },
              { key: 'c', img: 'assets/unit11/l2_act4_c.png', caption: 'Bạn trai áo xám (12 tuổi)', correctNum: 3 },
              { key: 'd', img: 'assets/unit11/l2_act4_d.png', caption: 'Anh trai áo sơ mi trắng (19 tuổi)', correctNum: 2 }
            ]
          },
          act5: {
            title: '5. Look, complete and read',
            vnTitle: 'Nhìn số nến trên bánh sinh nhật, điền từ và đọc to',
            wordBank: ['eleven', 'twelve', 'fifteen', 'eighteen', 'How', 'old'],
            items: [
              {
                id: 'l2_c1',
                num: 1,
                img: 'assets/unit11/l2_act5_1.png',
                qParts: [{ text: 'A: How old is your sister?' }],
                aParts: [{ text: "B: She's " }, { blankId: 'b1', answer: 'eleven' }, { text: ' years old.' }],
                spoken: "How old is your sister? She's eleven years old."
              },
              {
                id: 'l2_c2',
                num: 2,
                img: 'assets/unit11/l2_act5_2.png',
                qParts: [{ text: 'A: How old is your brother?' }],
                aParts: [{ text: "B: He's " }, { blankId: 'b2', answer: 'twelve' }, { text: ' years old.' }],
                spoken: "How old is your brother? He's twelve years old."
              },
              {
                id: 'l2_c3',
                num: 3,
                img: 'assets/unit11/l2_act5_3.png',
                qParts: [{ text: 'A: How ' }, { blankId: 'b3a', answer: 'old' }, { text: ' is your sister?' }],
                aParts: [{ text: "B: She's " }, { blankId: 'b3b', answer: 'eighteen' }, { text: ' years old.' }],
                spoken: "How old is your sister? She's eighteen years old."
              },
              {
                id: 'l2_c4',
                num: 4,
                img: 'assets/unit11/l2_act5_4.png',
                qParts: [{ text: 'A: ' }, { blankId: 'b4a', answer: 'How' }, { text: ' ' }, { blankId: 'b4b', answer: 'old' }, { text: ' is your brother?' }],
                aParts: [{ text: "B: He's " }, { blankId: 'b4c', answer: 'fifteen' }, { text: ' years old.' }],
                spoken: "How old is your brother? He's fifteen years old."
              }
            ]
          },
          act6: {
            title: "6. Let's play: Board race",
            vnTitle: 'Trò chơi "Đua bảng" — Phân loại nhanh Family (Gia đình) hay Number (Số đếm)!',
            img: 'assets/unit11/l2_act6_board.png',
            cards: [
              { word: 'mother', category: 'Family', vn: 'mẹ' },
              { word: 'eleven', category: 'Number', vn: '11' },
              { word: 'father', category: 'Family', vn: 'bố' },
              { word: 'twelve', category: 'Number', vn: '12' },
              { word: 'sister', category: 'Family', vn: 'chị/em gái' },
              { word: 'fifteen', category: 'Number', vn: '15' },
              { word: 'brother', category: 'Family', vn: 'anh/em trai' },
              { word: 'eighteen', category: 'Number', vn: '18' },
              { word: 'thirteen', category: 'Number', vn: '13' },
              { word: 'twenty', category: 'Number', vn: '20' }
            ]
          }
        }
      },

      {
        id: 'lesson3',
        title: 'Lesson 3',
        vnTitle: 'Ngữ âm (o / ure), Đọc hiểu & Dự án gia đình',
        pages: 'Trang 10 – 11',
        grammarTip: {
          title: 'Ngữ âm trọng tâm Lesson 3',
          points: [
            'Âm <strong>o</strong> (/əʊ/) trong <strong>old</strong> → <em>How <strong>o</strong>ld is your brother?</em>',
            'Âm <strong>ure</strong> (/ʊə/) trong <strong>sure</strong> → <em>Are you s<strong>ure</strong>?</em>'
          ]
        },
        activities: {
          act1: {
            title: '1. Listen and repeat',
            vnTitle: 'Nghe và nhắc lại ngữ âm (Track 9)',
            phonics: [
              { sound: 'o', ipa: '/əʊ/', word: 'old', highlight: 'o', sentence: 'How old is your brother?', vn: 'Anh/em trai của bạn bao nhiêu tuổi?' },
              { sound: 'ure', ipa: '/ʊə/', word: 'sure', highlight: 'ure', sentence: 'Are you sure?', vn: 'Bạn có chắc không?' }
            ]
          },
          act2: {
            title: '2. Listen and circle',
            vnTitle: 'Nghe và khoanh tròn đáp án đúng (Track 10)',
            questions: [
              {
                id: 'l3_q1',
                num: 1,
                audioText: 'Are you sure?',
                options: [
                  { key: 'a', text: "I'm ten years old." },
                  { key: 'b', text: "I'm sure." },
                  { key: 'c', text: 'Are you sure?' }
                ],
                answer: 'c',
                explain: 'Âm thanh đọc câu hỏi "Are you sure?" → chọn c.'
              },
              {
                id: 'l3_q2',
                num: 2,
                audioText: "I'm fourteen years old.",
                options: [
                  { key: 'a', text: 'Are you sure?' },
                  { key: 'b', text: "I'm fourteen years old." },
                  { key: 'c', text: "I'm twelve years old." }
                ],
                answer: 'b',
                explain: 'Âm thanh đọc "I\'m fourteen years old." (14 tuổi) → chọn b.'
              }
            ]
          },
          act3: {
            title: "3. Let's chant",
            vnTitle: 'Đọc vè theo nhịp (Track 11)',
            img: 'assets/unit11/l3_act3_chant.png',
            stanzas: [
              [
                { en: 'How old is your brother?', vn: 'Anh trai bạn bao nhiêu tuổi?' },
                { en: "He's sixteen. He's sixteen.", vn: 'Anh ấy mười sáu tuổi.' },
                { en: 'Are you sure?', vn: 'Bạn chắc chứ?' },
                { en: 'Are you sure?', vn: 'Bạn chắc chứ?' }
              ],
              [
                { en: 'How old is your sister?', vn: 'Chị gái bạn bao nhiêu tuổi?' },
                { en: "She's fifteen. She's fifteen.", vn: 'Chị ấy mười lăm tuổi.' },
                { en: 'Are you sure?', vn: 'Bạn chắc chứ?' },
                { en: 'Are you sure?', vn: 'Bạn chắc chứ?' }
              ]
            ]
          },
          act4: {
            title: '4. Read and complete',
            vnTitle: 'Đọc đoạn văn và điền từ thích hợp từ ngân hàng từ',
            img: 'assets/unit11/l3_act4_photo.png',
            wordBank: ['am', 'my', 'old', 'sister'],
            segments: [
              { text: 'Look at the photo. This is (1) ' },
              { blankId: 'r1', answer: 'my' },
              { text: ' brother. He is seventeen years old. This is my (2) ' },
              { blankId: 'r2', answer: 'sister' },
              { text: '. She is twenty years (3) ' },
              { blankId: 'r3', answer: 'old' },
              { text: '. And this is me. I (4) ' },
              { blankId: 'r4', answer: 'am' },
              { text: ' eight years old.' }
            ],
            fullText: 'Look at the photo. This is my brother. He is seventeen years old. This is my sister. She is twenty years old. And this is me. I am eight years old.'
          },
          act5: {
            title: "5. Let's write",
            vnTitle: 'Tập viết đoạn giới thiệu về em và anh/chị/em của mình',
            sample: {
              myName: 'Cherry',
              myAge: 'eight',
              relType: 'sister',
              relName: 'Linh',
              relPronoun: 'She',
              relAge: 'twelve'
            }
          },
          act6: {
            title: '6. Project: My family photo',
            vnTitle: 'Dự án: Giới thiệu bức ảnh gia đình em',
            img: 'assets/unit11/l3_act6_family.png'
          }
        }
      }
    ],

    practiceGames: {
      listeningQuiz: [
        {
          id: 'p_lis_1',
          prompt: 'Nghe câu nói và chọn thành viên gia đình đúng:',
          audioText: "Who's this? It's my mother.",
          options: [
            { key: 'mother', label: 'mother (mẹ)', img: 'assets/unit11/l1_act2_mother.png' },
            { key: 'father', label: 'father (bố)', img: 'assets/unit11/l1_act2_father.png' },
            { key: 'sister', label: 'sister (chị/em gái)', img: 'assets/unit11/l1_act2_sister.png' },
            { key: 'brother', label: 'brother (anh/em trai)', img: 'assets/unit11/l1_act2_brother.png' }
          ],
          answer: 'mother',
          explain: "Người nói nhắc đến 'mother' (mẹ)."
        },
        {
          id: 'p_lis_2',
          prompt: 'Nghe tuổi của bạn nhỏ và chọn số đúng:',
          audioText: "How old is she? She's fifteen years old.",
          options: [
            { key: '13', label: '13 – thirteen' },
            { key: '14', label: '14 – fourteen' },
            { key: '15', label: '15 – fifteen' },
            { key: '16', label: '16 – sixteen' }
          ],
          answer: '15',
          explain: "'fifteen' nghĩa là số 15."
        },
        {
          id: 'p_lis_3',
          prompt: 'Nghe xem người nói đang nhắc tới ai:',
          audioText: "Who's that? It's my brother. He's eleven years old.",
          options: [
            { key: 'b11', label: 'Brother – 11 tuổi', img: 'assets/unit11/l1_act4_1b.png' },
            { key: 'f', label: 'Father – Bố', img: 'assets/unit11/l1_act4_1a.png' },
            { key: 's11', label: 'Sister – 11 tuổi', img: 'assets/unit11/l1_act4_2b.png' },
            { key: 'm', label: 'Mother – Mẹ', img: 'assets/unit11/l1_act4_2a.png' }
          ],
          answer: 'b11',
          explain: "'It's my brother. He's eleven years old.' → Anh/em trai 11 tuổi."
        },
        {
          id: 'p_lis_4',
          prompt: 'Nghe số tuổi và chọn đáp án chính xác:',
          audioText: "How old is your brother? He's twenty years old.",
          options: [
            { key: '12', label: '12 – twelve' },
            { key: '18', label: '18 – eighteen' },
            { key: '19', label: '19 – nineteen' },
            { key: '20', label: '20 – twenty' }
          ],
          answer: '20',
          explain: "'twenty' là số 20."
        },
        {
          id: 'p_lis_5',
          prompt: 'Nghe câu ngữ âm và chọn câu đúng:',
          audioText: 'Are you sure?',
          options: [
            { key: 'c1', text: 'How old is he?' },
            { key: 'c2', text: 'Are you sure?' },
            { key: 'c3', text: "I'm twelve years old." },
            { key: 'c4', text: "It's my sister." }
          ],
          answer: 'c2',
          explain: "Âm /ʊə/ trong 'sure' → 'Are you sure?' (Bạn có chắc không?)."
        },
        {
          id: 'p_lis_6',
          prompt: 'Nghe câu hỏi và chọn tuổi đúng của chị gái:',
          audioText: "This is my sister. She's eighteen years old.",
          options: [
            { key: '17', label: '17 – seventeen' },
            { key: '18', label: '18 – eighteen' },
            { key: '19', label: '19 – nineteen' },
            { key: '11', label: '11 – eleven' }
          ],
          answer: '18',
          explain: "'eighteen' nghĩa là 18."
        },
        {
          id: 'p_lis_7',
          prompt: 'Nghe câu giới thiệu và chọn câu trả lời khớp nhất:',
          audioText: "Who's that? It's my father.",
          options: [
            { key: 'father', label: "It's my father.", img: 'assets/unit11/l1_act5_2.png' },
            { key: 'mother', label: "It's my mother.", img: 'assets/unit11/l1_act5_1.png' },
            { key: 'brother', label: "It's my brother.", img: 'assets/unit11/l1_act5_4.png' },
            { key: 'sister', label: "It's my sister.", img: 'assets/unit11/l1_act5_3.png' }
          ],
          answer: 'father',
          explain: "Người nói nhắc đến 'father' (bố)."
        },
        {
          id: 'p_lis_8',
          prompt: 'Nghe và chọn số tuổi chính xác:',
          audioText: "He's thirteen years old.",
          options: [
            { key: '13', label: '13 – thirteen' },
            { key: '30', label: '30 – thirty' },
            { key: '14', label: '14 – fourteen' },
            { key: '12', label: '12 – twelve' }
          ],
          answer: '13',
          explain: "'thirteen' là số 13 (nhấn trọng âm ở -teen)."
        }
      ],

      matchingPairs: [
        { id: 'm1', en: 'mother', vn: 'mẹ', emoji: '👩' },
        { id: 'm2', en: 'father', vn: 'bố', emoji: '👨' },
        { id: 'm3', en: 'brother', vn: 'anh / em trai', emoji: '👦' },
        { id: 'm4', en: 'sister', vn: 'chị / em gái', emoji: '👧' },
        { id: 'm5', en: 'eleven', vn: 'số 11', emoji: '1️⃣1️⃣' },
        { id: 'm6', en: 'twelve', vn: 'số 12', emoji: '1️⃣2️⃣' },
        { id: 'm7', en: 'fifteen', vn: 'số 15', emoji: '1️⃣5️⃣' },
        { id: 'm8', en: 'twenty', vn: 'số 20', emoji: '2️⃣0️⃣' }
      ],

      sentenceBuilder: [
        { id: 'sb1', vn: 'Đây là ai vậy?', tokens: ["Who's", 'this', '?'], spoken: "Who's this?" },
        { id: 'sb2', vn: 'Kia là ai vậy?', tokens: ["Who's", 'that', '?'], spoken: "Who's that?" },
        { id: 'sb3', vn: 'Đó là mẹ của mình.', tokens: ["It's", 'my', 'mother', '.'], spoken: "It's my mother." },
        { id: 'sb4', vn: 'Chị ấy bao nhiêu tuổi?', tokens: ['How', 'old', 'is', 'she', '?'], spoken: 'How old is she?' },
        { id: 'sb5', vn: 'Anh trai của bạn bao nhiêu tuổi?', tokens: ['How', 'old', 'is', 'your', 'brother', '?'], spoken: 'How old is your brother?' },
        { id: 'sb6', vn: 'Anh ấy mười chín tuổi.', tokens: ["He's", 'nineteen', 'years', 'old', '.'], spoken: "He's nineteen years old." },
        { id: 'sb7', vn: 'Chị ấy mười bốn tuổi.', tokens: ["She's", 'fourteen', 'years', 'old', '.'], spoken: "She's fourteen years old." },
        { id: 'sb8', vn: 'Bạn có chắc không?', tokens: ['Are', 'you', 'sure', '?'], spoken: 'Are you sure?' }
      ],

      numbersChallenge: [
        { id: 'n1', num: 11, answer: 'eleven', options: ['eleven', 'twelve', 'thirteen', 'seven'], hint: 'Bắt đầu bằng e...' },
        { id: 'n2', num: 12, answer: 'twelve', options: ['twenty', 'twelve', 'two', 'thirteen'], hint: 'Cẩn thận nhầm với twenty (20) nhé!' },
        { id: 'n3', num: 13, answer: 'thirteen', options: ['thirteen', 'fourteen', 'fifteen', 'ten'], hint: 'Số 13 trong tiếng Anh là thir-teen.' },
        { id: 'n4', num: 14, answer: 'fourteen', options: ['four', 'fourteen', 'fifteen', 'sixteen'], hint: 'four + teen' },
        { id: 'n5', num: 15, answer: 'fifteen', options: ['fiveteen', 'fifteen', 'fourteen', 'fifty'], hint: 'Lưu ý: viết là fif-teen (không phải fiveteen).' },
        { id: 'n6', num: 16, answer: 'sixteen', options: ['sixteen', 'seventeen', 'sixty', 'six'], hint: 'six + teen' },
        { id: 'n7', num: 17, answer: 'seventeen', options: ['eleven', 'sixteen', 'seventeen', 'eighteen'], hint: 'seven + teen' },
        { id: 'n8', num: 18, answer: 'eighteen', options: ['eightteen', 'eighteen', 'nineteen', 'eight'], hint: 'eight + een (chỉ có 1 chữ t ở giữa).' },
        { id: 'n9', num: 19, answer: 'nineteen', options: ['nineteen', 'ninety', 'nine', 'eighteen'], hint: 'nine + teen' },
        { id: 'n10', num: 20, answer: 'twenty', options: ['twelve', 'two', 'twenty', 'nineteen'], hint: 'Số hai mươi tròn chục!' }
      ],

      grammarQuiz: [
        {
          id: 'g1',
          question: "A: Who's ____? (Chỉ bạn ở gần) — B: It's my sister.",
          options: ['this', 'that', 'he', 'old'],
          answer: 'this',
          explain: "Dùng 'this' để hỏi người ở gần (Đây là ai?)."
        },
        {
          id: 'g2',
          question: 'A: How old is your brother? — B: ____ is sixteen years old.',
          options: ['She', 'He', 'It', 'My'],
          answer: 'He',
          explain: "'brother' là nam (anh/em trai) nên dùng đại từ 'He'."
        },
        {
          id: 'g3',
          question: 'A: How old is your mother? — B: ____ thirty-five years old.',
          options: ["He's", "She's", "It's", 'I am'],
          answer: "She's",
          explain: "'mother' là nữ (mẹ) nên dùng 'She's' (She is)."
        },
        {
          id: 'g4',
          question: 'This is ____ brother. He is eleven years old.',
          options: ['am', 'my', 'old', 'are'],
          answer: 'my',
          explain: "'my brother' = anh/em trai của mình."
        },
        {
          id: 'g5',
          question: 'I ____ eight years old.',
          options: ['is', 'are', 'am', 'old'],
          answer: 'am',
          explain: "Đi với chủ ngữ 'I' luôn dùng động từ to-be 'am' (I am)."
        },
        {
          id: 'g6',
          question: 'A: ____ is your sister? — B: She is twenty years old.',
          options: ['Who', 'How old', 'What', 'Sure'],
          answer: 'How old',
          explain: "Câu trả lời nói về tuổi ('twenty years old') nên câu hỏi là 'How old'."
        },
        {
          id: 'g7',
          question: 'Chọn từ chứa âm /ʊə/ giống trong Lesson 3:',
          options: ['old', 'sure', 'brother', 'twelve'],
          answer: 'sure',
          explain: "Trong Lesson 3: 'ure' trong 'sure' phát âm là /ʊə/."
        },
        {
          id: 'g8',
          question: "Hoàn thành câu: 'How old ____ your sister?'",
          options: ['am', 'is', 'are', 'my'],
          answer: 'is',
          explain: "'your sister' là số ít (1 người) nên dùng 'is'."
        }
      ],

      miniTest: [
        {
          id: 'mt1',
          type: 'listen',
          prompt: 'Câu 1 (Nghe): Bấm loa nghe và chọn người được nhắc tới:',
          audioText: "Who's that? It's my father.",
          options: [
            { key: 'father', label: 'father (bố)', img: 'assets/unit11/l1_act2_father.png' },
            { key: 'mother', label: 'mother (mẹ)', img: 'assets/unit11/l1_act2_mother.png' },
            { key: 'brother', label: 'brother (anh/em trai)', img: 'assets/unit11/l1_act2_brother.png' },
            { key: 'sister', label: 'sister (chị/em gái)', img: 'assets/unit11/l1_act2_sister.png' }
          ],
          answer: 'father',
          explain: "Nghe được 'It's my father.' → bố."
        },
        {
          id: 'mt2',
          type: 'listen',
          prompt: 'Câu 2 (Nghe): Bạn gái trong câu nói bao nhiêu tuổi?',
          audioText: "How old is she? She's fourteen years old.",
          options: [
            { key: '13', label: '13 (thirteen)' },
            { key: '14', label: '14 (fourteen)' },
            { key: '15', label: '15 (fifteen)' },
            { key: '18', label: '18 (eighteen)' }
          ],
          answer: '14',
          explain: "'fourteen' là 14."
        },
        {
          id: 'mt3',
          type: 'mcq',
          prompt: 'Câu 3 (Từ vựng): Nhìn tranh bánh sinh nhật có số 18, chọn chữ tiếng Anh đúng:',
          img: 'assets/unit11/l2_act5_3.png',
          options: [
            { key: 'eighteen', label: 'eighteen' },
            { key: 'eight', label: 'eight' },
            { key: 'nineteen', label: 'nineteen' },
            { key: 'eleven', label: 'eleven' }
          ],
          answer: 'eighteen',
          explain: 'Số 18 tiếng Anh là eighteen.'
        },
        {
          id: 'mt4',
          type: 'mcq',
          prompt: 'Câu 4 (Từ vựng): Nhìn tranh và chọn đúng câu trả lời: "Who\'s that?"',
          img: 'assets/unit11/l1_act5_4.png',
          options: [
            { key: 'a', label: "It's my sister." },
            { key: 'b', label: "It's my mother." },
            { key: 'c', label: "It's my brother." },
            { key: 'd', label: "It's my father." }
          ],
          answer: 'c',
          explain: 'Trong tranh là bạn nam đang đạp xe → brother.'
        },
        {
          id: 'mt5',
          type: 'mcq',
          prompt: 'Câu 5 (Mẫu câu): A: How old is your brother? — B: ____ twelve years old.',
          options: [
            { key: 'a', label: "She's" },
            { key: 'b', label: "He's" },
            { key: 'c', label: "It's" },
            { key: 'd', label: "I'm" }
          ],
          answer: 'b',
          explain: 'brother là nam → dùng He\'s.'
        },
        {
          id: 'mt6',
          type: 'mcq',
          prompt: 'Câu 6 (Ngữ âm): Từ nào có âm /əʊ/ ở chữ cái "o" giống trong Lesson 3?',
          options: [
            { key: 'a', label: 'mother' },
            { key: 'b', label: 'brother' },
            { key: 'c', label: 'old' },
            { key: 'd', label: 'sure' }
          ],
          answer: 'c',
          explain: 'old (/əʊld/) là từ mẫu cho âm "o" trong Lesson 3.'
        },
        {
          id: 'mt7',
          type: 'mcq',
          prompt: 'Câu 7 (Ngữ pháp): "Are you ____?" – "Yes, I am."',
          options: [
            { key: 'a', label: 'sure' },
            { key: 'b', label: 'old' },
            { key: 'c', label: 'sister' },
            { key: 'd', label: 'twenty' }
          ],
          answer: 'a',
          explain: 'Câu hỏi quen thuộc trong bài: "Are you sure?" (Bạn có chắc không?).'
        },
        {
          id: 'mt8',
          type: 'mcq',
          prompt: 'Câu 8 (Số đếm): Số 15 viết đúng trong tiếng Anh là gì?',
          options: [
            { key: 'a', label: 'fiveteen' },
            { key: 'b', label: 'fifteen' },
            { key: 'c', label: 'fourteen' },
            { key: 'd', label: 'fifty' }
          ],
          answer: 'b',
          explain: '15 = fifteen.'
        },
        {
          id: 'mt9',
          type: 'mcq',
          prompt: 'Câu 9 (Đọc hiểu): "This is my sister. She is twenty ____ old."',
          options: [
            { key: 'a', label: 'year' },
            { key: 'b', label: 'years' },
            { key: 'c', label: 'old' },
            { key: 'd', label: 'am' }
          ],
          answer: 'b',
          explain: 'Từ 2 tuổi trở lên dùng "years old" (có s).'
        },
        {
          id: 'mt10',
          type: 'mcq',
          prompt: 'Câu 10 (Đọc hiểu): "And this is me. I ____ eight years old."',
          options: [
            { key: 'a', label: 'is' },
            { key: 'b', label: 'are' },
            { key: 'c', label: 'am' },
            { key: 'd', label: 'my' }
          ],
          answer: 'c',
          explain: 'I đi với am → I am eight years old.'
        },
        {
          id: 'mt11',
          type: 'listen',
          prompt: 'Câu 11 (Nghe): Nghe câu và chọn nghĩa tiếng Việt đúng:',
          audioText: "Who's this? It's my sister. She's sixteen years old.",
          options: [
            { key: 'a', label: 'Đây là chị/em gái của mình. Chị ấy 16 tuổi.' },
            { key: 'b', label: 'Đây là anh/em trai của mình. Anh ấy 16 tuổi.' },
            { key: 'c', label: 'Đây là chị/em gái của mình. Chị ấy 17 tuổi.' },
            { key: 'd', label: 'Kia là mẹ của mình. Mẹ 20 tuổi.' }
          ],
          answer: 'a',
          explain: 'sister = chị/em gái; sixteen = 16 tuổi.'
        },
        {
          id: 'mt12',
          type: 'mcq',
          prompt: 'Câu 12 (Sắp xếp nghĩa): Câu nào hỏi tuổi anh trai của bạn đúng chuẩn nhất?',
          options: [
            { key: 'a', label: 'Who is your brother?' },
            { key: 'b', label: 'How old is your brother?' },
            { key: 'c', label: 'How is your brother old?' },
            { key: 'd', label: 'How old are your sister?' }
          ],
          answer: 'b',
          explain: 'Mẫu câu chuẩn: "How old is your brother?"'
        }
      ]
    }
  };
})(window);
