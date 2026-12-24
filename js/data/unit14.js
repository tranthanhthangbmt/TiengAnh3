(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});
  const AUDIO_DIR = 'TIENG ANH 03 - Sach Giao Khoa Audio/Tieng Anh 03 - Global Success - Tap 2/';

  App.UNIT14 = {
    id: 'unit14',
    unitLabel: 'Unit 14: My bedroom',
    vnSubtitle: 'Phòng ngủ của tôi (SGK Tr. 24–29 & SBT Tr. 64–67)',
    vocabulary: {
      things: [
        {
          word: 'bedroom',
          ipa: '/ˈbedruːm/',
          partOfSpeech: 'danh từ',
          meaning: 'phòng ngủ',
          emoji: '🛏️',
          img: 'assets/unit14/l1_act3_bedroom.png',
          example: 'This is my bedroom. It is big.',
          exampleVn: 'Đây là phòng ngủ của mình. Nó rất to.',
          tip: 'Mẹo nhớ: "bed" (giường) + "room" (phòng) → phòng ngủ.'
        },
        {
          word: 'bed',
          ipa: '/bed/',
          partOfSpeech: 'danh từ',
          meaning: 'cái giường',
          emoji: '🛌',
          img: 'assets/unit14/l1_act2_bed.png',
          example: "There's a bed in the room.",
          exampleVn: 'Có một cái giường ở trong phòng.',
          tip: 'Số ít: a bed; số nhiều: two beds. Âm /e/ ngắn, gọn.'
        },
        {
          word: 'desk',
          ipa: '/desk/',
          partOfSpeech: 'danh từ',
          meaning: 'cái bàn học / bàn làm việc',
          emoji: '🪑',
          img: 'assets/unit14/l1_act2_desk.png',
          example: "There's a desk in my bedroom.",
          exampleVn: 'Có một cái bàn học trong phòng ngủ của mình.',
          tip: 'Khác với "table" (bàn ăn/bàn chung), "desk" thường là bàn học có ngăn kéo.'
        },
        {
          word: 'door',
          ipa: '/dɔː/',
          partOfSpeech: 'danh từ',
          meaning: 'cửa ra vào',
          emoji: '🚪',
          img: 'assets/unit14/l1_act2_doors.png',
          example: 'The door is big.',
          exampleVn: 'Cái cửa ra vào thì to.',
          tip: 'Chứa âm "oo" dài /ɔː/ trong Lesson 3. Số nhiều: two doors.'
        },
        {
          word: 'window',
          ipa: '/ˈwɪndəʊ/',
          partOfSpeech: 'danh từ',
          meaning: 'cửa sổ',
          emoji: '🪟',
          img: 'assets/unit14/l1_act2_windows.png',
          example: 'The windows are small.',
          exampleVn: 'Những cái cửa sổ thì nhỏ.',
          tip: 'Chú ý viết đủ hai chữ "w": w-i-n-d-o-w. Số nhiều: windows.'
        },
        {
          word: 'chair',
          ipa: '/tʃeə/',
          partOfSpeech: 'danh từ',
          meaning: 'cái ghế',
          emoji: '💺',
          img: 'assets/unit14/l2_act2_chairs_new.png',
          example: 'There are two chairs in the room.',
          exampleVn: 'Có hai cái ghế ở trong phòng.',
          tip: 'Nhớ âm đầu "ch" /tʃ/. Khi có 2 cái trở lên phải thêm "s": two chairs.'
        },
        {
          word: 'lamp',
          ipa: '/læmp/',
          partOfSpeech: 'danh từ',
          meaning: 'cái đèn (đèn bàn/đèn ngủ)',
          emoji: '💡',
          img: 'assets/unit14/l2_act5_2.png',
          example: "There are two lamps in the room. They're old.",
          exampleVn: 'Có hai cái đèn trong phòng. Chúng cũ rồi.',
          tip: 'Đọc rõ âm cuối /mp/: l-a-m-p.'
        },
        {
          word: 'room',
          ipa: '/ruːm/',
          partOfSpeech: 'danh từ',
          meaning: 'căn phòng',
          emoji: '🏠',
          img: 'assets/unit14/l3_act5_bedroom.png',
          example: "There's a bed in the room.",
          exampleVn: 'Có một cái giường ở trong phòng.',
          tip: 'Chứa âm "oo" /uː/ trong Lesson 3. Đứng cuối các từ: bedroom, living room, bathroom.'
        }
      ],
      adjectives: [
        {
          word: 'big',
          ipa: '/bɪɡ/',
          partOfSpeech: 'tính từ',
          meaning: 'to, lớn',
          emoji: '🐘',
          img: 'assets/unit14/l2_act2_door_big.png',
          example: 'The door is big.',
          exampleVn: 'Cái cửa ra vào thì to.',
          tip: 'Trái nghĩa với "small" (nhỏ). Dùng sau is/are: It is big. / They are big.'
        },
        {
          word: 'small',
          ipa: '/smɔːl/',
          partOfSpeech: 'tính từ',
          meaning: 'nhỏ, bé',
          emoji: '🐭',
          img: 'assets/unit14/l2_act2_door_small.png',
          example: 'The windows are small.',
          exampleVn: 'Những cái cửa sổ thì nhỏ.',
          tip: 'Trái nghĩa với "big" (to). Có hai chữ "l" ở cuối: s-m-a-l-l.'
        },
        {
          word: 'new',
          ipa: '/njuː/',
          partOfSpeech: 'tính từ',
          meaning: 'mới',
          emoji: '✨',
          img: 'assets/unit14/l2_act2_chairs_new.png',
          example: 'The chairs are new.',
          exampleVn: 'Những cái ghế thì mới.',
          tip: 'Trái nghĩa với "old" (cũ). Dùng chung cho cả số ít và số nhiều (không thêm s).'
        },
        {
          word: 'old',
          ipa: '/əʊld/',
          partOfSpeech: 'tính từ',
          meaning: 'cũ',
          emoji: '🕰️',
          img: 'assets/unit14/l2_act2_chairs_old.png',
          example: "The desk is old. They're old.",
          exampleVn: 'Cái bàn học thì cũ. Chúng cũ rồi.',
          tip: 'Trái nghĩa với "new" (mới). Khi nói nhiều đồ vật cũ: They are old.'
        }
      ]
    },

    lesson1: {
      title: 'Lesson 1 (SGK Tr. 24–25)',
      subtitle: "Giới thiệu đồ vật trong phòng: There's a ... / There are ... in the room.",
      act1: {
        audio: AUDIO_DIR + 'Track 32.mp3',
        dialogues: [
          {
            label: 'a',
            img: 'assets/unit14/l1_act1_a.png',
            lines: [
              { speaker: 'Mai', en: 'This is my bedroom.', vn: 'Đây là phòng ngủ của mình.' },
              { speaker: 'Mai', en: "There's a desk in the room.", vn: 'Có một cái bàn học ở trong phòng.' }
            ]
          },
          {
            label: 'b',
            img: 'assets/unit14/l1_act1_b.png',
            lines: [
              { speaker: 'Mai', en: 'There are two chairs in the room.', vn: 'Có hai cái ghế ở trong phòng.' }
            ]
          }
        ]
      },
      act2: {
        audio: AUDIO_DIR + 'Track 33.mp3',
        pattern: "There's ___ in the room. / There are ___ in the room.",
        patternVn: 'Có một ... / Có nhiều ... ở trong phòng.',
        cards: [
          { id: 'a', label: 'a desk', full: "There's a desk in the room.", vn: 'Có một cái bàn học ở trong phòng.', img: 'assets/unit14/l1_act2_desk.png' },
          { id: 'b', label: 'a bed', full: "There's a bed in the room.", vn: 'Có một cái giường ở trong phòng.', img: 'assets/unit14/l1_act2_bed.png' },
          { id: 'c', label: 'two doors', full: 'There are two doors in the room.', vn: 'Có hai cái cửa ra vào ở trong phòng.', img: 'assets/unit14/l1_act2_doors.png' },
          { id: 'd', label: 'two windows', full: 'There are two windows in the room.', vn: 'Có hai cái cửa sổ ở trong phòng.', img: 'assets/unit14/l1_act2_windows.png' }
        ]
      },
      act3: {
        img: 'assets/unit14/l1_act3_bedroom.png',
        prompts: [
          { en: "There's a bed in the room.", vn: 'Có một cái giường trong phòng.' },
          { en: "There's a desk in the room.", vn: 'Có một cái bàn học trong phòng.' },
          { en: "There's a lamp on the desk.", vn: 'Có một cái đèn trên bàn học.' },
          { en: 'There are two doors in the room.', vn: 'Có hai cái cửa ra vào trong phòng.' },
          { en: 'There are two windows in the room.', vn: 'Có hai cái cửa sổ trong phòng.' },
          { en: 'There are two chairs in the room.', vn: 'Có hai cái ghế trong phòng.' }
        ]
      },
      act4: {
        audio: AUDIO_DIR + 'Track 34.mp3',
        items: [
          {
            id: 1,
            prompt: 'Câu 1: Nghe và chọn bức tranh đúng',
            transcript: "This is my bedroom. There's a bed in the room.",
            imgA: 'assets/unit14/l1_act4_1a.png',
            labelA: 'a. a bed (một cái giường)',
            imgB: 'assets/unit14/l1_act4_1b.png',
            labelB: 'b. a desk (một cái bàn học)',
            answer: 'a'
          },
          {
            id: 2,
            prompt: 'Câu 2: Nghe và chọn bức tranh đúng',
            transcript: 'This is my bedroom. There are two windows in the room.',
            imgA: 'assets/unit14/l1_act4_2a.png',
            labelA: 'a. two doors (hai cửa ra vào)',
            imgB: 'assets/unit14/l1_act4_2b.png',
            labelB: 'b. two windows (hai cửa sổ)',
            answer: 'b'
          }
        ]
      },
      act5: [
        {
          id: 1,
          img: 'assets/unit14/l1_act5_1.png',
          before: "There's a ",
          after: ' in the bedroom.',
          answer: 'bed',
          full: "There's a bed in the bedroom.",
          hint: 'Cái giường (3 chữ cái)'
        },
        {
          id: 2,
          img: 'assets/unit14/l1_act5_2.png',
          before: "There's ",
          after: ' in the living room.',
          answer: 'a desk',
          full: "There's a desk in the living room.",
          hint: 'Một cái bàn học (a d _ _ _)'
        },
        {
          id: 3,
          img: 'assets/unit14/l1_act5_3.png',
          before: 'There are two ',
          after: ' in the bathroom.',
          answer: 'lamps',
          full: 'There are two lamps in the bathroom.',
          hint: 'Những cái đèn (số nhiều có s)'
        },
        {
          id: 4,
          img: 'assets/unit14/l1_act5_4.png',
          before: 'There are ',
          after: ' in the kitchen.',
          answer: 'two windows',
          full: 'There are two windows in the kitchen.',
          hint: 'Hai cái cửa sổ (two w _ _ _ _ _ _)'
        }
      ],
      act6: {
        img: 'assets/unit14/l1_act6_memory.png',
        pairs: [
          { id: 'bed', label: 'bed', img: 'assets/unit14/l1_act2_bed.png' },
          { id: 'desk', label: 'desk', img: 'assets/unit14/l1_act2_desk.png' },
          { id: 'door', label: 'door', img: 'assets/unit14/l1_act2_doors.png' },
          { id: 'window', label: 'window', img: 'assets/unit14/l1_act2_windows.png' },
          { id: 'chair', label: 'chair', img: 'assets/unit14/l2_act2_chairs_new.png' },
          { id: 'lamp', label: 'lamp', img: 'assets/unit14/l2_act5_2.png' }
        ]
      }
    },

    lesson2: {
      title: 'Lesson 2 (SGK Tr. 26–27)',
      subtitle: 'Miêu tả kích thước & tình trạng: The ... is big/small. / The ... are new/old.',
      act1: {
        audio: AUDIO_DIR + 'Track 35.mp3',
        dialogues: [
          {
            label: 'a',
            img: 'assets/unit14/l2_act1_a.png',
            lines: [
              { speaker: 'Mai', en: 'This is my bedroom. The door is big.', vn: 'Đây là phòng ngủ của mình. Cái cửa ra vào thì to.' }
            ]
          },
          {
            label: 'b',
            img: 'assets/unit14/l2_act1_b.png',
            lines: [
              { speaker: 'Mai', en: 'And look! The windows are small.', vn: 'Và nhìn kìa! Những cái cửa sổ thì nhỏ.' }
            ]
          }
        ]
      },
      act2: {
        audio: AUDIO_DIR + 'Track 36.mp3',
        pattern: 'The ___ is ___. / The ___ are ___.',
        patternVn: 'Cái ... thì ... / Những cái ... thì ...',
        cards: [
          { id: 'a', label: 'door / big', full: 'The door is big.', vn: 'Cái cửa ra vào thì to.', img: 'assets/unit14/l2_act2_door_big.png' },
          { id: 'b', label: 'door / small', full: 'The door is small.', vn: 'Cái cửa ra vào thì nhỏ.', img: 'assets/unit14/l2_act2_door_small.png' },
          { id: 'c', label: 'chairs / new', full: 'The chairs are new.', vn: 'Những cái ghế thì mới.', img: 'assets/unit14/l2_act2_chairs_new.png' },
          { id: 'd', label: 'chairs / old', full: 'The chairs are old.', vn: 'Những cái ghế thì cũ.', img: 'assets/unit14/l2_act2_chairs_old.png' }
        ]
      },
      act3: {
        img: 'assets/unit14/l2_act3_talk.png',
        prompts: [
          { en: 'The door is big.', vn: 'Cái cửa ra vào thì to.' },
          { en: 'The bed is big.', vn: 'Cái giường thì to.' },
          { en: 'The windows are small.', vn: 'Những cái cửa sổ thì nhỏ.' },
          { en: 'The chairs are new.', vn: 'Những cái ghế thì mới.' }
        ]
      },
      act4: {
        audio: AUDIO_DIR + 'Track 37.mp3',
        items: [
          {
            id: 'a',
            img: 'assets/unit14/l2_act4_a.png',
            caption: 'a. Giường màu vàng to (big bed)',
            transcript: "2. There's a bed in my bedroom. It's big.",
            answer: '2'
          },
          {
            id: 'b',
            img: 'assets/unit14/l2_act4_b.png',
            caption: 'b. Giường màu xanh nhỏ (small bed)',
            transcript: "1. There's a bed in my bedroom. It's small.",
            answer: '1'
          },
          {
            id: 'c',
            img: 'assets/unit14/l2_act4_c.png',
            caption: 'c. Hai ghế to (big chairs)',
            transcript: "3. There are two chairs in my bedroom. They're big.",
            answer: '3'
          },
          {
            id: 'd',
            img: 'assets/unit14/l2_act4_d.png',
            caption: 'd. Hai ghế nhỏ (small chairs)',
            transcript: "4. There are two chairs in my bedroom. They're small.",
            answer: '4'
          }
        ]
      },
      act5: [
        {
          id: 1,
          img: 'assets/unit14/l2_act5_1.png',
          before: "There's a ",
          after: " in the bedroom. It's new.",
          answer: 'bed',
          full: "There's a bed in the bedroom. It's new.",
          hint: 'Cái giường mới'
        },
        {
          id: 2,
          img: 'assets/unit14/l2_act5_2.png',
          before: 'There are ',
          after: " in the room. They're old.",
          answer: 'two lamps',
          full: "There are two lamps in the room. They're old.",
          hint: 'Hai cái đèn (two l _ _ _ _)'
        },
        {
          id: 3,
          img: 'assets/unit14/l2_act5_3.png',
          before: "There's a door in the room. It's ",
          after: '.',
          answer: 'big',
          full: "There's a door in the room. It's big.",
          hint: 'To / lớn (big hay small?)'
        },
        {
          id: 4,
          img: 'assets/unit14/l2_act5_4.png',
          before: "There are two windows in the room. They're ",
          after: '.',
          answer: 'big',
          full: "There are two windows in the room. They're big.",
          hint: 'Cửa sổ rất rộng/to (big)'
        }
      ],
      act6: {
        title: 'My bedroom',
        audio: AUDIO_DIR + 'Track 38.mp3',
        img: 'assets/unit14/l2_act6_sing.png',
        stanzas: [
          [
            "There's a bed in my bedroom.",
            "It's new. It's new.",
            'The bed is new.'
          ],
          [
            'There are two windows in my bedroom.',
            "They're small. They're small.",
            'The windows are small.'
          ]
        ]
      }
    },

    lesson3: {
      title: 'Lesson 3 (SGK Tr. 28–29)',
      subtitle: 'Phát âm âm "oo" (room / door), Let\'s chant, Đọc hiểu & Viết về phòng ngủ',
      act1: {
        audio: AUDIO_DIR + 'Track 39.mp3',
        phonics: [
          { letters: 'oo', sound: '/uː/', word: 'room', sentence: "There's a bed in the room.", vn: 'Có một cái giường trong phòng.' },
          { letters: 'oo', sound: '/ɔː/', word: 'door', sentence: 'The doors are big.', vn: 'Những cái cửa ra vào thì to.' }
        ]
      },
      act2: {
        audio: AUDIO_DIR + 'Track 40.mp3',
        items: [
          {
            id: 1,
            prompt: '1. The ___ is there.',
            options: [
              { key: 'a', label: 'a. room' },
              { key: 'b', label: 'b. door' },
              { key: 'c', label: 'c. school' }
            ],
            answer: 'b',
            full: 'The door is there.'
          },
          {
            id: 2,
            prompt: '2. The ___ is big.',
            options: [
              { key: 'a', label: 'a. door' },
              { key: 'b', label: 'b. school' },
              { key: 'c', label: 'c. room' }
            ],
            answer: 'c',
            full: 'The room is big.'
          }
        ]
      },
      act3: {
        audio: AUDIO_DIR + 'Track 41.mp3',
        stanzas: [
          {
            img: 'assets/unit14/l3_act3_chant_1.png',
            lines: [
              'A door in the bedroom.',
              "There's a door in the bedroom.",
              'The door is big.',
              'The bedroom is big, too.'
            ]
          },
          {
            img: 'assets/unit14/l3_act3_chant_2.png',
            lines: [
              'Doors in the living room.',
              'There are two doors in the living room.',
              'The doors are small.',
              'The living room is small, too.'
            ]
          }
        ]
      },
      act4: {
        passage: 'This is my bedroom. It is big. There is a bed. There is a desk. There are two chairs. There are two windows. The bed is big. The desk is old. The chairs are new. The windows are small.',
        passageVn: 'Đây là phòng ngủ của mình. Nó to. Có một cái giường. Có một cái bàn học. Có hai cái ghế. Có hai cái cửa sổ. Cái giường thì to. Cái bàn học thì cũ. Những cái ghế thì mới. Những cái cửa sổ thì nhỏ.',
        blanks: [
          { id: 1, before: 'There is a bed and there is a ', after: '.', answer: 'desk' },
          { id: 2, before: 'There are two ', after: ' and two windows.', answer: 'chairs' },
          { id: 3, before: 'The bed is ', after: '.', answer: 'big' },
          { id: 4, before: 'The windows are ', after: '.', answer: 'small' }
        ]
      },
      act5: {
        img: 'assets/unit14/l3_act5_bedroom.png',
        sample: 'This is my bedroom. It is big. There is a bed. It is new. There are two chairs. They are small.'
      },
      act6: {
        img: 'assets/unit14/l3_act6_project.png',
        prompt: 'Vẽ hoặc kể tên 4 đồ vật trong phòng ngủ của em bằng tiếng Anh (Ví dụ: This is my bedroom. There is a bed. It is big. There are two windows. They are small.).'
      }
    },

    sbt: {
      title: 'Sách Bài Tập Unit 14 (Tr. 64–67)',
      partA: {
        a1: [
          { id: 'a', before: 'd', after: 'r', answer: 'oo', word: 'door', vn: 'cửa ra vào' },
          { id: 'b', before: 'r', after: 'm', answer: 'oo', word: 'room', vn: 'căn phòng' }
        ],
        a2: {
          rows: 7,
          cols: 7,
          prefilled: [
            { r: 3, c: 0, ch: 'b' },
            { r: 3, c: 1, ch: 'e' },
            { r: 3, c: 2, ch: 'd' },
            { r: 3, c: 3, ch: 'r' },
            { r: 3, c: 4, ch: 'o' },
            { r: 3, c: 5, ch: 'o' },
            { r: 3, c: 6, ch: 'm' }
          ],
          clues: [
            {
              num: 1, dir: 'Ngang →', img: 'assets/unit14/sbt_a2_window.png', answer: 'window',
              cells: [
                { r: 0, c: 0 },
                { r: 0, c: 1, fixed: 'i' },
                { r: 0, c: 2 },
                { r: 0, c: 3, fixed: 'd' },
                { r: 0, c: 4 },
                { r: 0, c: 5 }
              ]
            },
            {
              num: 2, dir: 'Dọc ↓', img: 'assets/unit14/sbt_a2_bed.png', answer: 'bed',
              cells: [
                { r: 3, c: 0, fixed: 'b' },
                { r: 4, c: 0 },
                { r: 5, c: 0 }
              ]
            },
            {
              num: 3, dir: 'Dọc ↓', img: 'assets/unit14/sbt_a2_desk.png', answer: 'desk',
              cells: [
                { r: 3, c: 2, fixed: 'd' },
                { r: 4, c: 2 },
                { r: 5, c: 2 },
                { r: 6, c: 2 }
              ]
            },
            {
              num: 4, dir: 'Dọc ↓', img: 'assets/unit14/sbt_a2_door.png', answer: 'door',
              cells: [
                { r: 0, c: 3, fixed: 'd' },
                { r: 1, c: 3 },
                { r: 2, c: 3 },
                { r: 3, c: 3, fixed: 'r' }
              ]
            },
            {
              num: 5, dir: 'Dọc ↓', img: 'assets/unit14/sbt_a2_lamp.png', answer: 'lamp',
              cells: [
                { r: 1, c: 6, fixed: 'l' },
                { r: 2, c: 6 },
                { r: 3, c: 6, fixed: 'm' },
                { r: 4, c: 6 }
              ]
            }
          ]
        },
        a3: {
          img: 'assets/unit14/sbt_a3_room.png',
          items: [
            { id: 1, before: 'The door is s', after: '.', answer: 'mall', fullWord: 'small' },
            { id: 2, before: 'The window is b', after: '.', answer: 'ig', fullWord: 'big' },
            { id: 3, before: 'The b', after: ' are new.', answer: 'eds', fullWord: 'beds' },
            { id: 4, before: 'The c', after: ' are old.', answer: 'hairs', fullWord: 'chairs' },
            { id: 5, before: 'The d', after: ' is new.', answer: 'esk', fullWord: 'desk' }
          ]
        }
      },
      partB: {
        b1: {
          left: [
            { id: 1, text: "1. There's a", answer: 'c' },
            { id: 2, text: '2. There are two chairs', answer: 'd' },
            { id: 3, text: '3. The desk', answer: 'b' },
            { id: 4, text: '4. The chairs are', answer: 'a' }
          ],
          right: [
            { key: 'a', text: 'a. small.' },
            { key: 'b', text: 'b. is big.' },
            { key: 'c', text: 'c. bed in the room.' },
            { key: 'd', text: 'd. in the room.' }
          ]
        },
        b2: {
          sentences: [
            { id: 1, text: '1. The door is big.', answer: 'c' },
            { id: 2, text: '2. The window is small.', answer: 'd' },
            { id: 3, text: "3. There's a desk in the room.", answer: 'b' },
            { id: 4, text: '4. There are two chairs in the room.', answer: 'a' }
          ],
          pictures: [
            { key: 'a', label: 'Tranh a (2 cái ghế)', img: 'assets/unit14/sbt_b2_a.png' },
            { key: 'b', label: 'Tranh b (cái bàn học)', img: 'assets/unit14/sbt_b2_b.png' },
            { key: 'c', label: 'Tranh c (cửa ra vào to)', img: 'assets/unit14/sbt_b2_c.png' },
            { key: 'd', label: 'Tranh d (cửa sổ nhỏ)', img: 'assets/unit14/sbt_b2_d.png' }
          ]
        },
        b3: [
          { id: 1, scrambled: 'new / The bed / is', answer: 'The bed is new.' },
          { id: 2, scrambled: 'There is / in the room / a table', answer: 'There is a table in the room.' },
          { id: 3, scrambled: 'The chair / old / is', answer: 'The chair is old.' },
          { id: 4, scrambled: 'in the living room / two windows / There are', answer: 'There are two windows in the living room.' }
        ]
      },
      partC: [
        {
          id: 'a',
          img: 'assets/unit14/sbt_c_a.png',
          prompts: [
            { en: "There's a bed in the room.", vn: 'Có một cái giường ở trong phòng.' },
            { en: "There's a door in the room.", vn: 'Có một cái cửa ra vào trong phòng.' },
            { en: 'There are two chairs in the room.', vn: 'Có hai cái ghế ở trong phòng.' }
          ]
        },
        {
          id: 'b',
          img: 'assets/unit14/sbt_c_b.png',
          prompts: [
            { en: 'The door is big.', vn: 'Cái cửa ra vào thì to.' },
            { en: 'The bed is big.', vn: 'Cái giường thì to.' },
            { en: 'The windows are small.', vn: 'Những cái cửa sổ thì nhỏ.' }
          ]
        }
      ],
      partD: {
        d1: {
          wordBank: ['bedroom', 'big', 'chairs', "There's", "They're"],
          lines: [
            { speaker: 'Minh', before: 'Is this your (1) ', after: '?', answer: 'bedroom' },
            { speaker: 'Linh', before: 'Yes, it is.', after: '', answer: null },
            { speaker: 'Minh', before: "Oh, it's (2) ", after: '.', answer: 'big' },
            { speaker: 'Linh', before: 'Yes. (3) ', after: " a bed and there's a desk.", answer: "There's" },
            { speaker: 'Minh', before: 'And there are two (4) ', after: '.', answer: 'chairs' },
            { speaker: 'Linh', before: 'Yes. (5) ', after: ' small.', answer: "They're" }
          ]
        },
        d2: {
          passage: 'This is my bedroom. It is big. There is a bed in the room. It is old. There is a desk and there are two chairs. The desk is new. The chairs are old. The door is big. The windows are small.',
          passageVn: 'Đây là phòng ngủ của mình. Nó to. Có một cái giường trong phòng. Nó cũ rồi. Có một cái bàn học và hai cái ghế. Cái bàn học thì mới. Những cái ghế thì cũ. Cái cửa ra vào thì to. Những cái cửa sổ thì nhỏ.',
          items: [
            { id: 1, statement: '1. The bedroom is small.', answer: false },
            { id: 2, statement: '2. The bed is old.', answer: true },
            { id: 3, statement: '3. There is one chair in the room.', answer: false },
            { id: 4, statement: '4. There are two desks in the room.', answer: false },
            { id: 5, statement: '5. The door is big and the windows are small.', answer: true }
          ]
        }
      },
      partE: {
        e1: [
          { id: 1, img: 'assets/unit14/sbt_e1_1.png', before: '1. This is my ', after: '. It is small.', answer: 'bedroom' },
          { id: 2, img: 'assets/unit14/sbt_e1_2.png', before: '2. There is a ', after: ' in the bedroom. It is old.', answer: 'bed' },
          { id: 3, img: 'assets/unit14/sbt_e1_3.png', before: '3. There is a door in the bedroom. It is ', after: '.', answer: 'big' },
          { id: 4, img: 'assets/unit14/sbt_e1_4.png', before: '4. There are two ', after: ' in the bedroom. They are small.', answer: 'windows' }
        ],
        e2Sample: 'Hi. My name is Nam. This is my bedroom. It is big. There is a bed in the room. It is new. There are two windows. They are small.'
      }
    },

    practiceGames: {
      listeningQuiz: [
        {
          id: 'u14_lq1',
          prompt: 'Nghe câu mô tả phòng ngủ và chọn đáp án đúng:',
          audioText: "This is my bedroom. There's a desk in the room.",
          options: [
            { key: 'a', label: 'a desk (bàn học)', img: 'assets/unit14/l1_act2_desk.png' },
            { key: 'b', label: 'a bed (cái giường)', img: 'assets/unit14/l1_act2_bed.png' },
            { key: 'c', label: 'two doors (hai cửa ra vào)', img: 'assets/unit14/l1_act2_doors.png' },
            { key: 'd', label: 'two windows (hai cửa sổ)', img: 'assets/unit14/l1_act2_windows.png' }
          ],
          answer: 'a',
          explain: "Câu đọc là: There's a desk in the room (Có một cái bàn học trong phòng)."
        },
        {
          id: 'u14_lq2',
          prompt: 'Nghe và chọn hình đúng:',
          audioText: "This is my bedroom. There's a bed in the room.",
          options: [
            { key: 'a', label: 'a desk', img: 'assets/unit14/l1_act2_desk.png' },
            { key: 'b', label: 'a bed', img: 'assets/unit14/l1_act2_bed.png' },
            { key: 'c', label: 'two lamps', img: 'assets/unit14/l2_act5_2.png' },
            { key: 'd', label: 'two chairs', img: 'assets/unit14/l2_act2_chairs_new.png' }
          ],
          answer: 'b',
          explain: "Câu đọc là: There's a bed in the room."
        },
        {
          id: 'u14_lq3',
          prompt: 'Nghe và chọn hình đúng:',
          audioText: 'There are two windows in the room.',
          options: [
            { key: 'a', label: 'two doors', img: 'assets/unit14/l1_act2_doors.png' },
            { key: 'b', label: 'two windows', img: 'assets/unit14/l1_act2_windows.png' },
            { key: 'c', label: 'a bed', img: 'assets/unit14/l1_act2_bed.png' },
            { key: 'd', label: 'a desk', img: 'assets/unit14/l1_act2_desk.png' }
          ],
          answer: 'b',
          explain: 'Two windows = hai cái cửa sổ.'
        },
        {
          id: 'u14_lq4',
          prompt: 'Nghe câu miêu tả cửa ra vào:',
          audioText: 'The door is big.',
          options: [
            { key: 'a', label: 'The door is big.', img: 'assets/unit14/l2_act2_door_big.png' },
            { key: 'b', label: 'The door is small.', img: 'assets/unit14/l2_act2_door_small.png' },
            { key: 'c', label: 'The chairs are new.', img: 'assets/unit14/l2_act2_chairs_new.png' },
            { key: 'd', label: 'The chairs are old.', img: 'assets/unit14/l2_act2_chairs_old.png' }
          ],
          answer: 'a',
          explain: 'The door is big = Cái cửa ra vào thì to.'
        },
        {
          id: 'u14_lq5',
          prompt: 'Nghe câu miêu tả những chiếc ghế:',
          audioText: 'The chairs are old.',
          options: [
            { key: 'a', label: 'The chairs are new.', img: 'assets/unit14/l2_act2_chairs_new.png' },
            { key: 'b', label: 'The chairs are old.', img: 'assets/unit14/l2_act2_chairs_old.png' },
            { key: 'c', label: 'The door is big.', img: 'assets/unit14/l2_act2_door_big.png' },
            { key: 'd', label: 'The door is small.', img: 'assets/unit14/l2_act2_door_small.png' }
          ],
          answer: 'b',
          explain: 'Old = cũ; new = mới.'
        },
        {
          id: 'u14_lq6',
          prompt: 'Nghe và chọn câu đúng:',
          audioText: "There are two lamps in the room. They're old.",
          options: [
            { key: 'a', label: 'two lamps – old', img: 'assets/unit14/l2_act5_2.png' },
            { key: 'b', label: 'a bed – new', img: 'assets/unit14/l2_act5_1.png' },
            { key: 'c', label: 'a door – big', img: 'assets/unit14/l2_act5_3.png' },
            { key: 'd', label: 'two windows – big', img: 'assets/unit14/l2_act5_4.png' }
          ],
          answer: 'a',
          explain: "Two lamps in the room. They're old."
        },
        {
          id: 'u14_lq7',
          prompt: 'Nghe bài Lesson 3 Act 2 (Câu 1):',
          audioText: 'The door is there.',
          options: [
            { key: 'a', label: 'The room is there.' },
            { key: 'b', label: 'The door is there.' },
            { key: 'c', label: 'The school is there.' },
            { key: 'd', label: 'The desk is there.' }
          ],
          answer: 'b',
          explain: 'Audio Track 40 đọc: "The door is there."'
        },
        {
          id: 'u14_lq8',
          prompt: 'Nghe bài Lesson 3 Act 2 (Câu 2):',
          audioText: 'The room is big.',
          options: [
            { key: 'a', label: 'The door is big.' },
            { key: 'b', label: 'The school is big.' },
            { key: 'c', label: 'The room is big.' },
            { key: 'd', label: 'The bed is big.' }
          ],
          answer: 'c',
          explain: 'Audio Track 40 đọc: "The room is big."'
        }
      ],
      matchingPairs: [
        { id: 'bedroom', en: 'bedroom', vn: 'phòng ngủ', img: 'assets/unit14/l1_act3_bedroom.png', emoji: '🛏️' },
        { id: 'bed', en: 'bed', vn: 'cái giường', img: 'assets/unit14/l1_act2_bed.png', emoji: '🛌' },
        { id: 'desk', en: 'desk', vn: 'cái bàn học', img: 'assets/unit14/l1_act2_desk.png', emoji: '🪑' },
        { id: 'door', en: 'door', vn: 'cửa ra vào', img: 'assets/unit14/l1_act2_doors.png', emoji: '🚪' },
        { id: 'window', en: 'window', vn: 'cửa sổ', img: 'assets/unit14/l1_act2_windows.png', emoji: '🪟' },
        { id: 'chair', en: 'chair', vn: 'cái ghế', img: 'assets/unit14/l2_act2_chairs_new.png', emoji: '💺' },
        { id: 'lamp', en: 'lamp', vn: 'cái đèn', img: 'assets/unit14/l2_act5_2.png', emoji: '💡' },
        { id: 'room', en: 'room', vn: 'căn phòng', img: 'assets/unit14/l3_act5_bedroom.png', emoji: '🏠' },
        { id: 'big', en: 'big', vn: 'to, lớn', img: 'assets/unit14/l2_act2_door_big.png', emoji: '🐘' },
        { id: 'small', en: 'small', vn: 'nhỏ, bé', img: 'assets/unit14/l2_act2_door_small.png', emoji: '🐭' },
        { id: 'new', en: 'new', vn: 'mới', img: 'assets/unit14/l2_act2_chairs_new.png', emoji: '✨' },
        { id: 'old', en: 'old', vn: 'cũ', img: 'assets/unit14/l2_act2_chairs_old.png', emoji: '🕰️' }
      ],
      sentenceBuilder: [
        { id: 'u14_sb1', vn: 'Có một cái giường ở trong phòng.', answer: "There's a bed in the room.", tokens: ['a', 'bed', "There's", 'in', 'the', 'room.'] },
        { id: 'u14_sb2', vn: 'Có hai cái ghế ở trong phòng.', answer: 'There are two chairs in the room.', tokens: ['two', 'There', 'chairs', 'are', 'in', 'the', 'room.'] },
        { id: 'u14_sb3', vn: 'Cái cửa ra vào thì to.', answer: 'The door is big.', tokens: ['big.', 'door', 'is', 'The'] },
        { id: 'u14_sb4', vn: 'Những cái cửa sổ thì nhỏ.', answer: 'The windows are small.', tokens: ['are', 'The', 'small.', 'windows'] },
        { id: 'u14_sb5', vn: 'Cái giường thì mới.', answer: 'The bed is new.', tokens: ['new.', 'is', 'bed', 'The'] },
        { id: 'u14_sb6', vn: 'Những cái ghế thì cũ.', answer: 'The chairs are old.', tokens: ['chairs', 'old.', 'The', 'are'] },
        { id: 'u14_sb7', vn: 'Đây là phòng ngủ của mình.', answer: 'This is my bedroom.', tokens: ['my', 'This', 'bedroom.', 'is'] },
        { id: 'u14_sb8', vn: 'Có hai cái cửa sổ trong phòng khách.', answer: 'There are two windows in the living room.', tokens: ['two', 'windows', 'There', 'are', 'in the living room.'] }
      ],
      bedroomChallenge: [
        { question: 'Nhìn ảnh: Đây là đồ vật gì trong phòng ngủ?', img: 'assets/unit14/l1_act2_bed.png', options: ['a bed', 'a desk', 'a door', 'a lamp'], answer: 'a bed', hint: 'Cái giường = bed' },
        { question: 'Nhìn ảnh: Đây là đồ vật gì?', img: 'assets/unit14/l1_act2_desk.png', options: ['a chair', 'a desk', 'a window', 'a bed'], answer: 'a desk', hint: 'Bàn học có ngăn kéo = desk' },
        { question: 'Nhìn ảnh: Cửa ra vào này thế nào?', img: 'assets/unit14/l2_act2_door_big.png', options: ['The door is big.', 'The door is small.', 'The door are big.', 'The doors is small.'], answer: 'The door is big.', hint: '1 cái cửa to → The door is big.' },
        { question: 'Nhìn ảnh: Cửa ra vào này thế nào?', img: 'assets/unit14/l2_act2_door_small.png', options: ['The door is big.', 'The door is small.', 'The windows are big.', 'They are new.'], answer: 'The door is small.', hint: 'Nhỏ = small' },
        { question: 'Nhìn ảnh: Hai chiếc ghế này thế nào?', img: 'assets/unit14/l2_act2_chairs_new.png', options: ['The chairs is new.', 'The chairs are new.', 'The chairs are old.', 'It is new.'], answer: 'The chairs are new.', hint: 'Số nhiều dùng are' },
        { question: 'Nhìn ảnh: Hai chiếc ghế gỗ này thế nào?', img: 'assets/unit14/l2_act2_chairs_old.png', options: ['The chairs are new.', 'The chairs are old.', 'The chair is new.', 'It is old.'], answer: 'The chairs are old.', hint: 'Cũ = old' },
        { question: 'Nhìn ảnh: Có hai đồ vật gì?', img: 'assets/unit14/l1_act2_windows.png', options: ['two doors', 'two beds', 'two windows', 'two desks'], answer: 'two windows', hint: 'Cửa sổ = window' },
        { question: 'Nhìn ảnh: Có hai đồ vật gì?', img: 'assets/unit14/l1_act2_doors.png', options: ['two windows', 'two doors', 'two lamps', 'two chairs'], answer: 'two doors', hint: 'Cửa ra vào = door' },
        { question: 'Nhìn ảnh: Hai cái đèn trong phòng như thế nào?', img: 'assets/unit14/l2_act5_2.png', options: ["They're old.", "It's new.", "They're small.", 'The door is big.'], answer: "They're old.", hint: 'SBT/SGK: There are two lamps in the room. They\'re old.' },
        { question: 'Nhìn ảnh: Phòng ngủ này có những gì?', img: 'assets/unit14/l1_act3_bedroom.png', options: ['a bed, a desk, two chairs', 'only a bathtub', 'only a kitchen', 'no windows'], answer: 'a bed, a desk, two chairs', hint: 'Quan sát tranh Let\'s talk Lesson 1' }
      ],
      grammarQuiz: [
        { question: '_____ a bed in the bedroom.', options: ["There's", 'There are', "They're", 'It'], answer: "There's", explain: 'Số ít (a bed) dùng There is / There\'s.' },
        { question: '_____ two windows in the room.', options: ["There's", 'There are', 'There is', 'It is'], answer: 'There are', explain: 'Số nhiều (two windows) dùng There are.' },
        { question: 'The door _____ big.', options: ['is', 'are', 'am', 'two'], answer: 'is', explain: 'The door là danh từ số ít nên dùng is.' },
        { question: 'The windows _____ small.', options: ['is', 'am', 'are', 'a'], answer: 'are', explain: 'The windows là danh từ số nhiều nên dùng are.' },
        { question: "There's a desk in the room. _____ new.", options: ["It's", "They're", 'There are', 'Are'], answer: "It's", explain: 'Thay thế cho 1 cái bàn (a desk) dùng It\'s.' },
        { question: "There are two lamps in the room. _____ old.", options: ["It's", "They're", 'There is', 'Is'], answer: "They're", explain: 'Thay thế cho 2 cái đèn (two lamps) dùng They\'re.' },
        { question: 'Từ nào chứa âm "oo" giống "room"?', options: ['door', 'window', 'desk', 'chair'], answer: 'door', explain: 'Lesson 3 học cặp chữ "oo" trong room và door.' },
        { question: 'Câu nào viết đúng ngữ pháp?', options: ['The chairs are new.', 'The chairs is new.', 'There are a bed.', 'There is two lamps.'], answer: 'The chairs are new.', explain: 'Số nhiều "The chairs" đi với "are".' }
      ],
      sbtMix: [
        { question: 'SBT A1: Điền chữ còn thiếu vào từ "cửa ra vào": d _ _ r', options: ['oo', 'ou', 'ow', 'ee'], answer: 'oo', explain: 'door (SBT Tr. 64).' },
        { question: 'SBT A1: Điền chữ còn thiếu vào từ "căn phòng": r _ _ m', options: ['ea', 'oo', 'oa', 'au'], answer: 'oo', explain: 'room (SBT Tr. 64).' },
        { question: 'SBT A3: "The door is s_____." (Cái cửa thì nhỏ)', options: ['small', 'big', 'new', 'old'], answer: 'small', explain: 's + mall = small (SBT Tr. 64).' },
        { question: 'SBT B1: Nối vế câu: "There are two chairs _____"', options: ['in the room.', 'bed in the room.', 'is big.', 'small.'], answer: 'in the room.', explain: 'There are two chairs in the room.' },
        { question: 'SBT B1: Nối vế câu: "The desk _____"', options: ['is big.', 'small.', 'in the room.', 'bed in the room.'], answer: 'is big.', explain: 'The desk (số ít) + is big.' },
        { question: 'SBT B3: Sắp xếp đúng: "new / The bed / is"', options: ['The bed is new.', 'Is the bed new.', 'New is the bed.', 'The new is bed.'], answer: 'The bed is new.', explain: 'Chủ ngữ The bed + is + new.' },
        { question: 'SBT D1: "Is this your _____?" – "Yes, it is."', options: ['bedroom', 'chairs', 'big', "They're"], answer: 'bedroom', explain: 'Is this your bedroom? (SBT Tr. 66).' },
        { question: 'SBT D2: Đọc đoạn văn "The bedroom is big. The bed is old." → "The bedroom is small" là:', options: ['False', 'True'], answer: 'False', explain: 'Đoạn văn nói bedroom is big → False.' },
        { question: 'SBT D2: "There is a desk and there are two chairs." → "There is one chair" là:', options: ['False', 'True'], answer: 'False', explain: 'Có hai cái ghế (two chairs) → False.' },
        { question: 'SBT E1: "There are two _____ in the bedroom. They are small."', options: ['windows', 'bedroom', 'big', 'bed'], answer: 'windows', explain: 'Sau two dùng danh từ số nhiều windows.' }
      ],
      wordScramble: [
        { id: 'u14_ws1', word: 'bedroom', scrambled: ['b', 'o', 'o', 'm', 'e', 'd', 'r'], vn: 'phòng ngủ', img: 'assets/unit14/l1_act3_bedroom.png' },
        { id: 'u14_ws2', word: 'bed', scrambled: ['d', 'b', 'e'], vn: 'cái giường', img: 'assets/unit14/l1_act2_bed.png' },
        { id: 'u14_ws3', word: 'desk', scrambled: ['k', 's', 'e', 'd'], vn: 'bàn học', img: 'assets/unit14/l1_act2_desk.png' },
        { id: 'u14_ws4', word: 'door', scrambled: ['r', 'o', 'd', 'o'], vn: 'cửa ra vào', img: 'assets/unit14/l1_act2_doors.png' },
        { id: 'u14_ws5', word: 'window', scrambled: ['w', 'd', 'i', 'o', 'n', 'w'], vn: 'cửa sổ', img: 'assets/unit14/l1_act2_windows.png' },
        { id: 'u14_ws6', word: 'chair', scrambled: ['r', 'a', 'c', 'i', 'h'], vn: 'cái ghế', img: 'assets/unit14/l2_act2_chairs_new.png' },
        { id: 'u14_ws7', word: 'lamp', scrambled: ['p', 'm', 'a', 'l'], vn: 'cái đèn', img: 'assets/unit14/l2_act5_2.png' },
        { id: 'u14_ws8', word: 'small', scrambled: ['l', 's', 'a', 'l', 'm'], vn: 'nhỏ, bé', img: 'assets/unit14/l2_act2_door_small.png' }
      ],
      miniTest: [
        { id: 'u14_t1', type: 'listen', prompt: 'Nghe và chọn câu đúng:', audioText: "There's a desk in the room.", options: [{ key: 'a', label: "There's a desk in the room." }, { key: 'b', label: "There's a bed in the room." }, { key: 'c', label: 'There are two desks in the room.' }], answer: 'a', explain: "Audio đọc: There's a desk in the room." },
        { id: 'u14_t2', type: 'listen', prompt: 'Nghe và chọn mô tả đúng:', audioText: 'The windows are small.', options: [{ key: 'a', label: 'The windows are big.' }, { key: 'b', label: 'The windows are small.' }, { key: 'c', label: 'The doors are small.' }], answer: 'b', explain: 'Audio đọc: The windows are small.' },
        { id: 'u14_t3', type: 'mc', prompt: 'Điền vào chỗ trống: _____ a bed in the room.', options: [{ key: 'a', label: "There's" }, { key: 'b', label: 'There are' }, { key: 'c', label: "They're" }], answer: 'a', explain: 'Số ít (a bed) dùng There\'s.' },
        { id: 'u14_t4', type: 'mc', prompt: 'Điền vào chỗ trống: _____ two chairs in the room.', options: [{ key: 'a', label: "There's" }, { key: 'b', label: 'There are' }, { key: 'c', label: "It's" }], answer: 'b', explain: 'Số nhiều (two chairs) dùng There are.' },
        { id: 'u14_t5', type: 'mc', prompt: 'Chọn câu đúng: The door _____ big.', options: [{ key: 'a', label: 'are' }, { key: 'b', label: 'am' }, { key: 'c', label: 'is' }], answer: 'c', explain: 'The door (số ít) + is.' },
        { id: 'u14_t6', type: 'mc', prompt: 'Chọn câu đúng: The chairs _____ new.', options: [{ key: 'a', label: 'is' }, { key: 'b', label: 'are' }, { key: 'c', label: 'a' }], answer: 'b', explain: 'The chairs (số nhiều) + are.' },
        { id: 'u14_t7', type: 'mc', prompt: 'Từ nào trái nghĩa với "big"?', options: [{ key: 'a', label: 'small' }, { key: 'b', label: 'new' }, { key: 'c', label: 'old' }], answer: 'a', explain: 'big (to) ↔ small (nhỏ).' },
        { id: 'u14_t8', type: 'mc', prompt: 'Từ nào trái nghĩa với "new"?', options: [{ key: 'a', label: 'small' }, { key: 'b', label: 'big' }, { key: 'c', label: 'old' }], answer: 'c', explain: 'new (mới) ↔ old (cũ).' },
        { id: 'u14_t9', type: 'mc', prompt: 'Chọn chữ còn thiếu: w _ n d o w', options: [{ key: 'a', label: 'e' }, { key: 'b', label: 'i' }, { key: 'c', label: 'a' }], answer: 'b', explain: 'window = w-i-n-d-o-w.' },
        { id: 'u14_t10', type: 'mc', prompt: 'Phát âm "oo": Từ nào viết đúng?', options: [{ key: 'a', label: 'dor' }, { key: 'b', label: 'dour' }, { key: 'c', label: 'door' }], answer: 'c', explain: 'door có hai chữ o.' },
        { id: 'u14_t11', type: 'mc', prompt: "There's a bed in the room. _____ new.", options: [{ key: 'a', label: "It's" }, { key: 'b', label: "They're" }, { key: 'c', label: 'There are' }], answer: 'a', explain: 'Số ít thay bằng It\'s.' },
        { id: 'u14_t12', type: 'mc', prompt: 'There are two lamps in the room. _____ old.', options: [{ key: 'a', label: "It's" }, { key: 'b', label: "They're" }, { key: 'c', label: 'Is' }], answer: 'b', explain: 'Số nhiều thay bằng They\'re.' }
      ]
    }
  };
})(window);
