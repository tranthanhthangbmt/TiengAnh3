(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});
  const AUDIO_DIR = 'TIENG ANH 03 - Sach Giao Khoa Audio/Tieng Anh 03 - Global Success - Tap 2/';

  App.UNIT13 = {
    id: 'unit13',
    unitLabel: 'Unit 13: My house',
    vnSubtitle: 'Ngôi nhà của tôi (SGK Tr. 18–23 & SBT Tr. 60–63)',
    vocabulary: {
      rooms: [
        {
          word: 'living room',
          ipa: '/ˈlɪvɪŋ ruːm/',
          partOfSpeech: 'cụm danh từ',
          meaning: 'phòng khách',
          emoji: '🛋️',
          img: 'assets/unit13/l1_act2_livingroom.png',
          example: "Where's the living room? – It's here.",
          exampleVn: 'Phòng khách ở đâu vậy? – Nó ở đây.',
          tip: 'Mẹo nhớ: "living" (sinh hoạt) + "room" (căn phòng) → phòng khách.'
        },
        {
          word: 'bedroom',
          ipa: '/ˈbedruːm/',
          partOfSpeech: 'danh từ',
          meaning: 'phòng ngủ',
          emoji: '🛏️',
          img: 'assets/unit13/l1_act2_bedroom.png',
          example: "Where's your bedroom? – It's here.",
          exampleVn: 'Phòng ngủ của bạn ở đâu? – Ở đây này.',
          tip: 'Mẹo nhớ: "bed" (giường) + "room" (phòng) viết liền thành bedroom.'
        },
        {
          word: 'kitchen',
          ipa: '/ˈkɪtʃɪn/',
          partOfSpeech: 'danh từ',
          meaning: 'phòng bếp',
          emoji: '🍳',
          img: 'assets/unit13/l1_act2_kitchen.png',
          example: "Where are the chairs? – They're in the kitchen.",
          exampleVn: 'Những cái ghế ở đâu? – Chúng ở trong bếp.',
          tip: 'Cẩn thận chính tả: k-i-t-c-h-e-n (âm /tʃ/ ở giữa nhờ chữ "tch").'
        },
        {
          word: 'bathroom',
          ipa: '/ˈbɑːθruːm/',
          partOfSpeech: 'danh từ',
          meaning: 'phòng tắm',
          emoji: '🛁',
          img: 'assets/unit13/l1_act2_bathroom.png',
          example: "Where's the bathroom? – It's there.",
          exampleVn: 'Phòng tắm ở đâu vậy? – Nó ở đằng kia.',
          tip: 'Mẹo nhớ: "bath" (tắm) + "room" (phòng) viết liền thành bathroom.'
        },
        {
          word: 'house',
          ipa: '/haʊs/',
          partOfSpeech: 'danh từ',
          meaning: 'ngôi nhà',
          emoji: '🏠',
          img: 'assets/unit13/l3_act3_chant.png',
          example: 'Wow, I like your house!',
          exampleVn: 'Ôi, mình thích ngôi nhà của bạn quá!',
          tip: 'Chứa vần "ou" /aʊ/ trong Lesson 3 (giống "out", "mouse"). Kết thúc bằng chữ "e" câm.'
        }
      ],
      items: [
        {
          word: 'table',
          ipa: '/ˈteɪbl/',
          partOfSpeech: 'danh từ',
          meaning: 'cái bàn',
          emoji: '🪵',
          img: 'assets/unit13/l2_act2_tables.png',
          example: 'The books are on the table.',
          exampleVn: 'Những quyển sách ở trên cái bàn.',
          tip: 'Số ít: a table; số nhiều thêm "s": tables. Chú ý đuôi "-ble" đọc nhẹ /bl/.'
        },
        {
          word: 'chair',
          ipa: '/tʃeə/',
          partOfSpeech: 'danh từ',
          meaning: 'cái ghế',
          emoji: '🪑',
          img: 'assets/unit13/l2_act2_chairs.png',
          example: 'The chairs are in the living room.',
          exampleVn: 'Những cái ghế ở trong phòng khách.',
          tip: 'Số nhiều thêm "s": chairs. Phát âm âm đầu /tʃ/ (ch) + /eə/.'
        },
        {
          word: 'lamp',
          ipa: '/læmp/',
          partOfSpeech: 'danh từ',
          meaning: 'cái đèn (đèn bàn/ngủ)',
          emoji: '💡',
          img: 'assets/unit13/l2_act2_lamps.png',
          example: 'The lamps are on the table.',
          exampleVn: 'Những chiếc đèn ở trên bàn.',
          tip: 'Số nhiều là "lamps". Nhớ có âm cuối /mp/ khi đọc rõ nhé!'
        },
        {
          word: 'bed',
          ipa: '/bed/',
          partOfSpeech: 'danh từ',
          meaning: 'cái giường',
          emoji: '🛌',
          img: 'assets/unit13/l3_act5_bedroom.png',
          example: 'The teddy bear is on the bed.',
          exampleVn: 'Con gấu bông ở trên giường.',
          tip: 'Từ gốc ngắn gọn (b-e-d), ghép với "room" ra từ "bedroom"!'
        }
      ],
      positions: [
        {
          word: 'here',
          ipa: '/hɪə/',
          partOfSpeech: 'trạng từ',
          meaning: 'ở đây (vị trí gần)',
          emoji: '👇',
          img: 'assets/unit13/l1_act4_1a.png',
          example: "Where's the living room? – It's here.",
          exampleVn: 'Phòng khách ở đâu? – Ở đây nè.',
          tip: 'Dùng "here" khi người/vật ở ngay gần bên cạnh em (bàn tay chạm gần).'
        },
        {
          word: 'there',
          ipa: '/ðeə/',
          partOfSpeech: 'trạng từ',
          meaning: 'ở kia (vị trí xa)',
          emoji: '👉',
          img: 'assets/unit13/l1_act4_2b.png',
          example: "Where's the bedroom? – It's there.",
          exampleVn: 'Phòng ngủ ở đâu? – Ở đằng kia kìa.',
          tip: 'Dùng "there" khi chỉ về phía xa (bắt đầu giống "that").'
        },
        {
          word: 'in',
          ipa: '/ɪn/',
          partOfSpeech: 'giới từ',
          meaning: 'bên trong (phòng...)',
          emoji: '📥',
          img: 'assets/unit13/l2_act1_b.png',
          example: "They're in the kitchen.",
          exampleVn: 'Chúng ở trong phòng bếp.',
          tip: 'Trong một căn phòng dùng "in": in the bedroom, in the kitchen, in the living room.'
        },
        {
          word: 'on',
          ipa: '/ɒn/',
          partOfSpeech: 'giới từ',
          meaning: 'bên trên (bề mặt)',
          emoji: '📤',
          img: 'assets/unit13/l2_act2_books.png',
          example: "They're on the table.",
          exampleVn: 'Chúng ở trên mặt bàn.',
          tip: 'Đặt trên bề mặt (bàn, giường) dùng "on": on the table, on the bed.'
        },
        {
          word: 'brown',
          ipa: '/braʊn/',
          partOfSpeech: 'tính từ',
          meaning: 'màu nâu',
          emoji: '🟤',
          img: 'assets/unit13/l3_act6_dollhouse.png',
          example: "Wow, it's a brown house!",
          exampleVn: 'Ồ, đó là một ngôi nhà màu nâu!',
          tip: 'Từ khóa Phonics Lesson 3 Unit 13 chứa vần "ow" đọc /aʊ/ giống hệt vần "ou" của "house"!'
        }
      ]
    },

    lessons: [
      {
        id: 'lesson1',
        title: 'Lesson 1',
        vnTitle: "Hỏi vị trí các phòng trong nhà (Where's the ...?)",
        pages: 'SGK Tr. 18–19',
        grammarTip: {
          title: 'Ghi nhớ nhanh Lesson 1',
          points: [
            "Hỏi vị trí một căn phòng (số ít): <strong>Where's the + [tên phòng]?</strong> (Phòng ... ở đâu vậy?) — <em>Where's = Where is</em>.",
            "Trả lời nhanh theo khoảng cách: <strong>It's here.</strong> (Nó ở đây - gần) hoặc <strong>It's there.</strong> (Nó ở kia - xa).",
            '4 phòng quen thuộc: <strong>living room</strong> (phòng khách), <strong>bedroom</strong> (phòng ngủ), <strong>kitchen</strong> (phòng bếp), <strong>bathroom</strong> (phòng tắm).'
          ]
        },
        activities: {
          act1: {
            title: '1. Look, listen and repeat',
            vnTitle: 'Nhìn, nghe và nhắc lại (Audio chuẩn Track 22)',
            audioSrc: AUDIO_DIR + 'Track 22.mp3',
            trackLabel: 'Track 22 – SGK Tập 2',
            scenes: [
              {
                label: 'a',
                img: 'assets/unit13/l1_act1_a.png',
                caption: 'Bạn gái mời Lucy vào thăm ngôi nhà của mình',
                lines: [
                  { speaker: 'Mai', voiceVariant: 'A', en: 'Come in, please!', vn: 'Mời bạn vào nhà!' },
                  { speaker: 'Lucy', voiceVariant: 'B', en: 'Wow, I like your house!', vn: 'Ôi, mình thích ngôi nhà của bạn quá!' }
                ]
              },
              {
                label: 'b',
                img: 'assets/unit13/l1_act1_b.png',
                caption: 'Lucy hỏi thăm vị trí phòng ngủ của bạn',
                lines: [
                  { speaker: 'Lucy', voiceVariant: 'B', en: "Where's your bedroom?", vn: 'Phòng ngủ của bạn ở đâu?' },
                  { speaker: 'Mai', voiceVariant: 'A', en: "It's here.", vn: 'Nó ở ngay đây nè.' }
                ]
              }
            ]
          },
          act2: {
            title: '2. Listen, point and say',
            vnTitle: 'Nghe, chỉ và nói tên 4 phòng (Audio chuẩn Track 23)',
            audioSrc: AUDIO_DIR + 'Track 23.mp3',
            trackLabel: 'Track 23 – SGK Tập 2',
            patternQ: "Where's the ___?",
            patternA: "It's here / there.",
            cards: [
              { label: 'a', word: 'living room', ipa: '/ˈlɪvɪŋ ruːm/', vn: 'phòng khách (gần)', img: 'assets/unit13/l1_act2_livingroom.png', q: "Where's the living room?", a: "It's here." },
              { label: 'b', word: 'bedroom', ipa: '/ˈbedruːm/', vn: 'phòng ngủ (gần)', img: 'assets/unit13/l1_act2_bedroom.png', q: "Where's the bedroom?", a: "It's here." },
              { label: 'c', word: 'kitchen', ipa: '/ˈkɪtʃɪn/', vn: 'phòng bếp (xa)', img: 'assets/unit13/l1_act2_kitchen.png', q: "Where's the kitchen?", a: "It's there." },
              { label: 'd', word: 'bathroom', ipa: '/ˈbɑːθruːm/', vn: 'phòng tắm (xa)', img: 'assets/unit13/l1_act2_bathroom.png', q: "Where's the bathroom?", a: "It's there." }
            ]
          },
          act3: {
            title: "3. Let's talk",
            vnTitle: 'Chạm vào từng phòng trong mô hình ngôi nhà để hỏi & đáp vị trí!',
            img: 'assets/unit13/l1_act3_house.png',
            hotspots: [
              { id: 'u13_hs_bed', label: 'Bedroom', x: 48, y: 38, q: "Where's the bedroom?", a: "It's here.", vn: 'Phòng ngủ ở gần (bàn tay chạm gần) → It\'s here.' },
              { id: 'u13_hs_bath', label: 'Bathroom', x: 74, y: 38, q: "Where's the bathroom?", a: "It's there.", vn: 'Phòng tắm ở phía xa (bàn tay chỉ xa) → It\'s there.' },
              { id: 'u13_hs_living', label: 'Living room', x: 48, y: 74, q: "Where's the living room?", a: "It's here.", vn: 'Phòng khách ở gần → It\'s here.' },
              { id: 'u13_hs_kitchen', label: 'Kitchen', x: 74, y: 74, q: "Where's the kitchen?", a: "It's there.", vn: 'Phòng bếp ở phía xa → It\'s there.' }
            ]
          },
          act4: {
            title: '4. Listen and circle',
            vnTitle: 'Nghe và chọn tranh a hoặc b theo dấu chỉ gần/xa (Audio chuẩn Track 24)',
            audioSrc: AUDIO_DIR + 'Track 24.mp3',
            trackLabel: 'Track 24 – SGK Tập 2',
            items: [
              {
                id: 1,
                audioText: "Where's the living room? It's here.",
                options: [
                  { key: 'a', label: 'a. Phòng khách (chỉ gần – here)', img: 'assets/unit13/l1_act4_1a.png' },
                  { key: 'b', label: 'b. Phòng khách (chỉ xa – there)', img: 'assets/unit13/l1_act4_1b.png' }
                ],
                answer: 'a',
                explain: "Audio nói: \"It's here.\" (ở đây – bàn tay chỉ sát bên bức tranh) → Chọn a."
              },
              {
                id: 2,
                audioText: "Where's the bedroom? It's there.",
                options: [
                  { key: 'a', label: 'a. Phòng ngủ (chỉ gần – here)', img: 'assets/unit13/l1_act4_2a.png' },
                  { key: 'b', label: 'b. Phòng ngủ (chỉ xa – there)', img: 'assets/unit13/l1_act4_2b.png' }
                ],
                answer: 'b',
                explain: "Audio nói: \"It's there.\" (ở kia – bàn tay chỉ ở khoảng cách xa) → Chọn b."
              }
            ]
          },
          act5: {
            title: '5. Look, complete and read',
            vnTitle: 'Nhìn ảnh và bàn tay chỉ vị trí, điền từ còn thiếu rồi đọc to',
            bank: ['living room', 'kitchen', 'bathroom', 'there', 'bedroom', 'here'],
            items: [
              {
                id: 'u13_l1_5_1',
                img: 'assets/unit13/l1_act5_1.png',
                parts: ["A: Where's the ", { id: 'b1', answer: 'living room' }, "?  B: It's here."],
                speakFull: "Where's the living room? It's here.",
                vn: 'Phòng khách (chỉ gần) → living room.'
              },
              {
                id: 'u13_l1_5_2',
                img: 'assets/unit13/l1_act5_2.png',
                parts: ["A: Where's the ", { id: 'b2', answer: 'kitchen' }, "?  B: It's there."],
                speakFull: "Where's the kitchen? It's there.",
                vn: 'Phòng bếp (chỉ xa) → kitchen.'
              },
              {
                id: 'u13_l1_5_3',
                img: 'assets/unit13/l1_act5_3.png',
                parts: ["A: Where's the ", { id: 'b3a', answer: 'bathroom' }, "?  B: It's ", { id: 'b3b', answer: 'there' }, '.'],
                speakFull: "Where's the bathroom? It's there.",
                vn: 'Phòng tắm (bàn tay chỉ xa) → bathroom / there.'
              },
              {
                id: 'u13_l1_5_4',
                img: 'assets/unit13/l1_act5_4.png',
                parts: ["A: Where's the ", { id: 'b4a', answer: 'bedroom' }, "?  B: It's ", { id: 'b4b', answer: 'here' }, '.'],
                speakFull: "Where's the bedroom? It's here.",
                vn: 'Phòng ngủ (bàn tay chỉ sát gần) → bedroom / here.'
              }
            ]
          },
          act6: {
            title: "6. Let's sing: Where is it?",
            vnTitle: 'Cùng hát bài hát hỏi các căn phòng (Audio chuẩn Track 25)',
            audioSrc: AUDIO_DIR + 'Track 25.mp3',
            trackLabel: 'Track 25 – SGK Tập 2',
            stanzas: [
              {
                img: 'assets/unit13/l1_act6_living_dining.png',
                lines: [
                  'This is the living room.',
                  "Where's the dining room?",
                  'Where is it?',
                  "It's here. It's here."
                ]
              },
              {
                img: 'assets/unit13/l1_act6_kitchen_bath.png',
                lines: [
                  'That is the kitchen.',
                  "Where's the bathroom?",
                  'Where is it?',
                  "It's there. It's there."
                ]
              }
            ]
          }
        }
      },

      {
        id: 'lesson2',
        title: 'Lesson 2',
        vnTitle: "Hỏi vị trí đồ vật số nhiều (Where are the ...?)",
        pages: 'SGK Tr. 20–21',
        grammarTip: {
          title: 'Ghi nhớ nhanh Lesson 2',
          points: [
            "Hỏi vị trí đồ vật từ 2 cái trở lên (số nhiều): <strong>Where are the + [danh từ số nhiều]?</strong> (Ví dụ: <em>tables, chairs, books, lamps</em>).",
            "Trả lời: <strong>They're + in / on + ...</strong> (<em>They're = They are</em>: Chúng ở...).",
            "Phân biệt <strong>in</strong> (ở bên trong phòng: <em>in the kitchen</em>) và <strong>on</strong> (ở trên mặt bàn/giường: <em>on the table</em>)."
          ]
        },
        activities: {
          act1: {
            title: '1. Look, listen and repeat',
            vnTitle: 'Nhìn, nghe và nhắc lại (Audio chuẩn Track 26)',
            audioSrc: AUDIO_DIR + 'Track 26.mp3',
            trackLabel: 'Track 26 – SGK Tập 2',
            scenes: [
              {
                label: 'a',
                img: 'assets/unit13/l2_act1_a.png',
                caption: 'Bạn gái giới thiệu phòng khách nhà mình',
                lines: [
                  { speaker: 'Mai', voiceVariant: 'A', en: 'This is the living room.', vn: 'Đây là phòng khách.' }
                ]
              },
              {
                label: 'b',
                img: 'assets/unit13/l2_act1_b.png',
                caption: 'Lucy hỏi xem mấy chiếc ghế đang ở đâu',
                lines: [
                  { speaker: 'Lucy', voiceVariant: 'B', en: 'Where are the chairs?', vn: 'Những chiếc ghế ở đâu vậy?' },
                  { speaker: 'Mai', voiceVariant: 'A', en: "They're in the kitchen.", vn: 'Chúng ở trong phòng bếp.' }
                ]
              }
            ]
          },
          act2: {
            title: '2. Listen, point and say',
            vnTitle: 'Nghe, chỉ và nói vị trí đồ vật (Audio chuẩn Track 27)',
            audioSrc: AUDIO_DIR + 'Track 27.mp3',
            trackLabel: 'Track 27 – SGK Tập 2',
            cards: [
              { label: 'a', word: 'tables / in the living room', ipa: '/ˈteɪblz/', vn: 'những cái bàn / trong phòng khách', img: 'assets/unit13/l2_act2_tables.png', q: 'Where are the tables?', a: "They're in the living room." },
              { label: 'b', word: 'chairs / in the living room', ipa: '/tʃeəz/', vn: 'những cái ghế / trong phòng khách', img: 'assets/unit13/l2_act2_chairs.png', q: 'Where are the chairs?', a: "They're in the living room." },
              { label: 'c', word: 'books / on the table', ipa: '/bʊks/', vn: 'những quyển sách / trên mặt bàn', img: 'assets/unit13/l2_act2_books.png', q: 'Where are the books?', a: "They're on the table." },
              { label: 'd', word: 'lamps / on the table', ipa: '/læmps/', vn: 'những chiếc đèn / trên mặt bàn', img: 'assets/unit13/l2_act2_lamps.png', q: 'Where are the lamps?', a: "They're on the table." }
            ]
          },
          act3: {
            title: "3. Let's talk",
            vnTitle: 'Quan sát tranh và chạm vào từng đồ vật để thực hành "Where are ...?"',
            img: 'assets/unit13/l2_act3_talk.png',
            hotspots: [
              { id: 'u13_t_chairs', label: 'Chairs (Ghế)', x: 24, y: 48, q: 'Where are the chairs?', a: "They're in the living room.", vn: 'Những cái ghế đang đặt trong phòng.' },
              { id: 'u13_t_tables', label: 'Tables (Bàn)', x: 35, y: 66, q: 'Where are the tables?', a: "They're here.", vn: 'Hai chiếc bàn lớn đặt ngay ở đây.' },
              { id: 'u13_t_lamps', label: 'Lamps (Đèn)', x: 56, y: 28, q: 'Where are the lamps?', a: "They're on the table.", vn: 'Hai chiếc đèn đặt trên mặt bàn (on the table).' },
              { id: 'u13_t_books', label: 'Books (Sách)', x: 68, y: 40, q: 'Where are the books?', a: "They're on the table.", vn: 'Những quyển sách đặt trên bàn (on the table).' }
            ]
          },
          act4: {
            title: '4. Listen and number',
            vnTitle: 'Nghe và đánh số 1–4 vị trí những chiếc đèn (Audio chuẩn Track 28)',
            audioSrc: AUDIO_DIR + 'Track 28.mp3',
            trackLabel: 'Track 28 – SGK Tập 2',
            pictures: [
              { key: 'a', label: 'a (bathroom – phòng tắm)', img: 'assets/unit13/l2_act4_a.png', answer: '3', script: "3. Where are the lamps? They're in the bathroom." },
              { key: 'b', label: 'b (bedroom – phòng ngủ)', img: 'assets/unit13/l2_act4_b.png', answer: '4', script: "4. Where are the lamps? They're in the bedroom." },
              { key: 'c', label: 'c (living room – phòng khách)', img: 'assets/unit13/l2_act4_c.png', answer: '1', script: "1. Where are the lamps? They're in the living room." },
              { key: 'd', label: 'd (kitchen – phòng bếp)', img: 'assets/unit13/l2_act4_d.png', answer: '2', script: "2. Where are the lamps? They're in the kitchen." }
            ]
          },
          act5: {
            title: '5. Look, circle and read',
            vnTitle: 'Nhìn ảnh bên phải rồi khoanh đáp án a hoặc b đúng',
            items: [
              {
                id: 'u13_l2_5_1',
                img: 'assets/unit13/l2_act5_1.png',
                prompt: "1. A: Where are the ___?   B: They're in the kitchen.",
                a: 'a. lamps',
                b: 'b. tables',
                answer: 'b',
                explain: "Trong tranh là 2 cái bàn trong bếp → tables (b)."
              },
              {
                id: 'u13_l2_5_2',
                img: 'assets/unit13/l2_act5_2.png',
                prompt: "2. A: Where are the ___?   B: They're on the table.",
                a: 'a. pens',
                b: 'b. books',
                answer: 'b',
                explain: "Trên mặt bàn là chồng sách → books (b)."
              },
              {
                id: 'u13_l2_5_3',
                img: 'assets/unit13/l2_act5_3.png',
                prompt: "3. A: Where are the tables?   B: They're ___.",
                a: 'a. in the kitchen',
                b: 'b. in the living room',
                answer: 'a',
                explain: 'Bức tranh vẽ bàn ăn bên trong phòng bếp có bếp ga và bồn rửa → in the kitchen (a).'
              },
              {
                id: 'u13_l2_5_4',
                img: 'assets/unit13/l2_act5_4.png',
                prompt: "4. A: Where are the chairs?   B: They're ___.",
                a: 'a. in the living room',
                b: 'b. in the bedroom',
                answer: 'b',
                explain: 'Bức tranh vẽ chiếc ghế cạnh giường ngủ → in the bedroom (b).'
              }
            ]
          },
          act6: {
            title: "6. Let's play: Bingo!",
            vnTitle: 'Trò chơi Bingo 9 ô từ vựng Unit 13 – Nghe máy đọc và bấm đúng từ để nối 3 ô thẳng hàng!',
            words: ['there', 'in', 'on', 'tables', 'chairs', 'lamps', 'living room', 'bedroom', 'kitchen']
          }
        }
      },

      {
        id: 'lesson3',
        title: 'Lesson 3',
        vnTitle: 'Ngữ âm (ou / ow), Nhịp điệu, Đọc viết & Dự án',
        pages: 'SGK Tr. 22–23',
        grammarTip: {
          title: 'Ghi nhớ nhanh Lesson 3 (Ngữ âm ou & ow)',
          points: [
            'Vần <strong>ou</strong> đọc là <strong>/aʊ/</strong>: <strong>house</strong> (/haʊs/ – ngôi nhà).',
            'Vần <strong>ow</strong> cũng đọc là <strong>/aʊ/</strong>: <strong>brown</strong> (/braʊn/ – màu nâu).',
            'Luyện phân biệt câu: <strong>I like a big house.</strong> (Mình thích...) vs <strong>I don\'t like a brown house.</strong> (Mình không thích...).'
          ]
        },
        activities: {
          act1: {
            title: '1. Listen and repeat (Phonics: ou / ow)',
            vnTitle: 'Nghe và nhắc lại hai vần ou và ow (Audio chuẩn Track 29)',
            audioSrc: AUDIO_DIR + 'Track 29.mp3',
            trackLabel: 'Track 29 – SGK Tập 2',
            items: [
              { sound: 'ou', word: 'house', ipa: '/haʊs/', sentence: "Wow, it's a big house!", vn: 'Ồ, đó là một ngôi nhà lớn!' },
              { sound: 'ow', word: 'brown', ipa: '/braʊn/', sentence: "Wow, it's a brown house!", vn: 'Ồ, đó là một ngôi nhà màu nâu!' }
            ]
          },
          act2: {
            title: '2. Listen and circle',
            vnTitle: 'Nghe và chọn câu a hoặc b đúng (Audio chuẩn Track 30)',
            audioSrc: AUDIO_DIR + 'Track 30.mp3',
            trackLabel: 'Track 30 – SGK Tập 2',
            items: [
              {
                id: 1,
                audioText: 'I like a brown house.',
                a: 'a. I like a big house.',
                b: 'b. I like a brown house.',
                answer: 'b',
                explain: "Audio đọc: 'I like a brown house.' → Chọn b."
              },
              {
                id: 2,
                audioText: "I don't like a brown house.",
                a: "a. I don't like a big house.",
                b: "b. I don't like a brown house.",
                answer: 'b',
                explain: "Audio đọc: 'I don't like a brown house.' → Chọn b."
              }
            ]
          },
          act3: {
            title: "3. Let's chant",
            vnTitle: 'Đọc nhịp điệu chào đón bạn tới thăm nhà (Audio chuẩn Track 31)',
            audioSrc: AUDIO_DIR + 'Track 31.mp3',
            trackLabel: 'Track 31 – SGK Tập 2',
            img: 'assets/unit13/l3_act3_chant.png',
            stanzas: [
              ['Big house, big house.', "It's a big house.", "It's my big house.", 'Come in, please!'],
              ['Brown house, brown house.', "It's a brown house.", "It's my brown house.", 'Come in, please!']
            ]
          },
          act4: {
            title: '4. Read and complete',
            vnTitle: 'Đọc đoạn giới thiệu ngôi nhà của Mary và hoàn thành 4 câu bên dưới',
            passage: 'My name is Mary. Here is my house. This is the living room and this is the bedroom. That is the kitchen and that is the bathroom. The chairs and the table are in the kitchen. The books are on the table.',
            passageVn: 'Tên mình là Mary. Đây là nhà mình. Đây là phòng khách và đây là phòng ngủ. Kia là phòng bếp và kia là phòng tắm. Những cái ghế và cái bàn ở trong bếp. Những quyển sách ở trên bàn.',
            bank: ['the bedroom', 'the kitchen', 'the table'],
            items: [
              { id: 'r1', parts: ['1. This is the living room and this is ', { id: 'r1', answer: 'the bedroom' }, '.'], speakFull: 'This is the living room and this is the bedroom.' },
              { id: 'r2', parts: ['2. That is ', { id: 'r2', answer: 'the kitchen' }, ' and that is the bathroom.'], speakFull: 'That is the kitchen and that is the bathroom.' },
              { id: 'r3', parts: ['3. The chairs and the table are in ', { id: 'r3', answer: 'the kitchen' }, '.'], speakFull: 'The chairs and the table are in the kitchen.' },
              { id: 'r4', parts: ['4. The books are on ', { id: 'r4', answer: 'the table' }, '.'], speakFull: 'The books are on the table.' }
            ]
          },
          act5: {
            title: "5. Let's write",
            vnTitle: 'Quan sát tranh phòng ngủ bên phải và điền giới từ in / on đúng (SGK Tr. 23)',
            img: 'assets/unit13/l3_act5_bedroom.png',
            bank: ['in', 'on'],
            items: [
              {
                id: 'w_bed',
                img: 'assets/unit13/l3_act5_bedroom.png',
                parts: [
                  'Look at my bedroom. The table is ', { id: 'w1', answer: 'in' }, ' the bedroom. ',
                  'My school bag is ', { id: 'w2', answer: 'on' }, ' the table. ',
                  'The teddy bear is ', { id: 'w3', answer: 'on' }, ' the bed.'
                ],
                speakFull: 'Look at my bedroom. The table is in the bedroom. My school bag is on the table. The teddy bear is on the bed.',
                vn: 'Bàn ở TRONG phòng ngủ (in); cặp sách ở TRÊN bàn (on); gấu bông ở TRÊN giường (on).'
              }
            ]
          },
          act6: {
            title: "6. Project: My doll's house",
            vnTitle: 'Mô tả ngôi nhà búp bê tự làm bằng bìa cứng hoặc que kem',
            img: 'assets/unit13/l3_act6_dollhouse.png'
          }
        }
      }
    ],

    workbook: {
      pages: 'SBT Global Success – Trang 60–63 (Unit 13: My house)',
      a1: {
        title: 'A1. Complete and say',
        vnTitle: 'Điền vần -ou hoặc -ow vào ô trống rồi đọc to',
        items: [
          { id: 'u13_a1_a', prefix: 'h', suffix: 'se', answer: 'ou', full: 'house', vn: 'ngôi nhà', options: ['ou', 'ow'] },
          { id: 'u13_a1_b', prefix: 'br', suffix: 'n', answer: 'ow', full: 'brown', vn: 'màu nâu', options: ['ou', 'ow'] }
        ]
      },
      a2: {
        title: 'A2. Do the puzzle (Ô chữ 6 từ SBT Trang 60)',
        vnTitle: 'Nhìn 6 hình gợi ý xung quanh để hoàn thành các hàng ngang & hàng dọc!',
        clues: [
          { num: 1, dir: 'Ngang', img: 'assets/unit13/sbt_a2_table.png', word: 'table', given: { 0: 't', 2: 'b' }, coords: [[0,3],[0,4],[0,5],[0,6],[0,7]] },
          { num: 2, dir: 'Ngang', img: 'assets/unit13/sbt_a2_kitchen.png', word: 'kitchen', given: { 0: 'k', 6: 'n' }, coords: [[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6]] },
          { num: 3, dir: 'Ngang', img: 'assets/unit13/sbt_a2_chair.png', word: 'chair', given: { 0: 'c', 1: 'h' }, coords: [[3,1],[3,2],[3,3],[3,4],[3,5]] },
          { num: 4, dir: 'Ngang', img: 'assets/unit13/sbt_a2_house.png', word: 'house', given: { 0: 'h', 4: 'e' }, coords: [[4,4],[4,5],[4,6],[4,7],[4,8]] },
          { num: 5, dir: 'Ngang', img: 'assets/unit13/sbt_a2_bathroom.png', word: 'bathroom', given: { 0: 'b', 4: 'r', 7: 'm' }, coords: [[5,0],[5,1],[5,2],[5,3],[5,4],[5,5],[5,6],[5,7]] },
          { num: 6, dir: 'Dọc', img: 'assets/unit13/sbt_a2_bed.png', word: 'bedroom', given: { 0: 'b', 2: 'd', 3: 'r', 6: 'm' }, coords: [[0,5],[1,5],[2,5],[3,5],[4,5],[5,5],[6,5]] }
        ]
      },
      a3: {
        title: 'A3. Read and match',
        vnTitle: 'Nối 6 từ/cụm từ tiếng Anh với hình ảnh đồ vật & phòng đúng',
        left: [
          { id: '1', text: '1. tables', answer: 'b' },
          { id: '2', text: '2. bathroom', answer: 'd' },
          { id: '3', text: '3. chairs', answer: 'a' },
          { id: '4', text: '4. living room', answer: 'f' },
          { id: '5', text: '5. kitchen', answer: 'c' },
          { id: '6', text: '6. lamp', answer: 'e' }
        ],
        right: [
          { key: 'a', label: 'a (4 cái ghế)', img: 'assets/unit13/sbt_a3_a.png' },
          { key: 'b', label: 'b (2 cái bàn)', img: 'assets/unit13/sbt_a3_b.png' },
          { key: 'c', label: 'c (phòng bếp)', img: 'assets/unit13/sbt_a3_c.png' },
          { key: 'd', label: 'd (phòng tắm)', img: 'assets/unit13/sbt_a3_d.png' },
          { key: 'e', label: 'e (đèn bàn)', img: 'assets/unit13/sbt_a3_e.png' },
          { key: 'f', label: 'f (phòng khách)', img: 'assets/unit13/sbt_a3_f.png' }
        ]
      },
      b1: {
        title: 'B1. Read and match (Ghép câu hoàn chỉnh)',
        vnTitle: 'Nối phần đầu bên trái với vế tiếp theo đúng bên phải',
        left: [
          { id: 1, text: "1. Where's", answer: 'd' },
          { id: 2, text: "2. It's", answer: 'c' },
          { id: 3, text: '3. Where', answer: 'a' },
          { id: 4, text: "4. They're in", answer: 'b' }
        ],
        right: [
          { key: 'a', text: 'a. are the chairs?' },
          { key: 'b', text: 'b. the kitchen.' },
          { key: 'c', text: 'c. here.' },
          { key: 'd', text: 'd. the living room?' }
        ]
      },
      b2: {
        title: 'B2. Look, match and read',
        vnTitle: 'Quan sát tranh phòng ngủ bên dưới và nối câu hỏi với câu trả lời đúng',
        img: 'assets/unit13/sbt_b2_bedroom.png',
        left: [
          { id: 1, text: "1. Where's the robot?", answer: 'b' },
          { id: 2, text: "2. Where's the table?", answer: 'd' },
          { id: 3, text: '3. Where are the chairs?', answer: 'a' },
          { id: 4, text: '4. Where are the lamps?', answer: 'c' }
        ],
        right: [
          { key: 'a', text: "a. They're at the table." },
          { key: 'b', text: "b. It's on the bed." },
          { key: 'c', text: "c. They're on the table." },
          { key: 'd', text: "d. It's in the bedroom." }
        ]
      },
      b3: {
        title: 'B3. Make sentences',
        vnTitle: 'Chạm từng thẻ từ theo đúng trật tự câu',
        items: [
          { id: 'u13_b3_1', tokens: ['is', 'bedroom', 'The', 'here'], answer: 'The bedroom is here.', vn: 'Phòng ngủ ở đây.' },
          { id: 'u13_b3_2', tokens: ['chairs', 'are', 'Where', 'the'], answer: 'Where are the chairs?', vn: 'Những cái ghế ở đâu vậy?' },
          { id: 'u13_b3_3', tokens: ['are', 'the table', 'on', 'The lamps'], answer: 'The lamps are on the table.', vn: 'Những chiếc đèn ở trên mặt bàn.' },
          { id: 'u13_b3_4', tokens: ['living room', 'is', 'Where', 'the'], answer: 'Where is the living room?', vn: 'Phòng khách ở đâu?' }
        ]
      },
      c1: {
        title: 'C. Speaking – Ask and answer',
        vnTitle: 'Nhìn bóng suy nghĩ trong tranh, chọn câu trả lời đúng theo đáp án SBT Tr. 114',
        items: [
          { id: 'c_a', img: 'assets/unit13/sbt_c_a.png', q: "Where's the kitchen?", prefix: "It's ", suffix: '.', answer: 'here', options: ['here', 'there', 'on the table'], full: "Where's the kitchen? It's here.", vn: 'Phòng bếp hiện ở vị trí gần → here.' },
          { id: 'c_b', img: 'assets/unit13/sbt_c_b.png', q: "Where's the table?", prefix: "It's ", suffix: '.', answer: 'in the living room', options: ['in the living room', 'in the kitchen', 'in the bedroom'], full: "Where's the table? It's in the living room.", vn: 'Trong bóng nghĩ bàn đặt cạnh sofa → in the living room.' },
          { id: 'c_c', img: 'assets/unit13/sbt_c_c.png', q: 'Where are the books?', prefix: "They're ", suffix: '.', answer: 'on the table', options: ['on the table', 'on the bed', 'in the bathroom'], full: "Where are the books? They're on the table.", vn: 'Sách đặt trên mặt bàn → on the table.' },
          { id: 'c_d', img: 'assets/unit13/sbt_c_d.png', q: 'Where are the lamps?', prefix: "They're ", suffix: '.', answer: 'in the bathroom', options: ['in the bathroom', 'in the bedroom', 'in the living room'], full: "Where are the lamps? They're in the bathroom.", vn: 'Bóng nghĩ là đèn trong phòng tắm (có bồn rửa mặt & vòi sen) → in the bathroom.' }
        ]
      },
      d1: {
        title: 'D1. Read and match',
        vnTitle: 'Đọc 6 câu mô tả và nối với tranh a–f tương ứng',
        left: [
          { id: '1', text: '1. This is my house.', answer: 'c' },
          { id: '2', text: '2. The living room is here.', answer: 'f' },
          { id: '3', text: '3. The kitchen and the bathroom are there.', answer: 'e' },
          { id: '4', text: '4. This is my bedroom.', answer: 'a' },
          { id: '5', text: '5. Look at the table and two chairs in my bedroom.', answer: 'b' },
          { id: '6', text: '6. My school bag and toys are on the table.', answer: 'd' }
        ],
        right: [
          { key: 'a', label: 'a (phòng ngủ)', img: 'assets/unit13/sbt_d1_a.png' },
          { key: 'b', label: 'b (bàn & 2 ghế)', img: 'assets/unit13/sbt_d1_b.png' },
          { key: 'c', label: 'c (ngôi nhà)', img: 'assets/unit13/sbt_d1_c.png' },
          { key: 'd', label: 'd (cặp & đồ chơi trên bàn)', img: 'assets/unit13/sbt_d1_d.png' },
          { key: 'e', label: 'e (bếp & phòng tắm)', img: 'assets/unit13/sbt_d1_e.png' },
          { key: 'f', label: 'f (phòng khách)', img: 'assets/unit13/sbt_d1_f.png' }
        ]
      },
      d2: {
        title: 'D2. Read and complete',
        vnTitle: 'Chọn 5 từ gợi ý điền vào đoạn văn mô tả phòng ngủ',
        bank: ['bedroom', 'in', 'lamps', 'on', 'there'],
        blanks: [
          { id: 'd2_1', answer: 'bedroom' },
          { id: 'd2_2', answer: 'in' },
          { id: 'd2_3', answer: 'there' },
          { id: 'd2_4', answer: 'lamps' },
          { id: 'd2_5', answer: 'on' }
        ],
        fullSpeak: 'This is my bedroom. Come in, please! The desk and the chairs are there. My school things and the lamps are on the table.'
      },
      e1: {
        title: 'E1. Write the answers',
        vnTitle: 'Quan sát 4 bức tranh bên phải và hoàn thành câu trả lời đúng theo SBT Tr. 114',
        items: [
          { id: 'e1_1', img: 'assets/unit13/sbt_e1_1.png', q: '1. Where is the living room?', answer: 'It is here.', bank: ['It is here.', 'It is there.'], explain: 'Bàn tay chỉ sát gần phòng khách → It is here.' },
          { id: 'e1_2', img: 'assets/unit13/sbt_e1_2.png', q: '2. Where is the kitchen?', answer: 'It is there.', bank: ['It is there.', 'It is here.'], explain: 'Bàn tay chỉ ở khoảng cách xa bếp → It is there.' },
          { id: 'e1_3', img: 'assets/unit13/sbt_e1_3.png', q: '3. Where is the table?', answer: 'It is in the bedroom.', bank: ['It is in the bedroom.', 'It is in the living room.'], explain: 'Cái bàn nằm cạnh chiếc giường ngủ → It is in the bedroom.' },
          { id: 'e1_4', img: 'assets/unit13/sbt_e1_4.png', q: '4. Where are the lamps?', answer: 'They are in the bathroom.', bank: ['They are in the bathroom.', 'They are in the kitchen.'], explain: 'Hai chiếc đèn treo trong phòng tắm → They are in the bathroom.' }
        ]
      },
      e2: {
        title: 'E2. Look and write',
        vnTitle: 'Nhìn bức tranh phòng ngủ (bàn gần, giường xa, búp bê trên giường, cặp & đèn trên bàn)',
        img: 'assets/unit13/sbt_e2_bedroom.png',
        bank: ['bedroom', 'there', 'on', 'table'],
        blanks: [
          { id: 'e2_1', answer: 'bedroom' },
          { id: 'e2_2', answer: 'there' },
          { id: 'e2_3', answer: 'on' },
          { id: 'e2_4', answer: 'table' }
        ],
        fullSpeak: 'This is my bedroom. Look! The table is here. The bed is there. The doll is on the bed. My school bag and the lamps are on the table.'
      }
    },

    practiceGames: {
      listeningQuiz: [
        {
          id: 'u13_lq1',
          prompt: 'Nghe kỹ câu hỏi và trả lời rồi chọn tranh đúng (gần hay xa):',
          audioText: "Where's the living room? It's here.",
          options: [
            { key: 'a', label: "Tranh a: Phòng khách ở gần (It's here)", img: 'assets/unit13/l1_act4_1a.png' },
            { key: 'b', label: "Tranh b: Phòng khách ở xa (It's there)", img: 'assets/unit13/l1_act4_1b.png' }
          ],
          answer: 'a',
          explain: "Nghe được \"It's here.\" (ở đây – chỉ gần) → Tranh a."
        },
        {
          id: 'u13_lq2',
          prompt: 'Nghe xem phòng ngủ ở gần (here) hay ở xa (there):',
          audioText: "Where's the bedroom? It's there.",
          options: [
            { key: 'a', label: "Tranh a: Phòng ngủ ở gần (It's here)", img: 'assets/unit13/l1_act4_2a.png' },
            { key: 'b', label: "Tranh b: Phòng ngủ ở xa (It's there)", img: 'assets/unit13/l1_act4_2b.png' }
          ],
          answer: 'b',
          explain: "Nghe được \"It's there.\" (ở kia – chỉ xa) → Tranh b."
        },
        {
          id: 'u13_lq3',
          prompt: 'Nghe xem những chiếc đèn (lamps) đang ở căn phòng nào?',
          audioText: "Where are the lamps? They're in the kitchen.",
          options: [
            { key: 'living', label: 'in the living room', img: 'assets/unit13/l2_act4_c.png' },
            { key: 'kitchen', label: 'in the kitchen', img: 'assets/unit13/l2_act4_d.png' },
            { key: 'bathroom', label: 'in the bathroom', img: 'assets/unit13/l2_act4_a.png' },
            { key: 'bedroom', label: 'in the bedroom', img: 'assets/unit13/l2_act4_b.png' }
          ],
          answer: 'kitchen',
          explain: "Nghe được: \"They're in the kitchen.\" → Trong phòng bếp."
        },
        {
          id: 'u13_lq4',
          prompt: 'Nghe xem những chiếc đèn đang ở đâu?',
          audioText: "Where are the lamps? They're in the bathroom.",
          options: [
            { key: 'bathroom', label: 'in the bathroom', img: 'assets/unit13/l2_act4_a.png' },
            { key: 'bedroom', label: 'in the bedroom', img: 'assets/unit13/l2_act4_b.png' },
            { key: 'living', label: 'in the living room', img: 'assets/unit13/l2_act4_c.png' },
            { key: 'kitchen', label: 'in the kitchen', img: 'assets/unit13/l2_act4_d.png' }
          ],
          answer: 'bathroom',
          explain: "Nghe được: \"They're in the bathroom.\" → Trong phòng tắm."
        },
        {
          id: 'u13_lq5',
          prompt: 'Nghe xem những cái ghế ở trong phòng nào?',
          audioText: "Where are the chairs? They're in the kitchen.",
          options: [
            { key: 'kitchen', label: "They're in the kitchen." },
            { key: 'bedroom', label: "They're in the bedroom." },
            { key: 'table', label: "They're on the table." },
            { key: 'bathroom', label: "They're in the bathroom." }
          ],
          answer: 'kitchen',
          explain: "Audio đọc: \"They're in the kitchen.\""
        },
        {
          id: 'u13_lq6',
          prompt: 'Nghe xem những quyển sách ở đâu?',
          audioText: "Where are the books? They're on the table.",
          options: [
            { key: 'on_table', label: 'on the table (trên bàn)', img: 'assets/unit13/l2_act2_books.png' },
            { key: 'in_living', label: 'in the living room', img: 'assets/unit13/l2_act2_tables.png' }
          ],
          answer: 'on_table',
          explain: "Audio đọc: \"They're on the table.\""
        },
        {
          id: 'u13_lq7',
          prompt: 'Nghe câu luyện phát âm Lesson 3 và chọn câu đúng:',
          audioText: "I don't like a brown house.",
          options: [
            { key: 'a', label: "I don't like a big house." },
            { key: 'b', label: "I don't like a brown house." }
          ],
          answer: 'b',
          explain: "Nghe được từ \"brown house\" (ngôi nhà màu nâu) → b."
        },
        {
          id: 'u13_lq8',
          prompt: 'Nghe Mary giới thiệu và chọn xem bàn ghế ở đâu?',
          audioText: 'Here is my house. The chairs and the table are in the kitchen. The books are on the table.',
          options: [
            { key: 'kitchen', label: 'in the kitchen' },
            { key: 'living', label: 'in the living room' },
            { key: 'bedroom', label: 'in the bedroom' },
            { key: 'bathroom', label: 'in the bathroom' }
          ],
          answer: 'kitchen',
          explain: '"The chairs and the table are in the kitchen."'
        }
      ],

      matchingPairs: [
        { id: 'living_room', en: 'living room', vn: 'phòng khách', img: 'assets/unit13/l1_act2_livingroom.png', emoji: '🛋️' },
        { id: 'bedroom', en: 'bedroom', vn: 'phòng ngủ', img: 'assets/unit13/l1_act2_bedroom.png', emoji: '🛏️' },
        { id: 'kitchen', en: 'kitchen', vn: 'phòng bếp', img: 'assets/unit13/l1_act2_kitchen.png', emoji: '🍳' },
        { id: 'bathroom', en: 'bathroom', vn: 'phòng tắm', img: 'assets/unit13/l1_act2_bathroom.png', emoji: '🛁' },
        { id: 'house', en: 'house', vn: 'ngôi nhà', img: 'assets/unit13/l3_act3_chant.png', emoji: '🏠' },
        { id: 'table', en: 'table', vn: 'cái bàn', img: 'assets/unit13/l2_act2_tables.png', emoji: '🪵' },
        { id: 'chair', en: 'chair', vn: 'cái ghế', img: 'assets/unit13/l2_act2_chairs.png', emoji: '🪑' },
        { id: 'lamp', en: 'lamp', vn: 'chiếc đèn', img: 'assets/unit13/l2_act2_lamps.png', emoji: '💡' },
        { id: 'here', en: 'here', vn: 'ở đây (gần)', emoji: '👇' },
        { id: 'there', en: 'there', vn: 'ở kia (xa)', emoji: '👉' },
        { id: 'on', en: 'on', vn: 'bên trên', emoji: '📤' },
        { id: 'brown', en: 'brown', vn: 'màu nâu', emoji: '🟤' }
      ],

      sentenceBuilder: [
        { id: 'u13_sb1', vn: 'Phòng ngủ của bạn ở đâu?', answer: "Where's your bedroom?", tokens: ["Where's", 'your', 'bedroom?'] },
        { id: 'u13_sb2', vn: 'Nó ở ngay đây nè.', answer: "It's here.", tokens: ["It's", 'here.'] },
        { id: 'u13_sb3', vn: 'Phòng ngủ thì ở đây.', answer: 'The bedroom is here.', tokens: ['The', 'bedroom', 'is', 'here.'] },
        { id: 'u13_sb4', vn: 'Những chiếc ghế đang ở đâu vậy?', answer: 'Where are the chairs?', tokens: ['Where', 'are', 'the', 'chairs?'] },
        { id: 'u13_sb5', vn: 'Chúng ở trong phòng bếp.', answer: "They're in the kitchen.", tokens: ["They're", 'in', 'the', 'kitchen.'] },
        { id: 'u13_sb6', vn: 'Những chiếc đèn ở trên mặt bàn.', answer: 'The lamps are on the table.', tokens: ['The', 'lamps', 'are', 'on', 'the', 'table.'] },
        { id: 'u13_sb7', vn: 'Phòng khách ở đâu?', answer: 'Where is the living room?', tokens: ['Where', 'is', 'the', 'living room?'] },
        { id: 'u13_sb8', vn: 'Ồ, đó là một ngôi nhà màu nâu!', answer: "Wow, it's a brown house!", tokens: ['Wow,', "it's", 'a', 'brown', 'house!'] }
      ],

      houseChallenge: [
        {
          question: 'Nhìn ảnh & bàn tay chỉ gần: "Where\'s the living room?"',
          img: 'assets/unit13/l1_act5_1.png',
          options: ["It's here.", "It's there.", "They're here.", "They're in the kitchen."],
          answer: "It's here.",
          hint: 'Bàn tay chỉ sát ngay góc ảnh (khoảng cách gần) → It\'s here.'
        },
        {
          question: 'Nhìn ảnh & bàn tay chỉ xa: "Where\'s the kitchen?"',
          img: 'assets/unit13/l1_act5_2.png',
          options: ["It's there.", "It's here.", "They're there.", "It's on the table."],
          answer: "It's there.",
          hint: 'Bàn tay chỉ từ xa về phía bếp → It\'s there.'
        },
        {
          question: 'Nhìn ảnh bên dưới: Đây là căn phòng nào?',
          img: 'assets/unit13/l1_act2_bathroom.png',
          options: ['bathroom', 'bedroom', 'kitchen', 'living room'],
          answer: 'bathroom',
          hint: 'Có bồn tắm và bồn rửa mặt → bathroom (phòng tắm).'
        },
        {
          question: 'Nhìn ảnh bên dưới: "Where are the books?"',
          img: 'assets/unit13/l2_act2_books.png',
          options: ["They're on the table.", "They're in the bathroom.", "It's on the table.", "They're under the chair."],
          answer: "They're on the table.",
          hint: 'Sách (số nhiều → They\'re) đặt trên mặt bàn → They\'re on the table.'
        },
        {
          question: 'Nhìn ảnh: "Where are the lamps?"',
          img: 'assets/unit13/l2_act4_a.png',
          options: ["They're in the bathroom.", "They're in the kitchen.", "They're in the bedroom.", "They're in the living room."],
          answer: "They're in the bathroom.",
          hint: 'Hai chiếc đèn treo phía trên gương & bồn rửa trong phòng tắm → bathroom.'
        },
        {
          question: 'Nhìn ảnh SBT B2: "Where\'s the robot?"',
          img: 'assets/unit13/sbt_b2_bedroom.png',
          options: ["It's on the bed.", "It's on the table.", "It's in the kitchen.", "They're on the bed."],
          answer: "It's on the bed.",
          hint: 'Chú rô-bốt nhỏ đang đứng trên chiếc giường → It\'s on the bed.'
        },
        {
          question: 'Nhìn ảnh Lesson 3: "The teddy bear is ___ the bed."',
          img: 'assets/unit13/l3_act5_bedroom.png',
          options: ['on', 'in', 'here', 'there'],
          answer: 'on',
          hint: 'Gấu bông nằm trên bề mặt giường → dùng giới từ "on".'
        },
        {
          question: 'Nhìn ảnh Lesson 3: "The table is ___ the bedroom."',
          img: 'assets/unit13/l3_act5_bedroom.png',
          options: ['in', 'on', 'at', 'here'],
          answer: 'in',
          hint: 'Cái bàn nằm bên trong phòng ngủ → dùng giới từ "in".'
        },
        {
          question: 'Chọn từ viết ĐÚNG chính tả cho "phòng bếp":',
          options: ['kitchen', 'kichen', 'kitcken', 'kitchan'],
          answer: 'kitchen',
          hint: 'Phòng bếp viết đầy đủ là k-i-t-c-h-e-n.'
        },
        {
          question: 'Chọn từ chứa vần "ow" giống "brown":',
          options: ['now', 'house', 'mouse', 'room'],
          answer: 'now',
          hint: 'now và brown đều chứa hai chữ cái "ow".'
        }
      ],

      grammarQuiz: [
        {
          question: 'Chọn từ hỏi đúng: "___ is the bathroom? – It\'s there."',
          options: ['Where', 'Who', 'What', 'How old'],
          answer: 'Where',
          explain: 'Hỏi vị trí ("ở đâu") dùng từ để hỏi "Where".'
        },
        {
          question: 'Phân biệt số ít / số nhiều: "Where ___ the lamps?"',
          options: ['are', 'is', 'am', "isn't"],
          answer: 'are',
          explain: '"the lamps" có -s (số nhiều) → dùng động từ to be "are".'
        },
        {
          question: 'Hoàn thành câu trả lời: "Where are the chairs? – ___ in the living room."',
          options: ["They're", "It's", 'He\'s', "She's"],
          answer: "They're",
          explain: 'Hỏi "Where are the chairs?" (số nhiều) trả lời bằng "They\'re..." (They are).'
        },
        {
          question: 'Điền giới từ đúng: "My books are ___ the table."',
          options: ['on', 'in', 'here', 'there'],
          answer: 'on',
          explain: 'Đặt trên bề mặt bàn dùng "on the table".'
        },
        {
          question: 'Điền giới từ đúng: "The tables are ___ the kitchen."',
          options: ['in', 'on', 'to', 'brown'],
          answer: 'in',
          explain: 'Ở bên trong một căn phòng dùng "in": in the kitchen.'
        },
        {
          question: 'Chọn vần đúng cho từ ngôi nhà: "h__se"',
          options: ['ou', 'ow', 'oo', 'oa'],
          answer: 'ou',
          explain: 'Từ ngôi nhà viết là h-o-u-s-e.'
        },
        {
          question: 'Chọn vần đúng cho màu nâu: "br__n"',
          options: ['ow', 'ou', 'oa', 'au'],
          answer: 'ow',
          explain: 'Màu nâu viết là b-r-o-w-n.'
        },
        {
          question: 'Tìm lỗi sai cần sửa trong câu: "Where is the chairs?"',
          options: ['Sửa "is" → "are"', 'Sửa "Where" → "Who"', 'Sửa "the" → "a"', 'Không có lỗi sai'],
          answer: 'Sửa "is" → "are"',
          explain: 'Danh từ "chairs" số nhiều nên phải viết "Where are the chairs?".'
        }
      ],

      sbtMix: [
        {
          question: 'SBT A1: Điền vần còn thiếu cho từ "ngôi nhà": h___se',
          options: ['ou', 'ow', 'oo', 'ar'],
          answer: 'ou',
          explain: 'house viết bằng vần -ou- (h-o-u-s-e).'
        },
        {
          question: 'SBT A3: Nhìn tranh SBT này là đồ vật nào?',
          img: 'assets/unit13/sbt_a3_e.png',
          options: ['lamp', 'chair', 'table', 'bed'],
          answer: 'lamp',
          explain: 'Trong hình là chiếc đèn bàn → lamp.'
        },
        {
          question: 'SBT B1: Ghép phần tiếp theo đúng cho "They\'re in ___"',
          options: ['the kitchen.', 'here.', 'are the chairs?', 'the living room?'],
          answer: 'the kitchen.',
          explain: 'They\'re in + tên phòng (the kitchen).'
        },
        {
          question: 'SBT B2: Quan sát phòng ngủ: "Where are the lamps?"',
          img: 'assets/unit13/sbt_b2_bedroom.png',
          options: ["They're on the table.", "They're at the table.", "It's on the bed.", "It's in the bedroom."],
          answer: "They're on the table.",
          explain: 'Hai chiếc đèn đặt ngay trên mặt bàn → They\'re on the table.'
        },
        {
          question: 'SBT B3: Xếp thành câu hỏi đúng: chairs / are / Where / the',
          options: ['Where are the chairs?', 'Chairs are where the?', 'Where the chairs are?', 'Are where the chairs?'],
          answer: 'Where are the chairs?',
          explain: 'Trật tự câu hỏi: Where + are + the chairs?'
        },
        {
          question: 'SBT C: Nhìn bóng suy nghĩ: "Where are the lamps?"',
          img: 'assets/unit13/sbt_c_d.png',
          options: ["They're in the bathroom.", "They're on the table.", "It's in the kitchen.", "It's here."],
          answer: "They're in the bathroom.",
          explain: 'Đèn nằm bên trong phòng tắm → They\'re in the bathroom.'
        },
        {
          question: 'SBT D1: Chọn tranh đúng cho câu "My school bag and toys are on the table."',
          img: 'assets/unit13/sbt_d1_d.png',
          options: ['Cặp sách và đồ chơi trên mặt bàn (d)', 'Cái bàn và hai cái ghế (b)', 'Ngôi nhà (c)', 'Phòng khách (f)'],
          answer: 'Cặp sách và đồ chơi trên mặt bàn (d)',
          explain: 'School bag (cặp) + toys (đồ chơi) on the table → đúng hình d.'
        },
        {
          question: 'SBT D2: Điền từ đúng: "Come ___, please!"',
          options: ['in', 'on', 'there', 'bedroom'],
          answer: 'in',
          explain: 'Cụm mời vào nhà cố định trong Unit 13: "Come in, please!"'
        },
        {
          question: 'SBT E1: Viết câu trả lời cho "Where is the table?" (bên trong phòng ngủ)',
          img: 'assets/unit13/sbt_e1_3.png',
          options: ['It is in the bedroom.', 'They are in the bedroom.', 'It is on the bedroom.', 'They are in the bathroom.'],
          answer: 'It is in the bedroom.',
          explain: '"the table" là số ít nên dùng "It is in the bedroom."'
        },
        {
          question: 'SBT E2: Quan sát phòng ngủ: "The doll is ___ the bed."',
          img: 'assets/unit13/sbt_e2_bedroom.png',
          options: ['on', 'there', 'table', 'bedroom'],
          answer: 'on',
          explain: 'Búp bê ngồi trên bề mặt giường → on.'
        }
      ],

      wordScramble: [
        { id: 'u13_ws1', word: 'house', scrambled: 'o s h u e', vn: 'ngôi nhà', img: 'assets/unit13/l3_act3_chant.png' },
        { id: 'u13_ws2', word: 'brown', scrambled: 'r w b o n', vn: 'màu nâu', emoji: '🟤' },
        { id: 'u13_ws3', word: 'bedroom', scrambled: 'd e b o r m o', vn: 'phòng ngủ', img: 'assets/unit13/l1_act2_bedroom.png' },
        { id: 'u13_ws4', word: 'kitchen', scrambled: 'c k i h t e n', vn: 'phòng bếp', img: 'assets/unit13/l1_act2_kitchen.png' },
        { id: 'u13_ws5', word: 'bathroom', scrambled: 'h t b a o r m o', vn: 'phòng tắm', img: 'assets/unit13/l1_act2_bathroom.png' },
        { id: 'u13_ws6', word: 'table', scrambled: 'b t a l e', vn: 'cái bàn', img: 'assets/unit13/l2_act2_tables.png' },
        { id: 'u13_ws7', word: 'chair', scrambled: 'h r i a c', vn: 'cái ghế', img: 'assets/unit13/l2_act2_chairs.png' },
        { id: 'u13_ws8', word: 'lamp', scrambled: 'p m a l', vn: 'chiếc đèn', img: 'assets/unit13/l2_act2_lamps.png' }
      ],

      miniTest: [
        {
          id: 'u13_mt1',
          type: 'listen',
          prompt: 'Câu 1 (Nghe): Bấm loa và chọn bức tranh chỉ đúng vị trí phòng ngủ:',
          audioText: "Where's the bedroom? It's there.",
          options: [
            { key: 'here', label: "a. Phòng ngủ ở gần (It's here)", img: 'assets/unit13/l1_act4_2a.png' },
            { key: 'there', label: "b. Phòng ngủ ở xa (It's there)", img: 'assets/unit13/l1_act4_2b.png' }
          ],
          answer: 'there',
          explain: "Nghe được \"It's there.\" → bàn tay chỉ xa (b)."
        },
        {
          id: 'u13_mt2',
          type: 'listen',
          prompt: 'Câu 2 (Nghe): Những chiếc đèn đang ở đâu?',
          audioText: "Where are the lamps? They're in the living room.",
          options: [
            { key: 'living', label: 'in the living room', img: 'assets/unit13/l2_act4_c.png' },
            { key: 'kitchen', label: 'in the kitchen', img: 'assets/unit13/l2_act4_d.png' },
            { key: 'bathroom', label: 'in the bathroom', img: 'assets/unit13/l2_act4_a.png' },
            { key: 'bedroom', label: 'in the bedroom', img: 'assets/unit13/l2_act4_b.png' }
          ],
          answer: 'living',
          explain: "Nghe được \"They're in the living room.\""
        },
        {
          id: 'u13_mt3',
          type: 'mcq',
          prompt: 'Câu 3 (Từ vựng): Đây là phòng nào trong nhà?',
          img: 'assets/unit13/l1_act2_kitchen.png',
          options: [
            { key: 'a', label: 'kitchen (phòng bếp)' },
            { key: 'b', label: 'bathroom (phòng tắm)' },
            { key: 'c', label: 'bedroom (phòng ngủ)' },
            { key: 'd', label: 'living room (phòng khách)' }
          ],
          answer: 'a',
          explain: 'Phòng có tủ bếp, bếp nấu và tủ lạnh là kitchen.'
        },
        {
          id: 'u13_mt4',
          type: 'mcq',
          prompt: 'Câu 4 (Từ vựng): Nhìn tranh và chọn đúng câu: "Where are the ___?"',
          img: 'assets/unit13/l2_act2_chairs.png',
          options: [
            { key: 'a', label: 'chairs' },
            { key: 'b', label: 'tables' },
            { key: 'c', label: 'lamps' },
            { key: 'd', label: 'books' }
          ],
          answer: 'a',
          explain: 'Trong ảnh là những chiếc ghế → chairs.'
        },
        {
          id: 'u13_mt5',
          type: 'mcq',
          prompt: 'Câu 5 (Mẫu câu): Chọn câu hỏi vị trí phòng tắm đúng ngữ pháp:',
          options: [
            { key: 'a', label: "Where's the bathroom?" },
            { key: 'b', label: 'Where are the bathroom?' },
            { key: 'c', label: "What's the bathroom?" },
            { key: 'd', label: "Who's the bathroom?" }
          ],
          answer: 'a',
          explain: 'Một căn phòng (số ít) dùng Where\'s (Where is).'
        },
        {
          id: 'u13_mt6',
          type: 'mcq',
          prompt: 'Câu 6 (Số nhiều): "Where are the lamps?" – Trả lời đúng theo tranh:',
          img: 'assets/unit13/l2_act2_lamps.png',
          options: [
            { key: 'a', label: "They're on the table." },
            { key: 'b', label: "It's on the table." },
            { key: 'c', label: "They're in the bed." },
            { key: 'd', label: "It's in the kitchen." }
          ],
          answer: 'a',
          explain: 'Số nhiều "lamps" trả lời bằng "They\'re on the table."'
        },
        {
          id: 'u13_mt7',
          type: 'mcq',
          prompt: 'Câu 7 (Giới từ): Nhìn phòng ngủ của Mary: "My school bag is ___ the table."',
          img: 'assets/unit13/l3_act5_bedroom.png',
          options: [
            { key: 'a', label: 'on' },
            { key: 'b', label: 'in' },
            { key: 'c', label: 'here' },
            { key: 'd', label: 'there' }
          ],
          answer: 'a',
          explain: 'Cặp sách nằm trên bề mặt bàn → dùng "on".'
        },
        {
          id: 'u13_mt8',
          type: 'mcq',
          prompt: 'Câu 8 (Ngữ âm): Từ nào chứa vần "ou" phát âm giống vần "ow" trong brown?',
          options: [
            { key: 'a', label: 'house' },
            { key: 'b', label: 'room' },
            { key: 'c', label: 'chair' },
            { key: 'd', label: 'kitchen' }
          ],
          answer: 'a',
          explain: 'house (/haʊs/) chứa vần "ou" phát âm /aʊ/ giống "ow" trong brown (/braʊn/).'
        },
        {
          id: 'u13_mt9',
          type: 'mcq',
          prompt: 'Câu 9 (Sắp xếp câu): are / the table / on / The lamps',
          options: [
            { key: 'a', label: 'The lamps are on the table.' },
            { key: 'b', label: 'Are the lamps on the table.' },
            { key: 'c', label: 'The table are on the lamps.' },
            { key: 'd', label: 'On the table the lamps is.' }
          ],
          answer: 'a',
          explain: 'Câu trần thuật: The lamps are on the table.'
        },
        {
          id: 'u13_mt10',
          type: 'mcq',
          prompt: 'Câu 10 (Đọc hiểu): Mary viết "The chairs and the table are in the kitchen. The books are on the table." Vậy quyển sách ở đâu?',
          options: [
            { key: 'a', label: 'on the table' },
            { key: 'b', label: 'on the bed' },
            { key: 'c', label: 'in the bathroom' },
            { key: 'd', label: 'in the living room' }
          ],
          answer: 'a',
          explain: '"The books are on the table."'
        },
        {
          id: 'u13_mt11',
          type: 'mcq',
          prompt: 'Câu 11 (SBT D2): Điền từ đúng: "This is my ___. Come in, please!"',
          options: [
            { key: 'a', label: 'bedroom' },
            { key: 'b', label: 'there' },
            { key: 'c', label: 'on' },
            { key: 'd', label: 'lamps' }
          ],
          answer: 'a',
          explain: '"This is my bedroom. Come in, please!" (Giới thiệu phòng ngủ).'
        },
        {
          id: 'u13_mt12',
          type: 'mcq',
          prompt: 'Câu 12 (SBT E1): Trả lời đúng cho câu hỏi: "Where are the lamps?" (trong phòng tắm)',
          img: 'assets/unit13/sbt_e1_4.png',
          options: [
            { key: 'a', label: 'They are in the bathroom.' },
            { key: 'b', label: 'It is in the bathroom.' },
            { key: 'c', label: 'They are on the bathroom.' },
            { key: 'd', label: 'It are in the bedroom.' }
          ],
          answer: 'a',
          explain: '"Where are the lamps?" → They are in the bathroom.'
        }
      ]
    }
  };
})(window);
