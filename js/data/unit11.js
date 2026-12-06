(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});
  const AUDIO_DIR = 'TIENG ANH 03 - Sach Giao Khoa Audio/Tieng Anh 03 - Global Success - Tap 2/';

  App.UNIT11 = {
    id: 'unit11',
    unitLabel: 'Unit 11: My family',
    vnSubtitle: 'Gia đình của tôi (SGK Tr. 6–11 & SBT Tr. 52–55)',
    vocabulary: {
      family: [
        {
          word: 'mother',
          ipa: '/ˈmʌðə/',
          partOfSpeech: 'danh từ',
          meaning: 'mẹ',
          emoji: '👩',
          img: 'assets/unit11/l1_act2_mother.png',
          example: "Who's that? – It's my mother.",
          exampleVn: 'Kia là ai vậy? – Đó là mẹ của mình.',
          tip: 'Mẹo nhớ: "mo-ther" có âm /ʌ/ (đọc gần "mơ-đờ"), đuôi "-ther" giống father, brother.'
        },
        {
          word: 'father',
          ipa: '/ˈfɑːðə/',
          partOfSpeech: 'danh từ',
          meaning: 'bố',
          emoji: '👨',
          img: 'assets/unit11/l1_act2_father.png',
          example: "Who's this? – It's my father.",
          exampleVn: 'Đây là ai vậy? – Đó là bố của mình.',
          tip: 'Mẹo nhớ: Âm "a" kéo dài /ɑː/ (fa-thơ), bắt đầu bằng chữ f.'
        },
        {
          word: 'brother',
          ipa: '/ˈbrʌðə/',
          partOfSpeech: 'danh từ',
          meaning: 'anh trai / em trai',
          emoji: '👦',
          img: 'assets/unit11/l1_act2_brother.png',
          example: "It's my brother. He's eleven years old.",
          exampleVn: 'Đó là em trai mình. Em ấy 11 tuổi.',
          tip: 'Mẹo nhớ: Bắt đầu bằng "br-" (giống boy là con trai) và kết thúc "-ther".'
        },
        {
          word: 'sister',
          ipa: '/ˈsɪstə/',
          partOfSpeech: 'danh từ',
          meaning: 'chị gái / em gái',
          emoji: '👧',
          img: 'assets/unit11/l1_act2_sister.png',
          example: "It's my sister. She's twelve years old.",
          exampleVn: 'Đó là chị gái mình. Chị ấy 12 tuổi.',
          tip: 'Mẹo nhớ: "sis-ter" đọc gần như "xít-tờ", dùng đại từ "She" (cô ấy/chị ấy).'
        }
      ],
      numbers: [
        {
          num: 11,
          word: 'eleven',
          ipa: '/ɪˈlevn/',
          partOfSpeech: 'số đếm',
          meaning: 'số mười một (11)',
          example: 'My sister is eleven years old.',
          exampleVn: 'Em gái của mình 11 tuổi.',
          tip: 'Số 11 đứng riêng là "eleven", nhớ đừng nhầm thành "-teen" nhé!'
        },
        {
          num: 12,
          word: 'twelve',
          ipa: '/twelv/',
          partOfSpeech: 'số đếm',
          meaning: 'số mười hai (12)',
          img: 'assets/unit11/l2_act2_12.png',
          example: "How old is he? – He's twelve.",
          exampleVn: 'Anh ấy bao nhiêu tuổi? – Anh ấy 12 tuổi.',
          tip: 'Rất hay viết nhầm! Số 12 viết là t-w-e-l-v-e (có chữ v và e ở cuối).'
        },
        {
          num: 13,
          word: 'thirteen',
          ipa: '/ˌθɜːˈtiːn/',
          partOfSpeech: 'số đếm',
          meaning: 'số mười ba (13)',
          example: "My brother is thirteen years old.",
          exampleVn: 'Anh trai của mình 13 tuổi.',
          tip: 'Từ số 13–19 đều có đuôi "-teen". Không viết "threeteen", phải đổi thành "thirteen"!'
        },
        {
          num: 14,
          word: 'fourteen',
          ipa: '/ˌfɔːˈtiːn/',
          partOfSpeech: 'số đếm',
          meaning: 'số mười bốn (14)',
          img: 'assets/unit11/l2_act2_14.png',
          example: "How old is she? – She's fourteen.",
          exampleVn: 'Chị ấy bao nhiêu tuổi? – Chị ấy 14 tuổi.',
          tip: 'Dễ nhớ: Lấy nguyên số 4 "four" rồi ghép thêm "-teen" → fourteen.'
        },
        {
          num: 15,
          word: 'fifteen',
          ipa: '/ˌfɪfˈtiːn/',
          partOfSpeech: 'số đếm',
          meaning: 'số mười lăm (15)',
          example: "He's fifteen years old.",
          exampleVn: 'Anh ấy mười lăm tuổi.',
          tip: 'Bẫy chính tả kinh điển! Phải viết "fifteen" (f-i-f-t-e-e-n), KHÔNG viết fiveteen.'
        },
        {
          num: 16,
          word: 'sixteen',
          ipa: '/ˌsɪksˈtiːn/',
          partOfSpeech: 'số đếm',
          meaning: 'số mười sáu (16)',
          example: "My sister is sixteen years old.",
          exampleVn: 'Chị gái mình 16 tuổi.',
          tip: 'Dễ nhớ: Ghép số 6 "six" + "-teen" → sixteen.'
        },
        {
          num: 17,
          word: 'seventeen',
          ipa: '/ˌsevnˈtiːn/',
          partOfSpeech: 'số đếm',
          meaning: 'số mười bảy (17)',
          example: "He's seventeen. How about your brother?",
          exampleVn: 'Anh ấy 17 tuổi. Còn anh trai bạn thì sao?',
          tip: 'Dễ nhớ: Ghép số 7 "seven" + "-teen" → seventeen.'
        },
        {
          num: 18,
          word: 'eighteen',
          ipa: '/ˌeɪˈtiːn/',
          partOfSpeech: 'số đếm',
          meaning: 'số mười tám (18)',
          img: 'assets/unit11/l2_act2_18.png',
          example: "How old is he? – He's eighteen years old.",
          exampleVn: 'Anh ấy bao nhiêu tuổi? – Anh ấy 18 tuổi.',
          tip: 'Cẩn thận chữ "t"! Số "eight" đã có sẵn t rồi nên chỉ cần viết 1 chữ t: eighteen (e-i-g-h-t-e-e-n).'
        },
        {
          num: 19,
          word: 'nineteen',
          ipa: '/ˌnaɪnˈtiːn/',
          partOfSpeech: 'số đếm',
          meaning: 'số mười chín (19)',
          img: 'assets/unit11/l2_act2_19.png',
          example: "How old is she? – She's nineteen years old.",
          exampleVn: 'Chị ấy bao nhiêu tuổi? – Chị ấy 19 tuổi.',
          tip: 'Dễ nhớ: Lấy số 9 "nine" (giữ nguyên chữ e) + "-teen" → nineteen.'
        },
        {
          num: 20,
          word: 'twenty',
          ipa: '/ˈtwenti/',
          partOfSpeech: 'số đếm',
          meaning: 'số hai mươi (20)',
          img: 'assets/unit11/sbt_a3_cake20.png',
          example: 'My brother is twenty years old.',
          exampleVn: 'Anh trai của mình 20 tuổi.',
          tip: 'Số 20 kết thúc bằng "-ty" (twenty), không còn là "-teen" nữa!'
        }
      ],
      extras: [
        {
          word: 'family',
          ipa: '/ˈfæməli/',
          partOfSpeech: 'danh từ',
          meaning: 'gia đình',
          emoji: '👨‍👩‍👧‍👦',
          img: 'assets/unit11/l3_act6_family.png',
          example: 'This is a photo of my family.',
          exampleVn: 'Đây là bức ảnh gia đình của mình.',
          tip: 'Từ khóa chủ đề Unit 11! Gồm father, mother, brother, sister...'
        },
        {
          word: 'old',
          ipa: '/əʊld/',
          partOfSpeech: 'tính từ',
          meaning: '(bao nhiêu) tuổi; cũ / già',
          emoji: '🎂',
          img: 'assets/unit11/l2_act1_a.png',
          example: 'How old is your sister?',
          exampleVn: 'Chị/Em gái của bạn bao nhiêu tuổi?',
          tip: 'Chứa âm "o" /əʊ/ trong phần Phonics Lesson 3. Dùng trong mẫu câu "How old...?"'
        },
        {
          word: 'sure',
          ipa: '/ʃʊə/',
          partOfSpeech: 'tính từ / thán từ',
          meaning: 'chắc chắn / sẵn lòng',
          emoji: '🤔',
          img: 'assets/unit11/l2_act1_b.png',
          example: "Are you sure? – Yes, I'm sure.",
          exampleVn: 'Bạn có chắc không? – Có, mình chắc chắn mà.',
          tip: 'Chứa âm "ure" /ʊə/ trong Phonics Lesson 3. Đọc là /ʃʊə/ (gần giống "sua").'
        },
        {
          word: 'years old',
          ipa: '/jɪəz əʊld/',
          partOfSpeech: 'cụm từ',
          meaning: 'tuổi (đứng sau số tuổi)',
          emoji: '🎈',
          img: 'assets/unit11/sbt_e1_brother20.png',
          example: "She's twelve years old.",
          exampleVn: 'Cô bé mười hai tuổi.',
          tip: 'Từ 2 tuổi trở lên nhớ thêm chữ "s" ở cuối "years": years old!'
        }
      ]
    },

    lessons: [
      {
        id: 'lesson1',
        title: 'Lesson 1',
        vnTitle: 'Hỏi về thành viên trong gia đình (Who\'s this / that?)',
        pages: 'SGK Tr. 6–7',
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
            vnTitle: 'Nhìn, nghe và nhắc lại (Audio chuẩn Track 2)',
            audioSrc: AUDIO_DIR + 'Track 2.mp3',
            trackLabel: 'Track 2 – SGK Tập 2',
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
            vnTitle: 'Nghe, chỉ và nói (Audio chuẩn Track 3)',
            audioSrc: AUDIO_DIR + 'Track 3.mp3',
            trackLabel: 'Track 3 – SGK Tập 2',
            patternQ: "Who's this / that?",
            patternA: "It's my ___.",
            cards: [
              { label: 'a', word: 'mother', ipa: '/ˈmʌðə/', vn: 'mẹ', img: 'assets/unit11/l1_act2_mother.png', q: "Who's that?", a: "It's my mother." },
              { label: 'b', word: 'father', ipa: '/ˈfɑːðə/', vn: 'bố', img: 'assets/unit11/l1_act2_father.png', q: "Who's this?", a: "It's my father." },
              { label: 'c', word: 'brother', ipa: '/ˈbrʌðə/', vn: 'anh / em trai', img: 'assets/unit11/l1_act2_brother.png', q: "Who's that?", a: "It's my brother." },
              { label: 'd', word: 'sister', ipa: '/ˈsɪstə/', vn: 'chị / em gái', img: 'assets/unit11/l1_act2_sister.png', q: "Who's this?", a: "It's my sister." }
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
            vnTitle: 'Nghe Track 4 chuẩn SGK và đánh dấu tick (Chấm điểm ngay)',
            audioSrc: AUDIO_DIR + 'Track 4.mp3',
            trackLabel: 'Track 4 – Listen and tick',
            questions: [
              {
                id: 'l1_q1',
                prompt: 'Câu 1: Chọn hình đúng (a hoặc b)',
                audioLines: [
                  { text: "Who's this?", voiceVariant: 'A' },
                  { text: "It's my father.", voiceVariant: 'B' }
                ],
                transcript: "1. Who's this? — It's my father.",
                answer: 'a',
                options: [
                  { key: 'a', img: 'assets/unit11/l1_act4_1a.png', caption: 'father (bố)' },
                  { key: 'b', img: 'assets/unit11/l1_act4_1b.png', caption: 'brother (anh/em trai)' }
                ],
                explain: "Audio đọc: 'Who's this? – It's my father.' → chọn hình a."
              },
              {
                id: 'l1_q2',
                prompt: 'Câu 2: Chọn hình đúng (a hoặc b)',
                audioLines: [
                  { text: "Who's that?", voiceVariant: 'A' },
                  { text: "It's my sister.", voiceVariant: 'B' }
                ],
                transcript: "2. Who's that? — It's my sister.",
                answer: 'b',
                options: [
                  { key: 'a', img: 'assets/unit11/l1_act4_2a.png', caption: 'mother (mẹ)' },
                  { key: 'b', img: 'assets/unit11/l1_act4_2b.png', caption: 'sister (em gái)' }
                ],
                explain: "Audio đọc: 'Who's that? – It's my sister.' → chọn hình b."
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
            vnTitle: 'Cùng hát bài "My family" (Nhạc & giọng hát chuẩn Track 5)',
            audioSrc: AUDIO_DIR + 'Track 5.mp3',
            trackLabel: 'Track 5 – Bài hát My family',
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
        pages: 'SGK Tr. 8–9',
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
            vnTitle: 'Nhìn, nghe và nhắc lại (Audio chuẩn Track 6)',
            audioSrc: AUDIO_DIR + 'Track 6.mp3',
            trackLabel: 'Track 6 – SGK Tập 2',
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
            vnTitle: 'Nghe, chỉ và nói các số 11 – 20 (Audio chuẩn Track 7)',
            audioSrc: AUDIO_DIR + 'Track 7.mp3',
            trackLabel: 'Track 7 – SGK Tập 2',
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
            vnTitle: 'Nghe Track 8 chuẩn SGK và đánh số 1 – 4 cho đúng bức tranh',
            audioSrc: AUDIO_DIR + 'Track 8.mp3',
            trackLabel: 'Track 8 – Listen and number',
            audioItems: [
              {
                num: 1,
                targetKey: 'a',
                lines: [
                  { text: 'How old is she?', voiceVariant: 'A' },
                  { text: "She's thirteen.", voiceVariant: 'B' }
                ],
                transcript: "1. How old is she? — She's thirteen. (13 tuổi → Tranh a)"
              },
              {
                num: 2,
                targetKey: 'd',
                lines: [
                  { text: 'How old is your brother?', voiceVariant: 'A' },
                  { text: "He's twenty.", voiceVariant: 'B' }
                ],
                transcript: "2. How old is your brother? — He's twenty. (20 tuổi → Tranh d)"
              },
              {
                num: 3,
                targetKey: 'b',
                lines: [
                  { text: 'How old is your sister?', voiceVariant: 'A' },
                  { text: "She's eighteen.", voiceVariant: 'B' }
                ],
                transcript: "3. How old is your sister? — She's eighteen. (18 tuổi → Tranh b)"
              },
              {
                num: 4,
                targetKey: 'c',
                lines: [
                  { text: 'How old is he?', voiceVariant: 'A' },
                  { text: "He's fourteen.", voiceVariant: 'B' }
                ],
                transcript: "4. How old is he? — He's fourteen. (14 tuổi → Tranh c)"
              }
            ],
            pictures: [
              { key: 'a', img: 'assets/unit11/l2_act4_a.png', caption: 'Bạn gái áo vàng (13 tuổi)', correctNum: 1 },
              { key: 'b', img: 'assets/unit11/l2_act4_b.png', caption: 'Chị gái áo kẻ (18 tuổi)', correctNum: 3 },
              { key: 'c', img: 'assets/unit11/l2_act4_c.png', caption: 'Bạn trai áo xám (14 tuổi)', correctNum: 4 },
              { key: 'd', img: 'assets/unit11/l2_act4_d.png', caption: 'Anh trai sơ mi trắng (20 tuổi)', correctNum: 2 }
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
        pages: 'SGK Tr. 10–11',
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
            vnTitle: 'Nghe và nhắc lại ngữ âm (Audio chuẩn Track 9)',
            audioSrc: AUDIO_DIR + 'Track 9.mp3',
            trackLabel: 'Track 9 – Ngữ âm Lesson 3',
            phonics: [
              { sound: 'o', ipa: '/əʊ/', word: 'old', highlight: 'o', sentence: 'How old is your brother?', vn: 'Anh/em trai của bạn bao nhiêu tuổi?' },
              { sound: 'ure', ipa: '/ʊə/', word: 'sure', highlight: 'ure', sentence: 'Are you sure?', vn: 'Bạn có chắc không?' }
            ]
          },
          act2: {
            title: '2. Listen and circle',
            vnTitle: 'Nghe Track 10 chuẩn SGK và khoanh tròn đáp án đúng',
            audioSrc: AUDIO_DIR + 'Track 10.mp3',
            trackLabel: 'Track 10 – Listen and circle',
            questions: [
              {
                id: 'l3_q1',
                num: 1,
                audioText: "I'm ten years old.",
                options: [
                  { key: 'a', text: "I'm ten years old." },
                  { key: 'b', text: "I'm sure." },
                  { key: 'c', text: 'Are you sure?' }
                ],
                answer: 'a',
                explain: 'Audio Track 10 câu 1 đọc: "I\'m ten years old." → chọn a.'
              },
              {
                id: 'l3_q2',
                num: 2,
                audioText: 'Are you sure?',
                options: [
                  { key: 'a', text: 'Are you sure?' },
                  { key: 'b', text: "I'm fourteen years old." },
                  { key: 'c', text: "I'm twelve years old." }
                ],
                answer: 'a',
                explain: 'Audio Track 10 câu 2 đọc: "Are you sure?" → chọn a.'
              }
            ]
          },
          act3: {
            title: "3. Let's chant",
            vnTitle: 'Đọc vè theo nhịp (Nhạc nhịp chuẩn Track 11)',
            audioSrc: AUDIO_DIR + 'Track 11.mp3',
            trackLabel: 'Track 11 – Let\'s chant',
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

    workbook: {
      title: 'Sách Bài Tập – Unit 11: My family',
      pages: 'SBT Trang 52–55 (Có đáp án chuẩn Tr. 112)',
      a1: {
        title: 'A1. Complete and say',
        vnTitle: 'Chọn âm "o" hoặc "ure" điền vào chỗ trống và đọc to',
        choices: ['o', 'ure'],
        items: [
          { id: 'a1_a', label: 'a', prefix: 's', suffix: '', answer: 'ure', fullWord: 'sure', vn: 'chắc chắn' },
          { id: 'a1_b', label: 'b', prefix: '', suffix: 'ld', answer: 'o', fullWord: 'old', vn: 'tuổi; cũ' }
        ]
      },
      a2: {
        title: 'A2. Look, write and read',
        vnTitle: 'Sắp xếp lại các chữ cái bị xáo trộn thành từ chỉ người thân đúng',
        items: [
          { id: 'a2_1', num: 1, scrambled: 'm o e r t h', img: 'assets/unit11/sbt_a2_mother.png', hint: 'Bắt đầu bằng m...', answer: 'mother', vn: 'mẹ' },
          { id: 'a2_2', num: 2, scrambled: 'i s t r e s', img: 'assets/unit11/sbt_a2_sister.png', hint: 'Bắt đầu bằng s...', answer: 'sister', vn: 'chị / em gái' },
          { id: 'a2_3', num: 3, scrambled: 'r o t h e r b', img: 'assets/unit11/sbt_a2_brother.png', hint: 'Bắt đầu bằng b...', answer: 'brother', vn: 'anh / em trai' },
          { id: 'a2_4', num: 4, scrambled: 't h f a e r', img: 'assets/unit11/sbt_a2_father.png', hint: 'Bắt đầu bằng f...', answer: 'father', vn: 'bố' }
        ]
      },
      a3: {
        title: 'A3. Look, complete and read',
        vnTitle: 'Nhìn số nến trên bánh sinh nhật trong SBT (Tr. 52) và điền số tuổi bằng tiếng Anh',
        wordBank: ['twenty', 'twelve', 'fourteen', 'eight', 'nine'],
        items: [
          { id: 'a3_1', num: 1, prefix: 'My brother is ', suffix: ' years old.', img: 'assets/unit11/sbt_a3_cake20.png', answer: 'twenty', freeChoice: false },
          { id: 'a3_2', num: 2, prefix: 'My sister is ', suffix: ' years old.', img: 'assets/unit11/sbt_a3_cake12.png', answer: 'twelve', freeChoice: false },
          { id: 'a3_3', num: 3, prefix: 'My friend is ', suffix: ' years old.', img: 'assets/unit11/sbt_a3_cake14.png', answer: 'fourteen', freeChoice: false },
          { id: 'a3_4', num: 4, prefix: "I'm ", suffix: ' years old.', img: 'assets/unit11/sbt_a3_cake_blank.png', answer: 'eight', freeChoice: true, note: 'Tuổi của chính bé (ví dụ: eight / 8)' }
        ]
      },
      b1: {
        title: 'B1. Read and match',
        vnTitle: 'Nối vế câu cột trái (1–5) với vế câu cột phải (a–e) cho đúng ngữ pháp',
        left: [
          { num: 1, text: "It's", answer: 'd' },
          { num: 2, text: "Who's", answer: 'a' },
          { num: 3, text: 'How old', answer: 'e' },
          { num: 4, text: "He's", answer: 'b' },
          { num: 5, text: "She's fourteen", answer: 'c' }
        ],
        right: [
          { key: 'a', text: 'that?' },
          { key: 'b', text: 'twelve years old.' },
          { key: 'c', text: 'years old.' },
          { key: 'd', text: 'my sister.' },
          { key: 'e', text: 'is your brother?' }
        ]
      },
      b2: {
        title: 'B2. Read and circle',
        vnTitle: 'Chọn đáp án đúng (a hoặc b) để hoàn thành câu',
        items: [
          { id: 'b2_1', num: 1, prompt: '____ old is your sister?', options: [{ key: 'a', text: 'What' }, { key: 'b', text: 'How' }], answer: 'b', explain: 'Cụm hỏi tuổi là "How old".' },
          { id: 'b2_2', num: 2, prompt: 'She ____ thirteen.', options: [{ key: 'a', text: 'is' }, { key: 'b', text: 'are' }], answer: 'a', explain: 'Chủ ngữ số ít "She" đi với "is".' },
          { id: 'b2_3', num: 3, prompt: 'How old are ____?', options: [{ key: 'a', text: 'you' }, { key: 'b', text: 'your' }], answer: 'a', explain: 'Mẫu câu chuẩn: "How old are you?" (Bạn bao nhiêu tuổi?).' },
          { id: 'b2_4', num: 4, prompt: "He's fifteen ____.", options: [{ key: 'a', text: 'years' }, { key: 'b', text: 'years old' }], answer: 'b', explain: 'Diễn đạt tuổi đầy đủ: "fifteen years old".' }
        ]
      },
      b3: {
        title: 'B3. Make sentences',
        vnTitle: 'Chạm các cụm từ để sắp xếp thành câu hoàn chỉnh (SBT Tr. 53)',
        items: [
          { id: 'b3_1', num: 1, tokens: ['this', "Who's", '?'], answer: "Who's this ?", spoken: "Who's this?" },
          { id: 'b3_2', num: 2, tokens: ['my', "It's", 'father', '.'], answer: "It's my father .", spoken: "It's my father." },
          { id: 'b3_3', num: 3, tokens: ['How old', 'is', 'brother', 'your', '?'], answer: 'How old is your brother ?', spoken: 'How old is your brother?' },
          { id: 'b3_4', num: 4, tokens: ['fourteen', 'My sister', 'is', 'years old', '.'], answer: 'My sister is fourteen years old .', spoken: 'My sister is fourteen years old.' }
        ]
      },
      c1: {
        title: 'C. Speaking: Ask and answer',
        vnTitle: 'Luyện nói theo tranh SBT Tr. 54 (Chạm vào đáp án đúng để nghe hội thoại)',
        items: [
          {
            id: 'c1_a',
            label: 'a',
            img: 'assets/unit11/sbt_c_a.png',
            q: "Who's this?",
            prefix: "It's my ",
            suffix: '.',
            options: ['mother', 'father', 'brother'],
            answer: 'mother',
            spoken: "Who's this? It's my mother."
          },
          {
            id: 'c1_b',
            label: 'b',
            img: 'assets/unit11/sbt_c_b.png',
            q: 'How old is your brother?',
            prefix: "He's ",
            suffix: '.',
            options: ['twenty years old', 'twelve years old', 'fifteen years old'],
            answer: 'twenty years old',
            spoken: "How old is your brother? He's twenty years old."
          }
        ]
      },
      d1: {
        title: 'D1. Read and match',
        vnTitle: 'Đọc câu hỏi (1–4) và nối với câu trả lời phù hợp (a–d)',
        left: [
          { num: 1, text: "Who's that?", answer: 'c' },
          { num: 2, text: 'How old are you?', answer: 'd' },
          { num: 3, text: 'How old is your sister?', answer: 'a' },
          { num: 4, text: 'How old is your brother?', answer: 'b' }
        ],
        right: [
          { key: 'a', text: "She's sixteen." },
          { key: 'b', text: "He's eleven." },
          { key: 'c', text: "It's my mother." },
          { key: 'd', text: "I'm thirteen." }
        ]
      },
      d2: {
        title: 'D2. Read and complete',
        vnTitle: 'Đọc đoạn giới thiệu của Nam và chọn từ phù hợp điền vào chỗ trống (SBT Tr. 55)',
        img: 'assets/unit11/sbt_d2_nam.png',
        wordBank: ['brother', 'eleven', 'sister', 'years'],
        segments: [
          { text: 'My name is Nam. This is my (1) ' },
          { blankId: 'd2_1', answer: 'sister' },
          { text: '. She is sixteen (2) ' },
          { blankId: 'd2_2', answer: 'years' },
          { text: ' old. This is my (3) ' },
          { blankId: 'd2_3', answer: 'brother' },
          { text: '. He is (4) ' },
          { blankId: 'd2_4', answer: 'eleven' },
          { text: ' years old. And look! This is me. I am eight years old.' }
        ],
        fullText: 'My name is Nam. This is my sister. She is sixteen years old. This is my brother. He is eleven years old. And look! This is me. I am eight years old.'
      },
      e1: {
        title: 'E1. Look and write',
        vnTitle: 'Quan sát hai bức tranh sinh nhật (6 tuổi và 20 tuổi) để hoàn thành hội thoại',
        imgs: ['assets/unit11/sbt_e1_sister6.png', 'assets/unit11/sbt_e1_brother20.png'],
        wordBank: ['this', 'that', 'sister', "It's my brother", "She's six years old", 'twenty years old'],
        blanks: [
          { id: 'e1_1', answer: 'this' },
          { id: 'e1_2', answer: 'sister' },
          { id: 'e1_3', answer: "She's six years old" },
          { id: 'e1_4', answer: 'that' },
          { id: 'e1_5', answer: "It's my brother" },
          { id: 'e1_6', answer: 'twenty years old' }
        ]
      },
      e2: {
        title: 'E2. Write about you and a family member',
        vnTitle: 'Viết 3 câu giới thiệu về em và một thành viên trong gia đình (SBT Tr. 55)',
        sample: {
          myName: 'Cherry',
          myAge: 'eight',
          member: 'mother',
          pronoun: 'She',
          memberAge: 'thirty-five'
        }
      }
    },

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
        { id: 'm1', en: 'mother', ipa: '/ˈmʌðə/', vn: 'mẹ', img: 'assets/unit11/l1_act2_mother.png' },
        { id: 'm2', en: 'father', ipa: '/ˈfɑːðə/', vn: 'bố', img: 'assets/unit11/l1_act2_father.png' },
        { id: 'm3', en: 'brother', ipa: '/ˈbrʌðə/', vn: 'anh / em trai', img: 'assets/unit11/l1_act2_brother.png' },
        { id: 'm4', en: 'sister', ipa: '/ˈsɪstə/', vn: 'chị / em gái', img: 'assets/unit11/l1_act2_sister.png' },
        { id: 'm5', en: 'eleven', ipa: '/ɪˈlevn/', vn: 'số mười một', badgeNum: '11' },
        { id: 'm6', en: 'twelve', ipa: '/twelv/', vn: 'số mười hai', badgeNum: '12' },
        { id: 'm7', en: 'fifteen', ipa: '/ˌfɪfˈtiːn/', vn: 'số mười lăm', badgeNum: '15' },
        { id: 'm8', en: 'twenty', ipa: '/ˈtwenti/', vn: 'số hai mươi', badgeNum: '20' },
        { id: 'm9', en: 'thirteen', ipa: '/ˌθɜːˈtiːn/', vn: 'số mười ba', badgeNum: '13' },
        { id: 'm10', en: 'eighteen', ipa: '/ˌeɪˈtiːn/', vn: 'số mười tám', badgeNum: '18' },
        { id: 'm11', en: 'old', ipa: '/əʊld/', vn: 'tuổi; cũ', emoji: '🎂' },
        { id: 'm12', en: 'sure', ipa: '/ʃʊə/', vn: 'chắc chắn', emoji: '🤔' }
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

      sbtMix: [
        {
          id: 'sm1',
          question: 'SBT A1: Chọn vần đúng để hoàn thành từ "s___" (chắc chắn):',
          options: ['o', 'ure', 'er', 'ea'],
          answer: 'ure',
          explain: 's + ure → sure (chắc chắn).'
        },
        {
          id: 'sm2',
          question: 'SBT A2: Các chữ cái "r o t h e r b" ghép thành từ nào?',
          img: 'assets/unit11/sbt_a2_brother.png',
          options: ['mother', 'father', 'brother', 'sister'],
          answer: 'brother',
          explain: 'r-o-t-h-e-r-b → brother (anh/em trai).'
        },
        {
          id: 'sm3',
          question: 'SBT A3: Nhìn bánh sinh nhật số 20 — "My brother is ____ years old."',
          img: 'assets/unit11/sbt_a3_cake20.png',
          options: ['twelve', 'twenty', 'fourteen', 'ten'],
          answer: 'twenty',
          explain: 'Số 20 trên bánh là twenty.'
        },
        {
          id: 'sm4',
          question: 'SBT B1: Ghép vế câu: "She\'s fourteen ____."',
          options: ['that?', 'my sister.', 'is your brother?', 'years old.'],
          answer: 'years old.',
          explain: "She's fourteen years old. (Chị ấy 14 tuổi.)"
        },
        {
          id: 'sm5',
          question: 'SBT B2: Chọn đáp án đúng: "How old are ____?"',
          options: ['you', 'your', 'is', 'my'],
          answer: 'you',
          explain: '"How old are you?" (Bạn bao nhiêu tuổi?).'
        },
        {
          id: 'sm6',
          question: 'SBT B2: Chọn đáp án đúng: "She ____ thirteen."',
          options: ['am', 'is', 'are', 'old'],
          answer: 'is',
          explain: 'Chủ ngữ "She" đi với "is".'
        },
        {
          id: 'sm7',
          question: 'SBT B2: Chọn đáp án đúng: "He\'s fifteen ____."',
          options: ['year', 'years', 'years old', 'old years'],
          answer: 'years old',
          explain: 'Đáp án SBT B2 câu 4: "He\'s fifteen years old."'
        },
        {
          id: 'sm8',
          question: 'SBT D1: Trả lời cho câu hỏi "How old are you?":',
          options: ["It's my mother.", "She's sixteen.", "I'm thirteen.", "He's eleven."],
          answer: "I'm thirteen.",
          explain: 'Hỏi "you" (bạn) → trả lời "I\'m..." (Mình...).'
        },
        {
          id: 'sm9',
          question: 'SBT D2: "This is my sister. She is sixteen ____ old."',
          options: ['year', 'years', 'eleven', 'brother'],
          answer: 'years',
          explain: 'Cấu trúc "sixteen years old".'
        },
        {
          id: 'sm10',
          question: 'SBT E1: Nhìn em bé cầm bánh số 6: "How old is she?"',
          img: 'assets/unit11/sbt_e1_sister6.png',
          options: ["He's six years old.", "She's six years old.", "She's sixteen years old.", "It's my sister."],
          answer: "She's six years old.",
          explain: 'Em gái (she) cầm bánh số 6 → "She\'s six years old."'
        }
      ],

      wordScramble: [
        { id: 'ws1', word: 'mother', scrambled: 'm o e r t h', vn: 'mẹ', img: 'assets/unit11/sbt_a2_mother.png' },
        { id: 'ws2', word: 'sister', scrambled: 'i s t r e s', vn: 'chị / em gái', img: 'assets/unit11/sbt_a2_sister.png' },
        { id: 'ws3', word: 'brother', scrambled: 'r o t h e r b', vn: 'anh / em trai', img: 'assets/unit11/sbt_a2_brother.png' },
        { id: 'ws4', word: 'father', scrambled: 't h f a e r', vn: 'bố', img: 'assets/unit11/sbt_a2_father.png' },
        { id: 'ws5', word: 'twelve', scrambled: 'w t l e v e', vn: 'số 12', emoji: '12' },
        { id: 'ws6', word: 'fourteen', scrambled: 'o f u r e t e n', vn: 'số 14', emoji: '14' },
        { id: 'ws7', word: 'fifteen', scrambled: 'i f f e t e n', vn: 'số 15', emoji: '15' },
        { id: 'ws8', word: 'twenty', scrambled: 'w t n e t y', vn: 'số 20', emoji: '20' }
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
