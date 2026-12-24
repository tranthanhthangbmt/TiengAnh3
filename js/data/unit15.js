(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});
  const AUDIO_DIR = 'TIENG ANH 03 - Sach Giao Khoa Audio/Tieng Anh 03 - Global Success - Tap 2/';

  App.UNIT15 = {
    id: 'unit15',
    unitLabel: 'Unit 15: At the dining table',
    vnSubtitle: 'Tại bàn ăn (SGK Tr. 30–35 & SBT Tr. 68–71)',
    vocabulary: {
      food: [
        {
          word: 'rice',
          ipa: '/raɪs/',
          partOfSpeech: 'danh từ',
          meaning: 'cơm, gạo',
          emoji: '🍚',
          img: 'assets/unit15/l1_act4_1a.png',
          example: 'Would you like some rice? – Yes, please.',
          exampleVn: 'Bạn có muốn ăn một ít cơm không? – Có, làm ơn.',
          tip: 'Danh từ không đếm được → luôn dùng "some rice", không thêm "s".'
        },
        {
          word: 'beans',
          ipa: '/biːnz/',
          partOfSpeech: 'danh từ (số nhiều)',
          meaning: 'đậu, đỗ',
          emoji: '🫛',
          img: 'assets/unit15/l1_act2_beans.png',
          example: "I'd like some beans, please.",
          exampleVn: 'Tôi muốn ăn một ít đậu, làm ơn.',
          tip: 'Thường dùng ở dạng số nhiều có "s": beans.'
        },
        {
          word: 'fish',
          ipa: '/fɪʃ/',
          partOfSpeech: 'danh từ',
          meaning: 'cá',
          emoji: '🐟',
          img: 'assets/unit15/l1_act2_fish.png',
          example: 'Would you like some fish? – No, thanks.',
          exampleVn: 'Bạn có muốn ăn cá không? – Không, cảm ơn.',
          tip: 'Chú ý âm cuối "sh" /ʃ/: f-i-s-h. Không thêm "s" khi nói món cá.'
        },
        {
          word: 'meat',
          ipa: '/miːt/',
          partOfSpeech: 'danh từ',
          meaning: 'thịt',
          emoji: '🥩',
          img: 'assets/unit15/l1_act2_meat.png',
          example: 'Would you like some meat? – Yes, please.',
          exampleVn: 'Bạn có muốn ăn thịt không? – Có, làm ơn.',
          tip: 'Chứa âm "ea" /iː/ dài trong Lesson 3 (khác với bread đọc /e/).'
        },
        {
          word: 'bread',
          ipa: '/bred/',
          partOfSpeech: 'danh từ',
          meaning: 'bánh mì',
          emoji: '🍞',
          img: 'assets/unit15/l2_act5_1.png',
          example: "I'd like some bread, please.",
          exampleVn: 'Tôi muốn ăn một ít bánh mì, làm ơn.',
          tip: 'Chứa âm "ea" đọc là /e/ ngắn trong Lesson 3: b-r-e-a-d.'
        },
        {
          word: 'eggs',
          ipa: '/eɡz/',
          partOfSpeech: 'danh từ (số nhiều)',
          meaning: 'trứng',
          emoji: '🥚',
          img: 'assets/unit15/l2_act2_eggs.png',
          example: "I'd like some eggs, please.",
          exampleVn: 'Tôi muốn ăn một ít trứng, làm ơn.',
          tip: 'Số ít: an egg; nhiều quả trứng: eggs (dùng với some eggs).'
        },
        {
          word: 'chicken',
          ipa: '/ˈtʃɪkɪn/',
          partOfSpeech: 'danh từ',
          meaning: 'thịt gà',
          emoji: '🍗',
          img: 'assets/unit15/l2_act2_chicken.png',
          example: "What would you like to eat? – I'd like some chicken, please.",
          exampleVn: 'Bạn muốn ăn gì? – Tôi muốn ăn thịt gà, làm ơn.',
          tip: 'Ghi nhớ cách viết: c-h-i-c-k-e-n (âm đầu ch /tʃ/).'
        }
      ],
      drinks: [
        {
          word: 'juice',
          ipa: '/dʒuːs/',
          partOfSpeech: 'danh từ',
          meaning: 'nước ép trái cây',
          emoji: '🧃',
          img: 'assets/unit15/l1_act2_juice.png',
          example: 'Would you like some juice? – No, thanks.',
          exampleVn: 'Bạn có muốn uống nước ép không? – Không, cảm ơn.',
          tip: 'Chính tả dễ nhầm: j-u-i-c-e (có "ui" ở giữa, đọc /dʒuːs/).'
        },
        {
          word: 'milk',
          ipa: '/mɪlk/',
          partOfSpeech: 'danh từ',
          meaning: 'sữa',
          emoji: '🥛',
          img: 'assets/unit15/l2_act2_milk.png',
          example: "I'd like some milk, please.",
          exampleVn: 'Tôi muốn uống một ít sữa, làm ơn.',
          tip: 'Ngắn gọn, dễ nhớ: m-i-l-k.'
        },
        {
          word: 'water',
          ipa: '/ˈwɔːtə/',
          partOfSpeech: 'danh từ',
          meaning: 'nước lọc',
          emoji: '💧',
          img: 'assets/unit15/l2_act2_water.png',
          example: "What would you like to drink? – I'd like some water, please.",
          exampleVn: 'Bạn muốn uống gì? – Tôi muốn uống nước, làm ơn.',
          tip: 'Âm đầu /w/, đọc nhẹ âm cuối: w-a-t-e-r.'
        },
        {
          word: 'dining table',
          ipa: '/ˈdaɪnɪŋ ˈteɪbl/',
          partOfSpeech: 'cụm danh từ',
          meaning: 'bàn ăn',
          emoji: '🍽️',
          img: 'assets/unit15/l1_act3_dining.png',
          example: 'Nam and his family are at the dining table.',
          exampleVn: 'Nam và gia đình đang ở bên bàn ăn.',
          tip: '"dining" (ăn uống) + "table" (cái bàn) → bàn ăn.'
        }
      ]
    },

    lesson1: {
      title: 'Lesson 1 (SGK Tr. 30–31)',
      subtitle: 'Mời đồ ăn / đồ uống: Would you like some ...? – Yes, please. / No, thanks.',
      act1: {
        audio: AUDIO_DIR + 'Track 42.mp3',
        dialogues: [
          {
            label: 'a',
            img: 'assets/unit15/l1_act1_a.png',
            lines: [
              { speaker: 'Mom', en: 'Would you like some rice?', vn: 'Con có muốn ăn thêm cơm không?' },
              { speaker: 'Nam', en: 'Yes, please.', vn: 'Có ạ, làm ơn cho con.' }
            ]
          },
          {
            label: 'b',
            img: 'assets/unit15/l1_act1_b.png',
            lines: [
              { speaker: 'Dad', en: 'Would you like some juice?', vn: 'Con có muốn uống nước ép không?' },
              { speaker: 'Nam', en: 'No, thanks.', vn: 'Không ạ, con cảm ơn.' }
            ]
          }
        ]
      },
      act2: {
        audio: AUDIO_DIR + 'Track 43.mp3',
        pattern: 'Would you like some ___? – Yes, please. / No, thanks.',
        patternVn: 'Bạn có muốn dùng một ít ... không? – Có, làm ơn. / Không, cảm ơn.',
        cards: [
          { id: 'a', label: 'beans / yes', full: 'Would you like some beans? – Yes, please.', vn: 'Bạn có muốn ăn đậu không? – Có, làm ơn.', img: 'assets/unit15/l1_act2_beans.png' },
          { id: 'b', label: 'fish / no', full: 'Would you like some fish? – No, thanks.', vn: 'Bạn có muốn ăn cá không? – Không, cảm ơn.', img: 'assets/unit15/l1_act2_fish.png' },
          { id: 'c', label: 'meat / yes', full: 'Would you like some meat? – Yes, please.', vn: 'Bạn có muốn ăn thịt không? – Có, làm ơn.', img: 'assets/unit15/l1_act2_meat.png' },
          { id: 'd', label: 'juice / no', full: 'Would you like some juice? – No, thanks.', vn: 'Bạn có muốn uống nước ép không? – Không, cảm ơn.', img: 'assets/unit15/l1_act2_juice.png' }
        ]
      },
      act3: {
        img: 'assets/unit15/l1_act3_dining.png',
        prompts: [
          { en: 'Would you like some rice? – Yes, please.', vn: 'Bạn có muốn ăn cơm không? – Có, làm ơn.' },
          { en: 'Would you like some fish? – Yes, please.', vn: 'Bạn có muốn ăn cá không? – Có, làm ơn.' },
          { en: 'Would you like some beans? – No, thanks.', vn: 'Bạn có muốn ăn đậu không? – Không, cảm ơn.' },
          { en: 'Would you like some juice? – No, thanks.', vn: 'Bạn có muốn uống nước ép không? – Không, cảm ơn.' }
        ]
      },
      act4: {
        audio: AUDIO_DIR + 'Track 44.mp3',
        items: [
          {
            id: 1,
            prompt: 'Câu 1: Nghe và chọn món ăn được nhắc đến',
            transcript: 'Would you like some fish? – Yes, please.',
            imgA: 'assets/unit15/l1_act4_1a.png',
            labelA: 'a. rice (cơm)',
            imgB: 'assets/unit15/l1_act4_1b.png',
            labelB: 'b. fish (cá)',
            answer: 'b'
          },
          {
            id: 2,
            prompt: 'Câu 2: Nghe và chọn món được nhắc đến',
            transcript: 'Would you like some juice? – Yes, please.',
            imgA: 'assets/unit15/l1_act4_2a.png',
            labelA: 'a. meat (thịt)',
            imgB: 'assets/unit15/l1_act4_2b.png',
            labelB: 'b. juice (nước ép)',
            answer: 'b'
          }
        ]
      },
      act5: [
        {
          id: 1,
          img: 'assets/unit15/l1_act5_1.png',
          before: 'Would you like some ',
          after: '?',
          answer: 'rice',
          full: 'Would you like some rice?',
          hint: 'Cơm (4 chữ cái)'
        },
        {
          id: 2,
          img: 'assets/unit15/l1_act5_2.png',
          before: 'Would you like some ',
          after: '?',
          answer: 'beans',
          full: 'Would you like some beans?',
          hint: 'Đậu (số nhiều có s)'
        },
        {
          id: 3,
          img: 'assets/unit15/l1_act5_3.png',
          before: 'A: Would you like some ',
          after: '?  B: Yes, please.',
          answer: 'fish',
          full: 'Would you like some fish? Yes, please.',
          hint: 'Cá (f _ _ _)'
        },
        {
          id: 4,
          img: 'assets/unit15/l1_act5_4.png',
          before: 'A: Would you like some ',
          after: '?  B: No, thanks.',
          answer: 'juice',
          full: 'Would you like some juice? No, thanks.',
          hint: 'Nước ép trái cây (j _ _ _ _)'
        }
      ],
      act6: {
        title: 'Would you like some ...?',
        audio: AUDIO_DIR + 'Track 45.mp3',
        img: 'assets/unit15/l1_act6_sing.png',
        stanzas: [
          [
            'Would you like some rice?',
            'No, thanks.',
            'No, thanks.'
          ],
          [
            'Would you like some juice?',
            'Yes, please.',
            'Yes, please.'
          ]
        ]
      }
    },

    lesson2: {
      title: 'Lesson 2 (SGK Tr. 32–33)',
      subtitle: "Hỏi muốn ăn / uống gì: What would you like to eat / drink? – I'd like some ..., please.",
      act1: {
        audio: AUDIO_DIR + 'Track 46.mp3',
        dialogues: [
          {
            label: 'a',
            img: 'assets/unit15/l2_act1_a.png',
            lines: [
              { speaker: 'Cô phục vụ', en: 'What would you like to eat?', vn: 'Cháu muốn ăn gì?' },
              { speaker: 'Nam', en: "I'd like some bread, please.", vn: 'Cháu muốn ăn bánh mì ạ.' }
            ]
          },
          {
            label: 'b',
            img: 'assets/unit15/l2_act1_b.png',
            lines: [
              { speaker: 'Cô phục vụ', en: 'What would you like to drink?', vn: 'Cháu muốn uống gì?' },
              { speaker: 'Mai', en: "I'd like some milk, please.", vn: 'Cháu muốn uống sữa ạ.' }
            ]
          }
        ]
      },
      act2: {
        audio: AUDIO_DIR + 'Track 47.mp3',
        pattern: "What would you like to eat / drink? – I'd like some ___, please.",
        patternVn: 'Bạn muốn ăn / uống gì? – Mình muốn dùng một ít ..., làm ơn.',
        cards: [
          { id: 'a', label: 'eggs', full: "What would you like to eat? – I'd like some eggs, please.", vn: 'Bạn muốn ăn gì? – Mình muốn ăn trứng.', img: 'assets/unit15/l2_act2_eggs.png' },
          { id: 'b', label: 'chicken', full: "What would you like to eat? – I'd like some chicken, please.", vn: 'Bạn muốn ăn gì? – Mình muốn ăn thịt gà.', img: 'assets/unit15/l2_act2_chicken.png' },
          { id: 'c', label: 'water', full: "What would you like to drink? – I'd like some water, please.", vn: 'Bạn muốn uống gì? – Mình muốn uống nước.', img: 'assets/unit15/l2_act2_water.png' },
          { id: 'd', label: 'milk', full: "What would you like to drink? – I'd like some milk, please.", vn: 'Bạn muốn uống gì? – Mình muốn uống sữa.', img: 'assets/unit15/l2_act2_milk.png' }
        ]
      },
      act3: {
        img: 'assets/unit15/l2_act3_talk.png',
        prompts: [
          { en: "What would you like to eat? – I'd like some bread, please.", vn: 'Bạn muốn ăn gì? – Mình muốn bánh mì.' },
          { en: "What would you like to eat? – I'd like some chicken, please.", vn: 'Bạn muốn ăn gì? – Mình muốn thịt gà.' },
          { en: "What would you like to drink? – I'd like some water, please.", vn: 'Bạn muốn uống gì? – Mình muốn nước lọc.' },
          { en: "What would you like to drink? – I'd like some milk, please.", vn: 'Bạn muốn uống gì? – Mình muốn sữa.' }
        ]
      },
      act4: {
        audio: AUDIO_DIR + 'Track 48.mp3',
        items: [
          { id: 'a', img: 'assets/unit15/l2_act4_a.png', caption: 'a. milk (sữa)', transcript: "3. What would you like to drink? – I'd like some milk, please.", answer: '3' },
          { id: 'b', img: 'assets/unit15/l2_act4_b.png', caption: 'b. water (nước lọc)', transcript: '4. Would you like some water? – Yes, please.', answer: '4' },
          { id: 'c', img: 'assets/unit15/l2_act4_c.png', caption: 'c. beans (đậu)', transcript: "1. What would you like to eat? – I'd like some beans, please.", answer: '1' },
          { id: 'd', img: 'assets/unit15/l2_act4_d.png', caption: 'd. meat (thịt)', transcript: '2. Would you like some meat? – Yes, please.', answer: '2' }
        ]
      },
      act5: [
        {
          id: 1,
          img: 'assets/unit15/l2_act5_1.png',
          before: "I'd like some ",
          after: ', please.',
          answer: 'bread',
          full: "I'd like some bread, please.",
          hint: 'Bánh mì (5 chữ cái)'
        },
        {
          id: 2,
          img: 'assets/unit15/l2_act5_2.png',
          before: "I'd like some ",
          after: ', please.',
          answer: 'chicken',
          full: "I'd like some chicken, please.",
          hint: 'Thịt gà (7 chữ cái)'
        },
        {
          id: 3,
          img: 'assets/unit15/l2_act5_3.png',
          before: "A: What would you like to eat?  B: I'd like some ",
          after: ', please.',
          answer: 'eggs',
          full: "I'd like some eggs, please.",
          hint: 'Trứng (số nhiều có s)'
        },
        {
          id: 4,
          img: 'assets/unit15/l2_act5_4.png',
          before: "A: What would you like to drink?  B: I'd like some ",
          after: ', please.',
          answer: 'juice',
          full: "I'd like some juice, please.",
          hint: 'Nước ép cam (j _ _ _ _)'
        }
      ],
      act6: {
        img: 'assets/unit15/l2_act6_board.png',
        words: [
          { word: 'bread', group: 'food' },
          { word: 'chicken', group: 'food' },
          { word: 'rice', group: 'food' },
          { word: 'fish', group: 'food' },
          { word: 'juice', group: 'drinks' },
          { word: 'milk', group: 'drinks' },
          { word: 'water', group: 'drinks' },
          { word: 'eggs', group: 'food' }
        ]
      }
    },

    lesson3: {
      title: 'Lesson 3 (SGK Tr. 34–35)',
      subtitle: 'Phát âm "ea" (bread / meat), Let\'s chant, Đọc hiểu & Viết về bữa ăn gia đình',
      act1: {
        audio: AUDIO_DIR + 'Track 49.mp3',
        phonics: [
          { letters: 'ea', sound: '/e/', word: 'bread', sentence: "I'd like some bread, please.", vn: 'Tôi muốn ăn một ít bánh mì.' },
          { letters: 'ea', sound: '/iː/', word: 'meat', sentence: 'Would you like some meat?', vn: 'Bạn có muốn ăn thịt không?' }
        ]
      },
      act2: {
        audio: AUDIO_DIR + 'Track 50.mp3',
        items: [
          {
            id: 1,
            prompt: "1. I'd like some ___, please.",
            options: [
              { key: 'a', label: 'a. meat' },
              { key: 'b', label: 'b. bread' },
              { key: 'c', label: 'c. beans' }
            ],
            answer: 'b',
            full: "I'd like some bread, please."
          },
          {
            id: 2,
            prompt: '2. Would you like some ___?',
            options: [
              { key: 'a', label: 'a. bread' },
              { key: 'b', label: 'b. beans' },
              { key: 'c', label: 'c. meat' }
            ],
            answer: 'c',
            full: 'Would you like some meat?'
          }
        ]
      },
      act3: {
        audio: AUDIO_DIR + 'Track 51.mp3',
        img: 'assets/unit15/l3_act3_chant.png',
        stanzas: [
          [
            'Bread, bread, bread.',
            'What would you like to eat?',
            'Some bread, please.',
            'Bread, bread, bread.'
          ],
          [
            'Meat, meat, meat.',
            'Would you like some meat?',
            'Yes, please. Yes, please.',
            'Meat, meat, meat.'
          ]
        ]
      },
      act4: {
        wordBank: ['dining', 'drinks', 'like', 'rice', 'some'],
        lines: [
          { id: 1, before: 'Nam and his family are at the (1) ', after: ' table.', answer: 'dining' },
          { id: 2, before: 'There is a lot of food and (2) ', after: ' on the table.', answer: 'drinks' },
          { id: 3, before: 'His father and mother would (3) ', after: ' some rice, beans and some water.', answer: 'like' },
          { id: 4, before: 'His sister would like (4) ', after: ' bread, meat and some milk.', answer: 'some' },
          { id: 5, before: 'Nam would like some (5) ', after: ', fish and some juice.', answer: 'rice' }
        ]
      },
      act5: {
        img: 'assets/unit15/l3_act5_family.png',
        sample: 'My father and my mother would like some rice and fish. My sister would like bread and milk. I would like chicken and juice.'
      },
      act6: {
        img: 'assets/unit15/l3_act6_survey.png',
        prompt: 'Phỏng vấn bạn bè hoặc người thân: "What would you like to eat / drink?" và ghi lại kết quả.'
      }
    },

    sbt: {
      title: 'Sách Bài Tập Unit 15 (Tr. 68–71)',
      partA: {
        a1: [
          { id: 'a', before: 'br', after: 'd', answer: 'ea', word: 'bread', vn: 'bánh mì' },
          { id: 'b', before: 'm', after: 't', answer: 'ea', word: 'meat', vn: 'thịt' }
        ],
        a2: {
          words: [
            { word: 'beans', group: 'food' },
            { word: 'bread', group: 'food' },
            { word: 'chicken', group: 'food' },
            { word: 'eggs', group: 'food' },
            { word: 'fish', group: 'food' },
            { word: 'meat', group: 'food' },
            { word: 'juice', group: 'drinks' },
            { word: 'milk', group: 'drinks' },
            { word: 'water', group: 'drinks' }
          ]
        },
        a3: [
          { id: 1, img: 'assets/unit15/sbt_a3_1.png', scrambled: 'b r d e a', answer: 'bread' },
          { id: 2, img: 'assets/unit15/sbt_a3_2.png', scrambled: 'c e r i', answer: 'rice' },
          { id: 3, img: 'assets/unit15/sbt_a3_3.png', scrambled: 's i f h', answer: 'fish' },
          { id: 4, img: 'assets/unit15/sbt_a3_4.png', scrambled: 'l i k m', answer: 'milk' },
          { id: 5, img: 'assets/unit15/sbt_a3_5.png', scrambled: 'c i u j e', answer: 'juice' },
          { id: 6, img: 'assets/unit15/sbt_a3_6.png', scrambled: 'e t r w a', answer: 'water' }
        ]
      },
      partB: {
        b1: [
          { id: 1, img: 'assets/unit15/sbt_b1_1.png', lineA: 'A: What ', lineA2: ' you like to eat?', ans1: 'would', lineB: "B: I'd like some ", lineB2: ', please.', ans2: 'chicken' },
          { id: 2, img: 'assets/unit15/sbt_b1_2.png', lineA: 'A: Would you like some ', lineA2: '?', ans1: 'juice', lineB: 'B: No, ', lineB2: '.', ans2: 'thanks' },
          { id: 3, img: 'assets/unit15/sbt_b1_3.png', lineA: 'A: ', lineA2: ' would you like to drink?', ans1: 'What', lineB: "B: I'd like some ", lineB2: ', please.', ans2: 'water' },
          { id: 4, img: 'assets/unit15/sbt_b1_4.png', lineA: 'A: Would you like some ', lineA2: '?', ans1: 'beans', lineB: 'B: ', lineB2: ', please.', ans2: 'Yes' }
        ],
        b2: {
          left: [
            { id: 1, text: '1. Hello. How are you?', answer: 'd' },
            { id: 2, text: '2. What would you like to eat?', answer: 'c' },
            { id: 3, text: '3. What would you like to drink?', answer: 'a' },
            { id: 4, text: '4. Would you like some meat?', answer: 'b' }
          ],
          right: [
            { key: 'a', text: "a. I'd like some milk, please." },
            { key: 'b', text: 'b. No, thanks.' },
            { key: 'c', text: "c. I'd like some bread, please." },
            { key: 'd', text: 'd. Fine, thank you.' }
          ]
        },
        b3: [
          { id: 1, scrambled: 'to eat / would you like / What', answer: 'What would you like to eat?' },
          { id: 2, scrambled: "some beans / I'd like / please", answer: "I'd like some beans, please." },
          { id: 3, scrambled: 'would you like / What / to drink', answer: 'What would you like to drink?' },
          { id: 4, scrambled: "some milk / please / I'd like", answer: "I'd like some milk, please." },
          { id: 5, scrambled: 'some / water / Would you like', answer: 'Would you like some water?' },
          { id: 6, scrambled: 'thanks / No', answer: 'No, thanks.' }
        ]
      },
      partC: [
        {
          id: 'a',
          img: 'assets/unit15/sbt_c_a.png',
          q: 'What would you like to eat?',
          a: "I'd like some meat, please.",
          vn: 'Bạn muốn ăn gì? – Mình muốn ăn thịt.'
        },
        {
          id: 'b',
          img: 'assets/unit15/sbt_c_b.png',
          q: 'What would you like to drink?',
          a: "I'd like some juice, please.",
          vn: 'Bạn muốn uống gì? – Mình muốn uống nước ép.'
        }
      ],
      partD: {
        d1: {
          wordBank: ['eat', 'juice', 'like', 'What', 'Yes'],
          items: [
            { id: 1, line: '1. A: What would you like to (1a) ___ ?  B: I\'d (1b) ___ some fish, please.', ans1: 'eat', ans2: 'like' },
            { id: 2, line: '2. A: (2a) ___ would you like to drink?  B: I\'d like some (2b) ___ , please.', ans1: 'What', ans2: 'juice' },
            { id: 3, line: '3. A: Would you like some beans?  B: (3a) ___ , please.', ans1: 'Yes', ans2: '' }
          ]
        },
        d2: {
          passage: 'Hi. My name is Mai. My family and I are at the dining table. There is a lot of food and drinks on the table. My father and mother like rice, beans and water. My brother likes bread, meat and milk. I like rice, fish and juice.',
          passageVn: 'Chào bạn. Mình tên là Mai. Gia đình mình đang ở bên bàn ăn. Có rất nhiều đồ ăn và đồ uống trên bàn. Bố mẹ mình thích cơm, đậu và nước lọc. Anh trai mình thích bánh mì, thịt và sữa. Mình thích cơm, cá và nước ép.',
          items: [
            { id: 1, before: "1. Mai's family are at ", after: '.', answer: 'the dining table' },
            { id: 2, before: '2. Her father and mother like ', after: '.', answer: 'rice, beans and water' },
            { id: 3, before: '3. Her brother likes ', after: '.', answer: 'bread, meat and milk' },
            { id: 4, before: '4. Mai likes ', after: '.', answer: 'rice, fish and juice' }
          ]
        }
      },
      partE: {
        menuImg: 'assets/unit15/sbt_e3_menu.png',
        e1Sample: [
          { id: 1, imgA: 'assets/unit15/sbt_e1_1a.png', imgB: 'assets/unit15/sbt_e1_1b.png', q: '1. Nam: Would you like some fish / chicken?', sample: 'Yes, please. / No, thanks.' },
          { id: 2, imgA: 'assets/unit15/sbt_e1_2a.png', imgB: 'assets/unit15/sbt_e1_2b.png', q: '2. Mai: What would you like to eat?', sample: "I'd like some meat / beans, please." },
          { id: 3, imgA: 'assets/unit15/sbt_e1_3a.png', imgB: 'assets/unit15/sbt_e1_3b.png', q: '3. Linh: What would you like to drink?', sample: "I'd like some milk / juice, please." }
        ],
        e2Sample: [
          '1. A: Would you like some rice / juice? – B: Yes, please.',
          "2. A: What would you like to drink? – B: I'd like some water, please."
        ]
      }
    },

    practiceGames: {
      listeningQuiz: [
        {
          id: 'u15_lq1',
          prompt: 'Nghe câu mời ăn uống và chọn món đúng:',
          audioText: 'Would you like some rice? Yes, please.',
          options: [
            { key: 'a', label: 'rice (cơm)', img: 'assets/unit15/l1_act4_1a.png' },
            { key: 'b', label: 'fish (cá)', img: 'assets/unit15/l1_act4_1b.png' },
            { key: 'c', label: 'meat (thịt)', img: 'assets/unit15/l1_act2_meat.png' },
            { key: 'd', label: 'juice (nước ép)', img: 'assets/unit15/l1_act2_juice.png' }
          ],
          answer: 'a',
          explain: 'Would you like some rice? = Bạn có muốn ăn cơm không?'
        },
        {
          id: 'u15_lq2',
          prompt: 'Nghe và chọn món đúng (Track 44 câu 1):',
          audioText: 'Would you like some fish? Yes, please.',
          options: [
            { key: 'a', label: 'rice', img: 'assets/unit15/l1_act4_1a.png' },
            { key: 'b', label: 'fish', img: 'assets/unit15/l1_act4_1b.png' },
            { key: 'c', label: 'beans', img: 'assets/unit15/l1_act2_beans.png' },
            { key: 'd', label: 'eggs', img: 'assets/unit15/l2_act2_eggs.png' }
          ],
          answer: 'b',
          explain: 'Track 44 đọc: Would you like some fish?'
        },
        {
          id: 'u15_lq3',
          prompt: 'Nghe và chọn đồ uống đúng (Track 44 câu 2):',
          audioText: 'Would you like some juice? Yes, please.',
          options: [
            { key: 'a', label: 'meat', img: 'assets/unit15/l1_act4_2a.png' },
            { key: 'b', label: 'juice', img: 'assets/unit15/l1_act4_2b.png' },
            { key: 'c', label: 'milk', img: 'assets/unit15/l2_act2_milk.png' },
            { key: 'd', label: 'water', img: 'assets/unit15/l2_act2_water.png' }
          ],
          answer: 'b',
          explain: 'Track 44 đọc: Would you like some juice?'
        },
        {
          id: 'u15_lq4',
          prompt: 'Nghe câu hỏi và trả lời:',
          audioText: "What would you like to eat? I'd like some bread, please.",
          options: [
            { key: 'a', label: 'bread (bánh mì)', img: 'assets/unit15/l2_act5_1.png' },
            { key: 'b', label: 'chicken (thịt gà)', img: 'assets/unit15/l2_act2_chicken.png' },
            { key: 'c', label: 'milk (sữa)', img: 'assets/unit15/l2_act2_milk.png' },
            { key: 'd', label: 'water (nước)', img: 'assets/unit15/l2_act2_water.png' }
          ],
          answer: 'a',
          explain: "I'd like some bread, please = Tôi muốn ăn bánh mì."
        },
        {
          id: 'u15_lq5',
          prompt: 'Nghe và chọn đúng đồ uống:',
          audioText: "What would you like to drink? I'd like some milk, please.",
          options: [
            { key: 'a', label: 'juice', img: 'assets/unit15/l1_act2_juice.png' },
            { key: 'b', label: 'water', img: 'assets/unit15/l2_act2_water.png' },
            { key: 'c', label: 'milk', img: 'assets/unit15/l2_act2_milk.png' },
            { key: 'd', label: 'eggs', img: 'assets/unit15/l2_act2_eggs.png' }
          ],
          answer: 'c',
          explain: 'milk = sữa.'
        },
        {
          id: 'u15_lq6',
          prompt: 'Nghe và chọn món ăn:',
          audioText: "What would you like to eat? I'd like some chicken, please.",
          options: [
            { key: 'a', label: 'eggs', img: 'assets/unit15/l2_act2_eggs.png' },
            { key: 'b', label: 'chicken', img: 'assets/unit15/l2_act2_chicken.png' },
            { key: 'c', label: 'beans', img: 'assets/unit15/l1_act2_beans.png' },
            { key: 'd', label: 'fish', img: 'assets/unit15/l1_act2_fish.png' }
          ],
          answer: 'b',
          explain: 'chicken = thịt gà.'
        },
        {
          id: 'u15_lq7',
          prompt: 'Nghe Lesson 3 Act 2 (Câu 1):',
          audioText: "I'd like some bread, please.",
          options: [
            { key: 'a', label: "I'd like some meat, please." },
            { key: 'b', label: "I'd like some bread, please." },
            { key: 'c', label: "I'd like some beans, please." },
            { key: 'd', label: "I'd like some rice, please." }
          ],
          answer: 'b',
          explain: "Track 50 đọc: I'd like some bread, please."
        },
        {
          id: 'u15_lq8',
          prompt: 'Nghe Lesson 3 Act 2 (Câu 2):',
          audioText: 'Would you like some meat?',
          options: [
            { key: 'a', label: 'Would you like some bread?' },
            { key: 'b', label: 'Would you like some beans?' },
            { key: 'c', label: 'Would you like some meat?' },
            { key: 'd', label: 'Would you like some fish?' }
          ],
          answer: 'c',
          explain: 'Track 50 đọc: Would you like some meat?'
        }
      ],
      matchingPairs: [
        { id: 'rice', en: 'rice', vn: 'cơm', img: 'assets/unit15/l1_act4_1a.png', emoji: '🍚' },
        { id: 'beans', en: 'beans', vn: 'đậu, đỗ', img: 'assets/unit15/l1_act2_beans.png', emoji: '🫛' },
        { id: 'fish', en: 'fish', vn: 'cá', img: 'assets/unit15/l1_act2_fish.png', emoji: '🐟' },
        { id: 'meat', en: 'meat', vn: 'thịt', img: 'assets/unit15/l1_act2_meat.png', emoji: '🥩' },
        { id: 'bread', en: 'bread', vn: 'bánh mì', img: 'assets/unit15/l2_act5_1.png', emoji: '🍞' },
        { id: 'eggs', en: 'eggs', vn: 'trứng', img: 'assets/unit15/l2_act2_eggs.png', emoji: '🥚' },
        { id: 'chicken', en: 'chicken', vn: 'thịt gà', img: 'assets/unit15/l2_act2_chicken.png', emoji: '🍗' },
        { id: 'juice', en: 'juice', vn: 'nước ép', img: 'assets/unit15/l1_act2_juice.png', emoji: '🧃' },
        { id: 'milk', en: 'milk', vn: 'sữa', img: 'assets/unit15/l2_act2_milk.png', emoji: '🥛' },
        { id: 'water', en: 'water', vn: 'nước lọc', img: 'assets/unit15/l2_act2_water.png', emoji: '💧' },
        { id: 'yes_please', en: 'Yes, please.', vn: 'Có, làm ơn.', img: 'assets/unit15/l1_act1_a.png', emoji: '😊' },
        { id: 'no_thanks', en: 'No, thanks.', vn: 'Không, cảm ơn.', img: 'assets/unit15/l1_act1_b.png', emoji: '🙅' }
      ],
      sentenceBuilder: [
        { id: 'u15_sb1', vn: 'Bạn có muốn ăn cơm không?', answer: 'Would you like some rice?', tokens: ['some', 'Would', 'rice?', 'like', 'you'] },
        { id: 'u15_sb2', vn: 'Bạn muốn ăn gì?', answer: 'What would you like to eat?', tokens: ['to eat?', 'would', 'What', 'like', 'you'] },
        { id: 'u15_sb3', vn: 'Bạn muốn uống gì?', answer: 'What would you like to drink?', tokens: ['to drink?', 'you', 'What', 'like', 'would'] },
        { id: 'u15_sb4', vn: 'Tôi muốn ăn đậu, làm ơn.', answer: "I'd like some beans, please.", tokens: ['some beans,', "I'd like", 'please.'] },
        { id: 'u15_sb5', vn: 'Tôi muốn uống sữa, làm ơn.', answer: "I'd like some milk, please.", tokens: ['please.', "I'd", 'some milk,', 'like'] },
        { id: 'u15_sb6', vn: 'Bạn có muốn uống nước không?', answer: 'Would you like some water?', tokens: ['water?', 'Would', 'some', 'you like'] },
        { id: 'u15_sb7', vn: 'Không, cảm ơn.', answer: 'No, thanks.', tokens: ['thanks.', 'No,'] },
        { id: 'u15_sb8', vn: 'Có, làm ơn.', answer: 'Yes, please.', tokens: ['please.', 'Yes,'] }
      ],
      diningChallenge: [
        { question: 'Nhìn ảnh: Đây là món gì?', img: 'assets/unit15/l1_act2_beans.png', options: ['beans', 'rice', 'fish', 'bread'], answer: 'beans', hint: 'Đậu xanh = beans' },
        { question: 'Nhìn ảnh: Đây là món gì?', img: 'assets/unit15/l1_act2_fish.png', options: ['meat', 'chicken', 'fish', 'eggs'], answer: 'fish', hint: 'Con cá = fish' },
        { question: 'Nhìn ảnh: Đây là món gì?', img: 'assets/unit15/l2_act2_chicken.png', options: ['chicken', 'bread', 'meat', 'rice'], answer: 'chicken', hint: 'Gà rán / thịt gà = chicken' },
        { question: 'Nhìn ảnh: Đây là món gì?', img: 'assets/unit15/l2_act2_eggs.png', options: ['beans', 'eggs', 'milk', 'water'], answer: 'eggs', hint: 'Trứng = eggs' },
        { question: 'Nhìn ảnh: Đây là đồ uống gì?', img: 'assets/unit15/l1_act2_juice.png', options: ['water', 'milk', 'juice', 'fish'], answer: 'juice', hint: 'Nước ép = juice' },
        { question: 'Nhìn ảnh: Đây là đồ uống gì?', img: 'assets/unit15/l2_act2_milk.png', options: ['juice', 'water', 'milk', 'bread'], answer: 'milk', hint: 'Sữa = milk' },
        { question: 'Nhìn ảnh: Đây là đồ uống gì?', img: 'assets/unit15/l2_act2_water.png', options: ['water', 'milk', 'juice', 'rice'], answer: 'water', hint: 'Nước lọc = water' },
        { question: 'Nhìn ảnh: Đây là món gì?', img: 'assets/unit15/l2_act5_1.png', options: ['bread', 'meat', 'rice', 'beans'], answer: 'bread', hint: 'Bánh mì = bread' },
        { question: 'Đâu là ĐỒ UỐNG (Drinks)?', img: 'assets/unit15/sbt_e3_menu.png', options: ['juice, milk, water', 'bread, meat, beans', 'rice, fish, eggs', 'chicken, bread, fish'], answer: 'juice, milk, water', hint: 'Drinks gồm juice, milk, water.' },
        { question: 'Để trả lời đồng ý lịch sự khi được mời đồ ăn, ta nói:', img: 'assets/unit15/l1_act1_a.png', options: ['Yes, please.', 'No, please.', 'Yes, thanks.', 'Fine, thank you.'], answer: 'Yes, please.', hint: 'Đồng ý: Yes, please. / Từ chối: No, thanks.' }
      ],
      grammarQuiz: [
        { question: '_____ you like some rice?', options: ['Would', 'What', 'Are', 'Is'], answer: 'Would', explain: 'Mẫu câu mời: Would you like some ...?' },
        { question: 'Would you like some juice? – _____, thanks.', options: ['Yes', 'No', 'Please', 'Fine'], answer: 'No', explain: 'Từ chối lịch sự: No, thanks.' },
        { question: '_____ would you like to eat?', options: ['Would', 'What', 'Where', 'Who'], answer: 'What', explain: 'Hỏi muốn ăn gì: What would you like to eat?' },
        { question: "What would you like to _____? – I'd like some water, please.", options: ['eat', 'drink', 'read', 'sing'], answer: 'drink', explain: 'water là đồ uống → dùng động từ drink.' },
        { question: "What would you like to _____? – I'd like some bread, please.", options: ['drink', 'eat', 'play', 'cook'], answer: 'eat', explain: 'bread là đồ ăn → dùng động từ eat.' },
        { question: "I'd _____ some chicken, please.", options: ['like', 'likes', 'would', 'eat'], answer: 'like', explain: "Cấu trúc: I'd like some ... (I'd = I would)." },
        { question: 'Phát âm "ea": Từ nào đọc /e/ ngắn?', options: ['bread', 'meat', 'beans', 'eat'], answer: 'bread', explain: 'bread đọc /bred/, còn meat/beans/eat đọc /iː/.' },
        { question: 'Chọn câu viết đúng:', options: ['Would you like some beans?', 'What would you like eat?', "I'd like some milks.", 'Yes, thanks.'], answer: 'Would you like some beans?', explain: 'Sau would you like to + V; milk không thêm s; đồng ý là Yes, please.' }
      ],
      sbtMix: [
        { question: 'SBT A1: Điền âm còn thiếu vào từ "bánh mì": br _ _ d', options: ['ea', 'ee', 'oo', 'ou'], answer: 'ea', explain: 'bread (SBT Tr. 68).' },
        { question: 'SBT A2: Nhóm nào toàn là ĐỒ ĂN (Food)?', options: ['beans, bread, chicken', 'juice, milk, water', 'milk, fish, water', 'juice, eggs, water'], answer: 'beans, bread, chicken', explain: 'SBT Tr. 68 chia Food và Drinks.' },
        { question: 'SBT A3: Sắp xếp chữ cái: "s i f h" → ?', options: ['fish', 'rice', 'milk', 'meat'], answer: 'fish', explain: 's-i-f-h xếp lại thành fish.' },
        { question: 'SBT A3: Sắp xếp chữ cái: "c i u j e" → ?', options: ['juice', 'water', 'bread', 'beans'], answer: 'juice', explain: 'c-i-u-j-e xếp lại thành juice.' },
        { question: 'SBT B1: "A: _____ would you like to drink? – B: I\'d like some water, please."', options: ['What', 'Would', 'Where', 'Yes'], answer: 'What', explain: 'What would you like to drink?' },
        { question: 'SBT B2: Nối câu "Hello. How are you?" với đáp án đúng:', options: ['Fine, thank you.', 'No, thanks.', "I'd like some milk, please.", "I'd like some bread, please."], answer: 'Fine, thank you.', explain: 'SBT Tr. 69 B2 câu 1 -> d.' },
        { question: 'SBT B3: Sắp xếp câu: "to eat / would you like / What"', options: ['What would you like to eat?', 'Would you like what to eat?', 'What to eat would you like?', 'You would like what to eat?'], answer: 'What would you like to eat?', explain: 'SBT Tr. 69.' },
        { question: 'SBT D1: "A: Would you like some beans? – B: _____, please."', options: ['Yes', 'No', 'What', 'eat'], answer: 'Yes', explain: 'Có "please" nên chọn Yes.' },
        { question: 'SBT D2: "My family and I are at the dining table." – Cả nhà Mai đang ở đâu?', options: ['the dining table', 'the living room', 'the bedroom', 'the school'], answer: 'the dining table', explain: 'SBT Tr. 70.' },
        { question: 'SBT D2: "I like rice, fish and juice." – Mai thích những gì?', options: ['rice, fish and juice', 'bread, meat and milk', 'rice, beans and water', 'chicken and eggs'], answer: 'rice, fish and juice', explain: 'Câu cuối đoạn văn D2: I like rice, fish and juice.' }
      ],
      wordScramble: [
        { id: 'u15_ws1', word: 'bread', scrambled: ['b', 'r', 'd', 'e', 'a'], vn: 'bánh mì', img: 'assets/unit15/l2_act5_1.png' },
        { id: 'u15_ws2', word: 'rice', scrambled: ['c', 'e', 'r', 'i'], vn: 'cơm', img: 'assets/unit15/l1_act4_1a.png' },
        { id: 'u15_ws3', word: 'fish', scrambled: ['s', 'i', 'f', 'h'], vn: 'cá', img: 'assets/unit15/l1_act2_fish.png' },
        { id: 'u15_ws4', word: 'milk', scrambled: ['l', 'i', 'k', 'm'], vn: 'sữa', img: 'assets/unit15/l2_act2_milk.png' },
        { id: 'u15_ws5', word: 'juice', scrambled: ['c', 'i', 'u', 'j', 'e'], vn: 'nước ép', img: 'assets/unit15/l1_act2_juice.png' },
        { id: 'u15_ws6', word: 'water', scrambled: ['e', 't', 'r', 'w', 'a'], vn: 'nước lọc', img: 'assets/unit15/l2_act2_water.png' },
        { id: 'u15_ws7', word: 'meat', scrambled: ['t', 'a', 'e', 'm'], vn: 'thịt', img: 'assets/unit15/l1_act2_meat.png' },
        { id: 'u15_ws8', word: 'beans', scrambled: ['s', 'n', 'b', 'a', 'e'], vn: 'đậu, đỗ', img: 'assets/unit15/l1_act2_beans.png' }
      ],
      miniTest: [
        { id: 'u15_t1', type: 'listen', prompt: 'Nghe và chọn câu đúng:', audioText: 'Would you like some rice?', options: [{ key: 'a', label: 'Would you like some rice?' }, { key: 'b', label: 'Would you like some fish?' }, { key: 'c', label: 'Would you like some juice?' }], answer: 'a', explain: 'Audio đọc: Would you like some rice?' },
        { id: 'u15_t2', type: 'listen', prompt: 'Nghe và chọn câu đúng:', audioText: "I'd like some milk, please.", options: [{ key: 'a', label: "I'd like some water, please." }, { key: 'b', label: "I'd like some milk, please." }, { key: 'c', label: "I'd like some bread, please." }], answer: 'b', explain: "Audio đọc: I'd like some milk, please." },
        { id: 'u15_t3', type: 'mc', prompt: '_____ you like some beans? – Yes, please.', options: [{ key: 'a', label: 'What' }, { key: 'b', label: 'Would' }, { key: 'c', label: 'Are' }], answer: 'b', explain: 'Would you like some ...?' },
        { id: 'u15_t4', type: 'mc', prompt: 'Would you like some meat? – _____, thanks.', options: [{ key: 'a', label: 'Yes' }, { key: 'b', label: 'No' }, { key: 'c', label: 'Please' }], answer: 'b', explain: 'No, thanks.' },
        { id: 'u15_t5', type: 'mc', prompt: '_____ would you like to eat?', options: [{ key: 'a', label: 'What' }, { key: 'b', label: 'Would' }, { key: 'c', label: 'Who' }], answer: 'a', explain: 'What would you like to eat?' },
        { id: 'u15_t6', type: 'mc', prompt: "What would you like to _____? – I'd like some water.", options: [{ key: 'a', label: 'eat' }, { key: 'b', label: 'drink' }, { key: 'c', label: 'read' }], answer: 'b', explain: 'water là đồ uống → drink.' },
        { id: 'u15_t7', type: 'mc', prompt: 'Đồ uống nào dưới đây viết đúng chính tả?', options: [{ key: 'a', label: 'juise' }, { key: 'b', label: 'jucie' }, { key: 'c', label: 'juice' }], answer: 'c', explain: 'juice = j-u-i-c-e.' },
        { id: 'u15_t8', type: 'mc', prompt: 'Từ nào thuộc nhóm Đồ ăn (Food)?', options: [{ key: 'a', label: 'chicken' }, { key: 'b', label: 'milk' }, { key: 'c', label: 'water' }], answer: 'a', explain: 'chicken là đồ ăn; milk & water là đồ uống.' },
        { id: 'u15_t9', type: 'mc', prompt: 'Từ nào thuộc nhóm Đồ uống (Drinks)?', options: [{ key: 'a', label: 'eggs' }, { key: 'b', label: 'water' }, { key: 'c', label: 'beans' }], answer: 'b', explain: 'water là đồ uống.' },
        { id: 'u15_t10', type: 'mc', prompt: 'Điền âm "ea": b r _ _ d', options: [{ key: 'a', label: 'ee' }, { key: 'b', label: 'oo' }, { key: 'c', label: 'ea' }], answer: 'c', explain: 'bread có cặp chữ ea.' },
        { id: 'u15_t11', type: 'mc', prompt: "I'd _____ some eggs, please.", options: [{ key: 'a', label: 'like' }, { key: 'b', label: 'likes' }, { key: 'c', label: 'would' }], answer: 'a', explain: "I'd like some ..." },
        { id: 'u15_t12', type: 'mc', prompt: 'Nam and his family are at the _____ table.', options: [{ key: 'a', label: 'dinner' }, { key: 'b', label: 'dining' }, { key: 'c', label: 'eating' }], answer: 'b', explain: 'dining table = bàn ăn.' }
      ]
    }
  };
})(window);
