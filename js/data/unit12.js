(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});
  const AUDIO_DIR = 'TIENG ANH 03 - Sach Giao Khoa Audio/Tieng Anh 03 - Global Success - Tap 2/';

  App.UNIT12 = {
    id: 'unit12',
    unitLabel: 'Unit 12: Jobs',
    vnSubtitle: 'Nghề nghiệp (SGK Tr. 12–17 & SBT Tr. 56–59)',
    vocabulary: {
      jobs: [
        {
          word: 'doctor',
          ipa: '/ˈdɒktə/',
          partOfSpeech: 'danh từ',
          meaning: 'bác sĩ',
          emoji: '👩‍⚕️',
          img: 'assets/unit12/l1_act2_doctor.png',
          example: "What's her job? – She's a doctor.",
          exampleVn: 'Nghề của bà/cô ấy là gì? – Bà/cô ấy là bác sĩ.',
          tip: 'Mẹo nhớ: Từ này kết thúc bằng đuôi "-or" (doc-tor), đừng viết nhầm thành "-er" nhé!'
        },
        {
          word: 'driver',
          ipa: '/ˈdraɪvə/',
          partOfSpeech: 'danh từ',
          meaning: 'tài xế / người lái xe',
          emoji: '🚕',
          img: 'assets/unit12/l1_act2_driver.png',
          example: "What's his job? – He's a driver.",
          exampleVn: 'Nghề của chú ấy là gì? – Chú ấy là tài xế.',
          tip: 'Mẹo nhớ: "drive" (lái xe) + "r" = driver (người lái xe).'
        },
        {
          word: 'teacher',
          ipa: '/ˈtiːtʃə/',
          partOfSpeech: 'danh từ',
          meaning: 'giáo viên',
          emoji: '👩‍🏫',
          img: 'assets/unit12/l1_act2_teacher.png',
          example: 'My mother is a teacher.',
          exampleVn: 'Mẹ của mình là giáo viên.',
          tip: 'Mẹo nhớ: "teach" (dạy học) + "-er" = teacher (người dạy học / giáo viên).'
        },
        {
          word: 'worker',
          ipa: '/ˈwɜːkə/',
          partOfSpeech: 'danh từ',
          meaning: 'công nhân',
          emoji: '👷',
          img: 'assets/unit12/l1_act2_worker.png',
          example: 'Is she a worker? – Yes, she is.',
          exampleVn: 'Cô ấy có phải là công nhân không? – Đúng rồi.',
          tip: 'Mẹo nhớ: "work" (làm việc) + "-er" = worker (công nhân).'
        },
        {
          word: 'cook',
          ipa: '/kʊk/',
          partOfSpeech: 'danh từ',
          meaning: 'đầu bếp',
          emoji: '👨‍🍳',
          img: 'assets/unit12/l2_act2_cook.png',
          example: 'Is he a cook? – Yes, he is.',
          exampleVn: 'Chú ấy là đầu bếp phải không? – Đúng vậy.',
          tip: 'Đặc biệt chú ý: Đầu bếp là "cook", KHÔNG thêm "-er" (vì "cooker" nghĩa là cái nồi cơm điện đó!).'
        },
        {
          word: 'farmer',
          ipa: '/ˈfɑːmə/',
          partOfSpeech: 'danh từ',
          meaning: 'người nông dân',
          emoji: '👩‍🌾',
          img: 'assets/unit12/l2_act2_farmer.png',
          example: "My father is a farmer.",
          exampleVn: 'Bố của mình là nông dân.',
          tip: 'Mẹo nhớ: "farm" (nông trại) + "-er" = farmer (nông dân).'
        },
        {
          word: 'singer',
          ipa: '/ˈsɪŋə/',
          partOfSpeech: 'danh từ',
          meaning: 'ca sĩ',
          emoji: '🎤',
          img: 'assets/unit12/l2_act2_singer.png',
          example: "Is she a cook? – No, she isn't. She's a singer.",
          exampleVn: 'Cô ấy là đầu bếp à? – Không, cô ấy là ca sĩ.',
          tip: 'Mẹo nhớ: "sing" (hát) + "-er" = singer (ca sĩ).'
        },
        {
          word: 'nurse',
          ipa: '/nɜːs/',
          partOfSpeech: 'danh từ',
          meaning: 'y tá',
          emoji: '🩺',
          img: 'assets/unit12/l2_act2_nurse.png',
          example: "Is he a doctor? – No, he isn't. He's a nurse.",
          exampleVn: 'Chú ấy là bác sĩ à? – Không phải, chú ấy là y tá.',
          tip: 'Cẩn thận chính tả: Viết là n-u-r-s-e (có âm "ur" và chữ "e" ở cuối).'
        }
      ],
      extras: [
        {
          word: 'job',
          ipa: '/dʒɒb/',
          partOfSpeech: 'danh từ',
          meaning: 'công việc, nghề nghiệp',
          emoji: '💼',
          img: 'assets/unit12/l3_act6_project.png',
          example: "What's her job? – She's a doctor.",
          exampleVn: 'Nghề nghiệp của cô ấy là gì? – Cô ấy là bác sĩ.',
          tip: 'Từ khóa hỏi nghề nghiệp: "What\'s his / her job?" (Số nhiều là jobs).'
        },
        {
          word: 'pupil',
          ipa: '/ˈpjuːpl/',
          partOfSpeech: 'danh từ',
          meaning: 'học sinh',
          emoji: '🎒',
          img: 'assets/unit12/l3_act4_minh.png',
          example: 'My sister is a pupil. I am a pupil, too.',
          exampleVn: 'Em gái mình là học sinh. Mình cũng là học sinh.',
          tip: 'Đọc là /ˈpjuːpl/ ("piu-pồ"), trong SGK dùng với nghĩa học sinh tiểu học.'
        },
        {
          word: 'mother',
          ipa: '/ˈmʌðə/',
          partOfSpeech: 'danh từ',
          meaning: 'mẹ (luyện âm -er)',
          emoji: '👩',
          img: 'assets/unit12/l1_act1_a.png',
          example: 'My mother is a teacher.',
          exampleVn: 'Mẹ của mình là giáo viên.',
          tip: 'Trong Lesson 3 Unit 12, từ "mother" giúp luyện phát âm vần cuối "-er" (/ə/).'
        },
        {
          word: 'father',
          ipa: '/ˈfɑːðə/',
          partOfSpeech: 'danh từ',
          meaning: 'bố (luyện âm -er)',
          emoji: '👨',
          img: 'assets/unit12/l1_act1_b.png',
          example: 'My father is a doctor.',
          exampleVn: 'Bố của mình là bác sĩ.',
          tip: 'Trong Lesson 3 Unit 12, "father" dùng kèm câu "That\'s my father. My father is a farmer."'
        }
      ]
    },

    lessons: [
      {
        id: 'lesson1',
        title: 'Lesson 1',
        vnTitle: "Hỏi nghề nghiệp của bố/mẹ (What's his / her job?)",
        pages: 'SGK Tr. 12–13',
        grammarTip: {
          title: 'Ghi nhớ nhanh Lesson 1',
          points: [
            "<strong>What's his job?</strong> (Nghề nghiệp của ông/anh ấy là gì?) → Dùng cho <strong>nam giới</strong> (father, brother).",
            "<strong>What's her job?</strong> (Nghề nghiệp của bà/chị ấy là gì?) → Dùng cho <strong>nữ giới</strong> (mother, sister).",
            "Trả lời: <strong>He's a + [nghề].</strong> (Nam) hoặc <strong>She's a + [nghề].</strong> (Nữ). Ví dụ: <em>She's a doctor. / He's a teacher.</em>"
          ]
        },
        activities: {
          act1: {
            title: '1. Look, listen and repeat',
            vnTitle: 'Nhìn, nghe và nhắc lại (Audio chuẩn Track 12)',
            audioSrc: AUDIO_DIR + 'Track 12.mp3',
            trackLabel: 'Track 12 – SGK Tập 2',
            scenes: [
              {
                label: 'a',
                img: 'assets/unit12/l1_act1_a.png',
                caption: 'Ben giới thiệu ảnh mẹ trong cuốn album với Minh',
                lines: [
                  { speaker: 'Ben', voiceVariant: 'B', en: 'This is my mother.', vn: 'Đây là mẹ của mình.' },
                  { speaker: 'Minh', voiceVariant: 'B', en: "What's her job?", vn: 'Nghề nghiệp của mẹ bạn là gì?' },
                  { speaker: 'Ben', voiceVariant: 'A', en: "She's a doctor.", vn: 'Mẹ mình là bác sĩ.' }
                ]
              },
              {
                label: 'b',
                img: 'assets/unit12/l1_act1_b.png',
                caption: 'Lucy giới thiệu ảnh bố trong cuốn album với Minh',
                lines: [
                  { speaker: 'Lucy', voiceVariant: 'A', en: 'This is my father.', vn: 'Đây là bố của mình.' },
                  { speaker: 'Minh', voiceVariant: 'B', en: "What's his job?", vn: 'Nghề nghiệp của bố bạn là gì?' },
                  { speaker: 'Lucy', voiceVariant: 'A', en: "He's a teacher.", vn: 'Bố mình là giáo viên.' }
                ]
              }
            ]
          },
          act2: {
            title: '2. Listen, point and say',
            vnTitle: 'Nghe, chỉ và nói (Audio chuẩn Track 13)',
            audioSrc: AUDIO_DIR + 'Track 13.mp3',
            trackLabel: 'Track 13 – SGK Tập 2',
            patternQ: "What's his / her job?",
            patternA: "He's / She's ___.",
            cards: [
              { label: 'a', word: 'a doctor', ipa: '/ˈdɒktə/', vn: 'bác sĩ', img: 'assets/unit12/l1_act2_doctor.png', q: "What's her job?", a: "She's a doctor." },
              { label: 'b', word: 'a driver', ipa: '/ˈdraɪvə/', vn: 'tài xế', img: 'assets/unit12/l1_act2_driver.png', q: "What's his job?", a: "He's a driver." },
              { label: 'c', word: 'a teacher', ipa: '/ˈtiːtʃə/', vn: 'giáo viên', img: 'assets/unit12/l1_act2_teacher.png', q: "What's her job?", a: "She's a teacher." },
              { label: 'd', word: 'a worker', ipa: '/ˈwɜːkə/', vn: 'công nhân', img: 'assets/unit12/l1_act2_worker.png', q: "What's his job?", a: "He's a worker." }
            ]
          },
          act3: {
            title: "3. Let's talk",
            vnTitle: 'Cùng nói theo bức ảnh gia đình (Chạm vào từng thành viên trong khung ảnh!)',
            img: 'assets/unit12/l1_act3_talk.png',
            hotspots: [
              { id: 'u12_hs_father', label: 'Bố', x: 30, y: 27, q: "What's his job?", a: "He's a worker.", vn: 'Nghề của bố là gì? – Bố là công nhân.' },
              { id: 'u12_hs_mother', label: 'Mẹ', x: 67, y: 27, q: "What's her job?", a: "She's a doctor.", vn: 'Nghề của mẹ là gì? – Mẹ là bác sĩ.' },
              { id: 'u12_hs_brother', label: 'Em trai', x: 44, y: 34, q: "What's his job?", a: "He's a pupil.", vn: 'Cậu bé là học sinh (a pupil).' },
              { id: 'u12_hs_sister', label: 'Em gái', x: 56, y: 34, q: "What's her job?", a: "She's a pupil.", vn: 'Cô bé là học sinh (a pupil).' }
            ]
          },
          act4: {
            title: '4. Listen and tick',
            vnTitle: 'Nghe và đánh dấu tick vào tranh đúng (Audio chuẩn Track 14)',
            audioSrc: AUDIO_DIR + 'Track 14.mp3',
            trackLabel: 'Track 14 – SGK Tập 2',
            items: [
              {
                id: 1,
                audioText: "This is my father. What's his job? He's a teacher.",
                options: [
                  { key: 'a', label: 'Tranh a (a teacher – giáo viên)', img: 'assets/unit12/l1_act4_1a.png' },
                  { key: 'b', label: 'Tranh b (a worker – công nhân)', img: 'assets/unit12/l1_act4_1b.png' }
                ],
                answer: 'a',
                explain: "Audio nói: 'What's his job? He's a teacher.' (giáo viên) → Chọn a."
              },
              {
                id: 2,
                audioText: "This is my mother. What's her job? She's a driver.",
                options: [
                  { key: 'a', label: 'Tranh a (a doctor – bác sĩ)', img: 'assets/unit12/l1_act4_2a.png' },
                  { key: 'b', label: 'Tranh b (a driver – tài xế)', img: 'assets/unit12/l1_act4_2b.png' }
                ],
                answer: 'b',
                explain: "Audio nói: 'What's her job? She's a driver.' (tài xế) → Chọn b."
              }
            ]
          },
          act5: {
            title: '5. Look, complete and read',
            vnTitle: 'Nhìn tranh, điền cụm từ còn thiếu rồi đọc to',
            bank: ['a doctor', 'a teacher', 'a worker', 'a driver'],
            items: [
              {
                id: 'u12_l1_5_1',
                img: 'assets/unit12/l1_act5_1.png',
                parts: ["She's ", { id: 'b1', answer: 'a doctor' }, '.'],
                speakFull: "She's a doctor.",
                vn: 'Bà/Cô ấy là bác sĩ.'
              },
              {
                id: 'u12_l1_5_2',
                img: 'assets/unit12/l1_act5_2.png',
                parts: ["He's ", { id: 'b2', answer: 'a teacher' }, '.'],
                speakFull: "He's a teacher.",
                vn: 'Ông/Chú ấy là giáo viên.'
              },
              {
                id: 'u12_l1_5_3',
                img: 'assets/unit12/l1_act5_3.png',
                parts: ["A: What's her job?  B: She's ", { id: 'b3', answer: 'a worker' }, '.'],
                speakFull: "What's her job? She's a worker.",
                vn: 'Nghề của cô ấy là gì? – Cô ấy là công nhân may.'
              },
              {
                id: 'u12_l1_5_4',
                img: 'assets/unit12/l1_act5_4.png',
                parts: ["A: What's his job?  B: He's ", { id: 'b4', answer: 'a driver' }, '.'],
                speakFull: "What's his job? He's a driver.",
                vn: 'Nghề của chú ấy là gì? – Chú ấy là tài xế.'
              }
            ]
          },
          act6: {
            title: "6. Let's sing: My mother and my father",
            vnTitle: 'Cùng hát bài hát về nghề nghiệp của bố mẹ (Audio chuẩn Track 15)',
            audioSrc: AUDIO_DIR + 'Track 15.mp3',
            trackLabel: 'Track 15 – SGK Tập 2',
            stanzas: [
              {
                img: 'assets/unit12/l1_act6_mother_worker.png',
                lines: [
                  "Who's this? Who's this?",
                  "It's my mother. It's my mother.",
                  "What's her job?",
                  "She's a worker. She's a worker."
                ]
              },
              {
                img: 'assets/unit12/l1_act6_father_driver.png',
                lines: [
                  "Who's that? Who's that?",
                  "It's my father. It's my father.",
                  "What's his job?",
                  "He's a driver. He's a driver."
                ]
              }
            ]
          }
        }
      },

      {
        id: 'lesson2',
        title: 'Lesson 2',
        vnTitle: 'Hỏi xác nhận nghề nghiệp (Is he / she ...?)',
        pages: 'SGK Tr. 14–15',
        grammarTip: {
          title: 'Ghi nhớ nhanh Lesson 2',
          points: [
            "Hỏi đoán nghề: <strong>Is he / Is she a + [nghề]?</strong> (Chú ấy / Cô ấy có phải là ... không?)",
            "Nếu đúng: <strong>Yes, he is.</strong> (nam) / <strong>Yes, she is.</strong> (nữ).",
            "Nếu sai: <strong>No, he isn't. He's a + [nghề đúng].</strong> / <strong>No, she isn't. She's a + [nghề đúng].</strong>"
          ]
        },
        activities: {
          act1: {
            title: '1. Look, listen and repeat',
            vnTitle: 'Nhìn, nghe và nhắc lại (Audio chuẩn Track 16)',
            audioSrc: AUDIO_DIR + 'Track 16.mp3',
            trackLabel: 'Track 16 – SGK Tập 2',
            scenes: [
              {
                label: 'a',
                img: 'assets/unit12/l2_act1_a.png',
                caption: 'Bill và Linh nhìn cô công nhân đi ngoài cửa sổ',
                lines: [
                  { speaker: 'Bill', voiceVariant: 'B', en: 'Is she a worker?', vn: 'Cô ấy có phải là công nhân không?' },
                  { speaker: 'Linh', voiceVariant: 'A', en: 'Yes, she is.', vn: 'Đúng rồi, cô ấy là công nhân.' }
                ]
              },
              {
                label: 'b',
                img: 'assets/unit12/l2_act1_b.png',
                caption: 'Bill và Linh nhìn chú y tá mặc áo trắng ngoài cửa sổ',
                lines: [
                  { speaker: 'Bill', voiceVariant: 'B', en: 'Is he a doctor?', vn: 'Chú ấy có phải là bác sĩ không?' },
                  { speaker: 'Linh', voiceVariant: 'A', en: "No, he isn't. He's a nurse.", vn: 'Không phải đâu. Chú ấy là y tá.' }
                ]
              }
            ]
          },
          act2: {
            title: '2. Listen, point and say',
            vnTitle: 'Nghe, chỉ và nói mẫu câu Yes/No (Audio chuẩn Track 17)',
            audioSrc: AUDIO_DIR + 'Track 17.mp3',
            trackLabel: 'Track 17 – SGK Tập 2',
            cards: [
              { label: 'a', word: 'a cook (yes)', ipa: '/kʊk/', vn: 'đầu bếp – Đúng', img: 'assets/unit12/l2_act2_cook.png', q: 'Is he a cook?', a: 'Yes, he is.' },
              { label: 'b', word: 'a farmer (yes)', ipa: '/ˈfɑːmə/', vn: 'nông dân – Đúng', img: 'assets/unit12/l2_act2_farmer.png', q: 'Is he a farmer?', a: 'Yes, he is.' },
              { label: 'c', word: 'a cook / no / a singer', ipa: '/ˈsɪŋə/', vn: 'Không, là ca sĩ', img: 'assets/unit12/l2_act2_singer.png', q: 'Is she a cook?', a: "No, she isn't. She's a singer." },
              { label: 'd', word: 'a farmer / no / a nurse', ipa: '/nɜːs/', vn: 'Không, là y tá', img: 'assets/unit12/l2_act2_nurse.png', q: 'Is she a farmer?', a: "No, she isn't. She's a nurse." }
            ]
          },
          act3: {
            title: "3. Let's talk",
            vnTitle: 'Chạm từng ảnh để thực hành hỏi Yes / No về 4 nghề nghiệp',
            cards: [
              { id: 't_cook', label: 'a cook (đầu bếp)', img: 'assets/unit12/l2_act3_cook.png', yesQ: 'Is she a cook?', yesA: 'Yes, she is.', noQ: 'Is she a nurse?', noA: "No, she isn't. She's a cook." },
              { id: 't_singer', label: 'a singer (ca sĩ)', img: 'assets/unit12/l2_act3_singer.png', yesQ: 'Is he a singer?', yesA: 'Yes, he is.', noQ: 'Is he a driver?', noA: "No, he isn't. He's a singer." },
              { id: 't_nurse', label: 'a nurse (y tá)', img: 'assets/unit12/l2_act3_nurse.png', yesQ: 'Is she a nurse?', yesA: 'Yes, she is.', noQ: 'Is she a cook?', noA: "No, she isn't. She's a nurse." },
              { id: 't_farmer', label: 'a farmer (nông dân)', img: 'assets/unit12/l2_act3_farmer.png', yesQ: 'Is he a farmer?', yesA: 'Yes, he is.', noQ: 'Is he a singer?', noA: "No, he isn't. He's a farmer." }
            ]
          },
          act4: {
            title: '4. Listen and number',
            vnTitle: 'Nghe và đánh số thứ tự 1–4 cho 4 bức tranh (Audio chuẩn Track 18)',
            audioSrc: AUDIO_DIR + 'Track 18.mp3',
            trackLabel: 'Track 18 – SGK Tập 2',
            pictures: [
              { key: 'a', label: 'a (nurse – y tá)', img: 'assets/unit12/l2_act4_a.png', answer: '3', script: "3. Is your mother a doctor? No, she isn't. She's a nurse." },
              { key: 'b', label: 'b (cook – đầu bếp)', img: 'assets/unit12/l2_act4_b.png', answer: '2', script: '2. Is your mother a cook? Yes, she is.' },
              { key: 'c', label: 'c (singer – ca sĩ)', img: 'assets/unit12/l2_act4_c.png', answer: '4', script: "4. Is she a teacher? No, she isn't. She's a singer." },
              { key: 'd', label: 'd (farmer – nông dân)', img: 'assets/unit12/l2_act4_d.png', answer: '1', script: '1. Is she a farmer? Yes, she is.' }
            ]
          },
          act5: {
            title: '5. Look, complete and read',
            vnTitle: 'Nhìn ảnh, chạm từ gợi ý để điền vào chỗ trống',
            bank: ['she is', "he isn't", 'singer', 'Yes', 'No', 'farmer'],
            items: [
              {
                id: 'u12_l2_5_1',
                img: 'assets/unit12/l2_act5_1.png',
                parts: ['A: Is she a nurse?   B: Yes, ', { id: 'b1', answer: 'she is' }, '.'],
                speakFull: 'Is she a nurse? Yes, she is.',
                vn: 'Cô ấy là y tá phải không? – Đúng vậy.'
              },
              {
                id: 'u12_l2_5_2',
                img: 'assets/unit12/l2_act5_2.png',
                parts: ['A: Is he a driver?   B: No, ', { id: 'b2a', answer: "he isn't" }, ". He's a ", { id: 'b2b', answer: 'singer' }, '.'],
                speakFull: "Is he a driver? No, he isn't. He's a singer.",
                vn: 'Anh ấy là tài xế à? – Không phải, anh ấy là ca sĩ.'
              },
              {
                id: 'u12_l2_5_3',
                img: 'assets/unit12/l2_act5_3.png',
                parts: ['A: Is she a cook?   B: ', { id: 'b3a', answer: 'Yes' }, ', ', { id: 'b3b', answer: 'she is' }, '.'],
                speakFull: 'Is she a cook? Yes, she is.',
                vn: 'Cô ấy là đầu bếp phải không? – Đúng rồi.'
              },
              {
                id: 'u12_l2_5_4',
                img: 'assets/unit12/l2_act5_4.png',
                parts: ['A: Is he a singer?   B: ', { id: 'b4a', answer: 'No' }, ", he isn't. He's a ", { id: 'b4b', answer: 'farmer' }, '.'],
                speakFull: "Is he a singer? No, he isn't. He's a farmer.",
                vn: 'Bác ấy là ca sĩ phải không? – Không, bác ấy là nông dân.'
              }
            ]
          },
          act6: {
            title: "6. Let's play: Clap for 'yes'",
            vnTitle: "Trò chơi Vỗ tay chọn Đúng (👏 Yes) hay Sai (🙅 No) theo tranh cô Hoa đưa!",
            img: 'assets/unit12/l2_act6_play.png',
            rounds: [
              { img: 'assets/unit12/l1_act2_driver.png', q: 'Is he a driver?', correct: 'yes', reply: 'Yes, he is!' },
              { img: 'assets/unit12/l2_act2_cook.png', q: 'Is he a farmer?', correct: 'no', reply: "No, he isn't. He's a cook!" },
              { img: 'assets/unit12/l2_act2_nurse.png', q: 'Is she a nurse?', correct: 'yes', reply: 'Yes, she is!' },
              { img: 'assets/unit12/l1_act2_teacher.png', q: 'Is she a singer?', correct: 'no', reply: "No, she isn't. She's a teacher!" },
              { img: 'assets/unit12/l2_act2_farmer.png', q: 'Is he a farmer?', correct: 'yes', reply: 'Yes, he is!' },
              { img: 'assets/unit12/l1_act2_worker.png', q: 'Is he a doctor?', correct: 'no', reply: "No, he isn't. He's a worker!" },
              { img: 'assets/unit12/l2_act2_singer.png', q: 'Is she a singer?', correct: 'yes', reply: 'Yes, she is!' },
              { img: 'assets/unit12/l1_act2_doctor.png', q: 'Is she a doctor?', correct: 'yes', reply: 'Yes, she is!' }
            ]
          }
        }
      },

      {
        id: 'lesson3',
        title: 'Lesson 3',
        vnTitle: 'Ngữ âm (er / or), Nhịp điệu, Đọc hiểu & Dự án',
        pages: 'SGK Tr. 16–17',
        grammarTip: {
          title: 'Ghi nhớ nhanh Lesson 3 (Ngữ âm er & or cuối từ)',
          points: [
            'Vần cuối <strong>-er</strong> (đọc nhẹ /ə/): <strong>mother</strong> (/ˈmʌðə/), <strong>teacher</strong> (/ˈtiːtʃə/), <strong>father</strong>, <strong>farmer</strong>, <strong>worker</strong>, <strong>singer</strong>, <strong>driver</strong>.',
            'Vần cuối <strong>-or</strong> (đọc nhẹ /ə/): <strong>doctor</strong> (/ˈdɒktə/).',
            'Luyện nói câu dài: <strong>My mother is a teacher. / My father is a doctor.</strong>'
          ]
        },
        activities: {
          act1: {
            title: '1. Listen and repeat (Phonics: er / or)',
            vnTitle: 'Nghe và nhắc lại hai âm cuối -er và -or (Audio chuẩn Track 19)',
            audioSrc: AUDIO_DIR + 'Track 19.mp3',
            trackLabel: 'Track 19 – SGK Tập 2',
            items: [
              { sound: 'er', word: 'mother', ipa: '/ˈmʌðə/', sentence: 'My mother is a teacher.', vn: 'Mẹ của mình là giáo viên.' },
              { sound: 'or', word: 'doctor', ipa: '/ˈdɒktə/', sentence: 'My father is a doctor.', vn: 'Bố của mình là bác sĩ.' }
            ]
          },
          act2: {
            title: '2. Listen and circle',
            vnTitle: 'Nghe và chọn câu a hoặc b đúng (Audio chuẩn Track 20)',
            audioSrc: AUDIO_DIR + 'Track 20.mp3',
            trackLabel: 'Track 20 – SGK Tập 2',
            items: [
              {
                id: 1,
                audioText: 'My mother is a teacher.',
                a: 'a. My father is a doctor.',
                b: 'b. My mother is a teacher.',
                answer: 'b',
                explain: "Audio đọc: 'My mother is a teacher.' → Chọn b."
              },
              {
                id: 2,
                audioText: 'Is your father a doctor?',
                a: 'a. Is your mother a cook?',
                b: 'b. Is your father a doctor?',
                answer: 'b',
                explain: "Audio đọc: 'Is your father a doctor?' → Chọn b."
              }
            ]
          },
          act3: {
            title: "3. Let's chant",
            vnTitle: 'Đọc nhịp điệu cùng mẹ bác sĩ và bố nông dân (Audio chuẩn Track 21)',
            audioSrc: AUDIO_DIR + 'Track 21.mp3',
            trackLabel: 'Track 21 – SGK Tập 2',
            img: 'assets/unit12/l3_act3_chant.png',
            columns: [
              ['Mother, mother.', "That's my mother.", 'Doctor, doctor.', 'My mother is a doctor.'],
              ['Father, father.', "That's my father.", 'Farmer, farmer.', 'My father is a farmer.']
            ]
          },
          act4: {
            title: '4. Read and complete',
            vnTitle: 'Đọc lời giới thiệu gia đình của Minh & Mary rồi điền vào bảng',
            passages: [
              {
                name: 'Minh',
                img: 'assets/unit12/l3_act4_minh.png',
                text: 'Hi. My name is Minh. This is my family. My mother is a doctor. My father is a cook. My sister is a pupil. I am a pupil, too.',
                vn: 'Chào. Tên mình là Minh. Đây là gia đình mình. Mẹ mình là bác sĩ. Bố mình là đầu bếp. Chị/em gái mình là học sinh. Mình cũng là học sinh.'
              },
              {
                name: 'Mary',
                img: 'assets/unit12/l3_act4_mary.png',
                text: 'Hello. My name is Mary. This is my family. My mother is a nurse. My father is a driver. My brother is a pupil. I am a pupil, too.',
                vn: 'Xin chào. Tên mình là Mary. Đây là gia đình mình. Mẹ mình là y tá. Bố mình là tài xế. Anh/em trai mình là học sinh. Mình cũng là học sinh.'
              }
            ],
            bank: ['cook', 'pupil', 'nurse', 'driver'],
            blanks: [
              { id: 'r1', label: '(1) Nghề của bố Minh', answer: 'cook' },
              { id: 'r2', label: '(2) Nghề của chị/em gái Minh', answer: 'pupil' },
              { id: 'r3', label: '(3) Nghề của mẹ Mary', answer: 'nurse' },
              { id: 'r4', label: '(4) Nghề của bố Mary', answer: 'driver' }
            ]
          },
          act5: {
            title: "5. Let's write",
            vnTitle: 'Viết đoạn văn ngắn về nghề nghiệp gia đình em và nghe máy đọc',
            sample: 'This is a photo of my family. My mother is a teacher. My father is a doctor. I am a pupil.'
          },
          act6: {
            title: "6. Project: My parents' jobs",
            vnTitle: 'Tạo sơ đồ tư duy nghề nghiệp bố mẹ & thuyết trình trước lớp',
            img: 'assets/unit12/l3_act6_project.png'
          }
        }
      }
    ],

    workbook: {
      pages: 'SBT Global Success – Trang 56–59 (Unit 12: Jobs)',
      a1: {
        title: 'A1. Complete and say',
        vnTitle: 'Điền vần -or hoặc -er vào chỗ trống và đọc to',
        items: [
          { id: 'u12_a1_a', prefix: 'doct', suffix: '', answer: 'or', full: 'doctor', vn: 'bác sĩ', options: ['er', 'or'] },
          { id: 'u12_a1_b', prefix: 'moth', suffix: '', answer: 'er', full: 'mother', vn: 'mẹ', options: ['er', 'or'] }
        ]
      },
      a2: {
        title: 'A2. Find and circle the jobs (Trò chơi tìm ô chữ)',
        vnTitle: 'Tìm và khoanh 5 từ chỉ nghề nghiệp trong bảng chữ cái SBT Trang 56!',
        refImg: 'assets/unit12/sbt_a2_wordsearch.png',
        grid: [
          ['s', 't', 'e', 'r', 'b', 'r', 't', 'd'],
          ['c', 'a', 'w', 'n', 'h', 'c', 'e', 'r'],
          ['h', 'd', 'o', 'c', 't', 'o', 'r', 'i'],
          ['o', 'o', 'r', 'u', 't', 'h', 'c', 'v'],
          ['h', 'c', 'k', 'b', 'r', 'c', 'g', 'e'],
          ['e', 't', 'e', 'a', 'c', 'h', 'e', 'r'],
          ['n', 'u', 'r', 's', 'e', 'h', 'r', 'o']
        ],
        words: [
          { word: 'doctor', vn: 'bác sĩ', emoji: '👩‍⚕️', cells: [[2,1],[2,2],[2,3],[2,4],[2,5],[2,6]] },
          { word: 'teacher', vn: 'giáo viên', emoji: '👩‍🏫', cells: [[5,1],[5,2],[5,3],[5,4],[5,5],[5,6],[5,7]] },
          { word: 'nurse', vn: 'y tá', emoji: '🩺', cells: [[6,0],[6,1],[6,2],[6,3],[6,4]] },
          { word: 'worker', vn: 'công nhân', emoji: '👷', cells: [[1,2],[2,2],[3,2],[4,2],[5,2],[6,2]] },
          { word: 'driver', vn: 'tài xế', emoji: '🚕', cells: [[0,7],[1,7],[2,7],[3,7],[4,7],[5,7]] }
        ]
      },
      a3: {
        title: 'A3. Read and match',
        vnTitle: 'Nối 4 từ tiếng Anh với bức tranh nghề nghiệp đúng',
        left: [
          { id: '1', text: '1. nurse', answer: 'c' },
          { id: '2', text: '2. farmer', answer: 'd' },
          { id: '3', text: '3. cook', answer: 'b' },
          { id: '4', text: '4. singer', answer: 'a' }
        ],
        right: [
          { key: 'a', label: 'a (ca sĩ)', img: 'assets/unit12/sbt_a3_singer.png' },
          { key: 'b', label: 'b (đầu bếp)', img: 'assets/unit12/sbt_a3_cook.png' },
          { key: 'c', label: 'c (y tá)', img: 'assets/unit12/sbt_a3_nurse.png' },
          { key: 'd', label: 'd (nông dân)', img: 'assets/unit12/sbt_a3_farmer.png' }
        ]
      },
      b1: {
        title: 'B1. Read and match (Ghép nửa câu)',
        vnTitle: 'Chạm câu bên trái rồi chọn vế đúng bên phải',
        left: [
          { id: 1, text: "1. What's", answer: 'c' },
          { id: 2, text: '2. Is your father', answer: 'a' },
          { id: 3, text: "3. She's a", answer: 'd' },
          { id: 4, text: "4. He's", answer: 'b' }
        ],
        right: [
          { key: 'a', text: 'a. a farmer?' },
          { key: 'b', text: 'b. a singer.' },
          { key: 'c', text: 'c. her job?' },
          { key: 'd', text: 'd. worker.' }
        ]
      },
      b2: {
        title: 'B2. Read and match (Hỏi & Đáp)',
        vnTitle: 'Nối câu hỏi cột trái với câu trả lời đúng bên phải',
        left: [
          { id: 1, text: "1. Who's that?", answer: 'c' },
          { id: 2, text: "2. What's his job?", answer: 'b' },
          { id: 3, text: "3. What's her job?", answer: 'a' },
          { id: 4, text: '4. Is your mother a teacher?', answer: 'd' }
        ],
        right: [
          { key: 'a', text: "a. She's a doctor." },
          { key: 'b', text: "b. He's a nurse." },
          { key: 'c', text: "c. It's my father." },
          { key: 'd', text: 'd. Yes, she is.' }
        ]
      },
      b3: {
        title: 'B3. Make sentences',
        vnTitle: 'Chạm các từ gợi ý để xếp thành câu đúng',
        items: [
          { id: 'u12_b3_1', tokens: ['a pupil', 'I', 'am'], answer: 'I am a pupil.', vn: 'Mình là một học sinh.' },
          { id: 'u12_b3_2', tokens: ['your', 'a singer', 'sister', 'Is'], answer: 'Is your sister a singer?', vn: 'Chị/Em gái bạn có phải ca sĩ không?' },
          { id: 'u12_b3_3', tokens: ['brother', 'My', 'a driver', 'is'], answer: 'My brother is a driver.', vn: 'Anh trai mình là tài xế.' },
          { id: 'u12_b3_4', tokens: ["What's", 'job', 'his'], answer: "What's his job?", vn: 'Nghề nghiệp của chú/anh ấy là gì?' }
        ]
      },
      c1: {
        title: 'C. Speaking – Ask and answer',
        vnTitle: 'Nhìn ảnh/bóng suy nghĩ trong SBT, điền đáp án và bấm loa luyện nói',
        items: [
          { id: 'c_a', img: 'assets/unit12/sbt_c_a.png', q: "What's her job?", prefix: "She's a ", suffix: '.', answer: 'singer', options: ['singer', 'nurse', 'worker'], full: "What's her job? She's a singer.", vn: 'Cô ấy là ca sĩ.' },
          { id: 'c_b', img: 'assets/unit12/sbt_c_b.png', q: "What's his job?", prefix: "He's a ", suffix: '.', answer: 'farmer', options: ['farmer', 'cook', 'driver'], full: "What's his job? He's a farmer.", vn: 'Chú ấy là nông dân.' },
          { id: 'c_c', img: 'assets/unit12/sbt_c_c.png', q: 'Is your mother a worker?', prefix: '', suffix: '.', answer: 'Yes, she is', options: ['Yes, she is', "No, she isn't", 'Yes, he is'], full: 'Is your mother a worker? Yes, she is.', vn: 'Bóng nghĩ hình mẹ là công nhân → Yes, she is.' },
          { id: 'c_d', img: 'assets/unit12/sbt_c_d.png', q: 'Is your father a cook?', prefix: '', suffix: '.', answer: "No, he isn't", options: ["No, he isn't", 'Yes, he is', "No, she isn't"], full: "Is your father a cook? No, he isn't. He's a worker.", vn: 'Bóng nghĩ hình bố là công nhân chứ không phải đầu bếp → No, he isn\'t.' }
        ]
      },
      d1: {
        title: 'D1. Read and complete',
        vnTitle: 'Chọn từ trong khung điền vào 5 chỗ trống cho hai đoạn văn',
        bank: ['a farmer', 'doctor', 'is', 'mother', 'pupil'],
        p1Img: 'assets/unit12/sbt_d1_p1.png',
        p2Img: 'assets/unit12/sbt_d1_p2.png',
        blanks: [
          { id: 'd1_1', answer: 'doctor' },
          { id: 'd1_2', answer: 'is' },
          { id: 'd1_3', answer: 'pupil' },
          { id: 'd1_4', answer: 'mother' },
          { id: 'd1_5', answer: 'a farmer' }
        ],
        p1Speak: 'This is my family. My mother is a doctor. My father is a teacher. I am a pupil.',
        p2Speak: 'This is my family. My mother is a cook. My father is a farmer. I am a pupil, too.'
      },
      d2: {
        title: 'D2. Read and circle True or False',
        vnTitle: 'Đọc đoạn giới thiệu gia đình bạn Ben và chọn True (Đúng) hoặc False (Sai)',
        img: 'assets/unit12/sbt_d2_family.png',
        passage: 'Hi everyone. My name is Ben. This is a photo of my family. My father is a worker. My mother is a doctor. My brother is a singer. I am a pupil. What about your family?',
        items: [
          { id: 'u12_d2_1', statement: '1. His father is a farmer.', answer: 'False', explain: "Trong bài: 'My father is a worker.' (công nhân, không phải farmer) → False." },
          { id: 'u12_d2_2', statement: '2. His mother is a doctor.', answer: 'True', explain: "Trong bài: 'My mother is a doctor.' → True." },
          { id: 'u12_d2_3', statement: '3. His brother is a cook.', answer: 'False', explain: "Trong bài: 'My brother is a singer.' (ca sĩ, không phải cook) → False." },
          { id: 'u12_d2_4', statement: '4. Ben is a pupil.', answer: 'True', explain: "Trong bài: 'I am a pupil.' → True." }
        ]
      },
      e1: {
        title: 'E1. Look and write',
        vnTitle: 'Nhìn hình minh họa gợi ý chữ cái đầu để điền đủ từ tiếng Anh',
        bank: ['family', 'mother', 'nurse', 'brother'],
        imgs: {
          family: 'assets/unit12/sbt_e1_family.png',
          mother: 'assets/unit12/sbt_e1_mother.png',
          nurse: 'assets/unit12/sbt_e1_father.png',
          brother: 'assets/unit12/sbt_e1_brother.png'
        },
        blanks: [
          { id: 'e1_1', hint: 'f_____ (gia đình)', answer: 'family' },
          { id: 'e1_2', hint: 'm_____ (mẹ)', answer: 'mother' },
          { id: 'e1_3', hint: 'n____ (y tá)', answer: 'nurse' },
          { id: 'e1_4', hint: 'b______ (anh/em trai)', answer: 'brother' }
        ],
        fullSpeak: 'My name is Linh. This is my family. My mother is a worker. My father is a nurse. This is my brother. He is a student. I love my family.'
      },
      e2: {
        title: 'E2. Interview a classmate and write the answers',
        vnTitle: 'Phỏng vấn bạn cùng lớp (hoặc tự trả lời về gia đình em) rồi nghe máy đọc',
        questions: [
          'Is your mother a cook?',
          'Is your mother a teacher?',
          'Is your father a farmer?',
          'Is your father a driver?'
        ]
      }
    },

    practiceGames: {
      listeningQuiz: [
        {
          id: 'u12_lq1',
          prompt: 'Nghe kỹ câu hỏi và câu trả lời rồi chọn nghề của bố:',
          audioText: "This is my father. What's his job? He's a teacher.",
          options: [
            { key: 'teacher', label: 'a teacher (giáo viên)', img: 'assets/unit12/l1_act4_1a.png' },
            { key: 'worker', label: 'a worker (công nhân)', img: 'assets/unit12/l1_act4_1b.png' },
            { key: 'driver', label: 'a driver (tài xế)', img: 'assets/unit12/l1_act2_driver.png' },
            { key: 'doctor', label: 'a doctor (bác sĩ)', img: 'assets/unit12/l1_act2_doctor.png' }
          ],
          answer: 'teacher',
          explain: "Nghe được: \"He's a teacher.\" (Bố là giáo viên)."
        },
        {
          id: 'u12_lq2',
          prompt: 'Nghe xem nghề nghiệp của mẹ bạn nhỏ là gì?',
          audioText: "This is my mother. What's her job? She's a driver.",
          options: [
            { key: 'doctor', label: 'a doctor (bác sĩ)', img: 'assets/unit12/l1_act4_2a.png' },
            { key: 'driver', label: 'a driver (tài xế)', img: 'assets/unit12/l1_act4_2b.png' },
            { key: 'nurse', label: 'a nurse (y tá)', img: 'assets/unit12/l2_act4_a.png' },
            { key: 'cook', label: 'a cook (đầu bếp)', img: 'assets/unit12/l2_act4_b.png' }
          ],
          answer: 'driver',
          explain: "Nghe được: \"She's a driver.\" (Mẹ là tài xế)."
        },
        {
          id: 'u12_lq3',
          prompt: 'Nghe và chọn bức tranh đúng với lời bạn nói:',
          audioText: 'Is she a farmer? Yes, she is.',
          options: [
            { key: 'farmer', label: 'a farmer (nông dân)', img: 'assets/unit12/l2_act4_d.png' },
            { key: 'singer', label: 'a singer (ca sĩ)', img: 'assets/unit12/l2_act4_c.png' },
            { key: 'cook', label: 'a cook (đầu bếp)', img: 'assets/unit12/l2_act4_b.png' },
            { key: 'nurse', label: 'a nurse (y tá)', img: 'assets/unit12/l2_act4_a.png' }
          ],
          answer: 'farmer',
          explain: "Nghe được: \"Is she a farmer? Yes, she is.\" → Chọn nông dân."
        },
        {
          id: 'u12_lq4',
          prompt: 'Nghe kỹ xem mẹ bạn ấy làm nghề gì thực sự nhé:',
          audioText: "Is your mother a doctor? No, she isn't. She's a nurse.",
          options: [
            { key: 'doctor', label: 'a doctor (bác sĩ)', img: 'assets/unit12/l1_act5_1.png' },
            { key: 'nurse', label: 'a nurse (y tá)', img: 'assets/unit12/l2_act4_a.png' },
            { key: 'teacher', label: 'a teacher (giáo viên)', img: 'assets/unit12/l1_act2_teacher.png' },
            { key: 'worker', label: 'a worker (công nhân)', img: 'assets/unit12/l1_act5_3.png' }
          ],
          answer: 'nurse',
          explain: "Câu trả lời phủ định doctor: \"No, she isn't. She's a nurse.\" → Y tá."
        },
        {
          id: 'u12_lq5',
          prompt: 'Nghe xem cô ấy thực ra làm nghề gì:',
          audioText: "Is she a teacher? No, she isn't. She's a singer.",
          options: [
            { key: 'teacher', label: 'a teacher (giáo viên)', img: 'assets/unit12/l1_act2_teacher.png' },
            { key: 'singer', label: 'a singer (ca sĩ)', img: 'assets/unit12/l2_act4_c.png' },
            { key: 'cook', label: 'a cook (đầu bếp)', img: 'assets/unit12/l2_act4_b.png' },
            { key: 'farmer', label: 'a farmer (nông dân)', img: 'assets/unit12/l2_act4_d.png' }
          ],
          answer: 'singer',
          explain: "Nghe được: \"No, she isn't. She's a singer.\" → Ca sĩ."
        },
        {
          id: 'u12_lq6',
          prompt: 'Nghe xem chú ấy có phải là đầu bếp không?',
          audioText: 'Is he a cook? Yes, he is.',
          options: [
            { key: 'yes_cook', label: 'Yes, he is. (Đầu bếp)', img: 'assets/unit12/l2_act2_cook.png' },
            { key: 'no_farmer', label: "No, he isn't. He's a farmer.", img: 'assets/unit12/l2_act2_farmer.png' }
          ],
          answer: 'yes_cook',
          explain: "Audio đọc: \"Is he a cook? Yes, he is.\""
        },
        {
          id: 'u12_lq7',
          prompt: 'Nghe bài đọc và chọn đúng câu vừa nghe (Lesson 3 Act 2):',
          audioText: 'Is your father a doctor?',
          options: [
            { key: 'a', label: 'Is your mother a cook?' },
            { key: 'b', label: 'Is your father a doctor?' }
          ],
          answer: 'b',
          explain: "Audio đọc: \"Is your father a doctor?\""
        },
        {
          id: 'u12_lq8',
          prompt: 'Nghe xem bạn nhỏ đang làm nghề gì (học sinh hay công nhân)?',
          audioText: 'My mother is a worker. My father is a driver. I am a pupil.',
          options: [
            { key: 'worker', label: 'a worker' },
            { key: 'driver', label: 'a driver' },
            { key: 'pupil', label: 'a pupil' },
            { key: 'doctor', label: 'a doctor' }
          ],
          answer: 'pupil',
          explain: "Bạn ấy nói: \"I am a pupil.\" (Mình là học sinh)."
        }
      ],

      matchingPairs: [
        { id: 'doctor', en: 'doctor', vn: 'bác sĩ', img: 'assets/unit12/l1_act2_doctor.png', emoji: '👩‍⚕️' },
        { id: 'driver', en: 'driver', vn: 'tài xế', img: 'assets/unit12/l1_act2_driver.png', emoji: '🚕' },
        { id: 'teacher', en: 'teacher', vn: 'giáo viên', img: 'assets/unit12/l1_act2_teacher.png', emoji: '👩‍🏫' },
        { id: 'worker', en: 'worker', vn: 'công nhân', img: 'assets/unit12/l1_act2_worker.png', emoji: '👷' },
        { id: 'cook', en: 'cook', vn: 'đầu bếp', img: 'assets/unit12/l2_act2_cook.png', emoji: '👨‍🍳' },
        { id: 'farmer', en: 'farmer', vn: 'nông dân', img: 'assets/unit12/l2_act2_farmer.png', emoji: '🌾' },
        { id: 'singer', en: 'singer', vn: 'ca sĩ', img: 'assets/unit12/l2_act2_singer.png', emoji: '🎤' },
        { id: 'nurse', en: 'nurse', vn: 'y tá', img: 'assets/unit12/l2_act2_nurse.png', emoji: '🩺' },
        { id: 'pupil', en: 'pupil', vn: 'học sinh', emoji: '🎒' },
        { id: 'job', en: 'job', vn: 'nghề nghiệp', emoji: '💼' },
        { id: 'mother', en: 'mother', vn: 'mẹ', emoji: '👩' },
        { id: 'father', en: 'father', vn: 'bố', emoji: '👨' }
      ],

      sentenceBuilder: [
        { id: 'u12_sb1', vn: 'Nghề nghiệp của cô ấy là gì?', answer: "What's her job?", tokens: ["What's", 'her', 'job?'] },
        { id: 'u12_sb2', vn: 'Chú ấy là một tài xế.', answer: "He's a driver.", tokens: ["He's", 'a', 'driver.'] },
        { id: 'u12_sb3', vn: 'Bà ấy là một bác sĩ.', answer: "She's a doctor.", tokens: ["She's", 'a', 'doctor.'] },
        { id: 'u12_sb4', vn: 'Chú ấy có phải là công nhân không?', answer: 'Is he a worker?', tokens: ['Is', 'he', 'a', 'worker?'] },
        { id: 'u12_sb5', vn: 'Không phải. Cô ấy là ca sĩ.', answer: "No, she isn't. She's a singer.", tokens: ['No,', 'she', "isn't.", "She's", 'a', 'singer.'] },
        { id: 'u12_sb6', vn: 'Mình là một học sinh.', answer: 'I am a pupil.', tokens: ['I', 'am', 'a', 'pupil.'] },
        { id: 'u12_sb7', vn: 'Chị gái của bạn là ca sĩ phải không?', answer: 'Is your sister a singer?', tokens: ['Is', 'your', 'sister', 'a', 'singer?'] },
        { id: 'u12_sb8', vn: 'Anh trai của mình là tài xế.', answer: 'My brother is a driver.', tokens: ['My', 'brother', 'is', 'a', 'driver.'] }
      ],

      jobsChallenge: [
        {
          prompt: 'Nhìn ảnh và chọn câu trả lời đúng: "What\'s her job?"',
          img: 'assets/unit12/l1_act5_1.png',
          options: ["She's a doctor.", "He's a doctor.", "She's a driver.", "She's a cook."],
          answer: "She's a doctor.",
          hint: 'Mẹ/cô ấy mặc áo blouse trắng và đeo ống nghe → doctor (nữ dùng She\'s).'
        },
        {
          prompt: 'Nhìn ảnh và trả lời: "What\'s his job?"',
          img: 'assets/unit12/l1_act5_2.png',
          options: ["He's a worker.", "He's a teacher.", "She's a teacher.", "He's a farmer."],
          answer: "He's a teacher.",
          hint: 'Thầy giáo đang giảng bài trên bảng → He\'s a teacher.'
        },
        {
          prompt: 'Nhìn ảnh: "Is she a worker?"',
          img: 'assets/unit12/l1_act5_3.png',
          options: ['Yes, she is.', 'No, she isn\'t.', 'Yes, he is.', 'No, he isn\'t.'],
          answer: 'Yes, she is.',
          hint: 'Cô ấy đang làm việc bên máy may trong xưởng → Yes, she is.'
        },
        {
          prompt: 'Nhìn ảnh: "Is he a driver?"',
          img: 'assets/unit12/l1_act5_4.png',
          options: ['Yes, he is.', "No, he isn't.", 'Yes, she is.', "She's a driver."],
          answer: 'Yes, he is.',
          hint: 'Chú ấy đang lái xe ô tô → Yes, he is.'
        },
        {
          prompt: 'Nhìn ảnh: "Is he a doctor?"',
          img: 'assets/unit12/l2_act3_singer.png',
          options: ['Yes, he is.', "No, he isn't. He's a singer.", "No, she isn't. She's a singer.", "He's a cook."],
          answer: "No, he isn't. He's a singer.",
          hint: 'Trong ảnh chú ấy đang cầm micro hát → No, he isn\'t. He\'s a singer.'
        },
        {
          prompt: 'Nhìn ảnh: "Is she a teacher?"',
          img: 'assets/unit12/l2_act3_nurse.png',
          options: ['Yes, she is.', "No, she isn't. She's a nurse.", "No, he isn't. He's a nurse.", "She's a cook."],
          answer: "No, she isn't. She's a nurse.",
          hint: 'Cô ấy mặc đồng phục y tá đội mũ chữ thập và cầm hồ sơ bệnh án → nurse.'
        },
        {
          prompt: 'Nhìn ảnh: "Is he a singer?"',
          img: 'assets/unit12/l2_act3_farmer.png',
          options: ['Yes, he is.', "No, he isn't. He's a farmer.", "No, he isn't. He's a cook.", "Yes, she is."],
          answer: "No, he isn't. He's a farmer.",
          hint: 'Bác ấy đang ôm bó lúa trên cánh đồng → farmer.'
        },
        {
          prompt: 'Nhìn ảnh: "Is she a cook?"',
          img: 'assets/unit12/l2_act3_cook.png',
          options: ['Yes, she is.', "No, she isn't. She's a farmer.", 'Yes, he is.', "No, he isn't."],
          answer: 'Yes, she is.',
          hint: 'Cô ấy đang đứng trong bếp với đồ nấu ăn → Yes, she is.'
        },
        {
          prompt: 'Tìm từ viết ĐÚNG chính tả chỉ "người nông dân":',
          options: ['farmer', 'famer', 'farmmer', 'fermer'],
          answer: 'farmer',
          hint: 'Nhớ có chữ r ở giữa: f-a-r-m-e-r.'
        },
        {
          prompt: 'Tìm từ viết ĐÚNG chính tả chỉ "y tá":',
          options: ['nurse', 'nerse', 'nurce', 'norse'],
          answer: 'nurse',
          hint: 'Y tá viết là n-u-r-s-e.'
        }
      ],

      grammarQuiz: [
        {
          question: "Chọn từ đúng: \"This is my father. What's ___ job?\"",
          options: ['his', 'her', 'she', 'it'],
          answer: 'his',
          explain: 'Father (bố - nam) đi với tính từ sở hữu "his".'
        },
        {
          question: "Chọn câu trả lời đúng cho \"What's her job?\":",
          options: ["She's a doctor.", "He's a doctor.", "It's a doctor.", "They're doctor."],
          answer: "She's a doctor.",
          explain: 'Hỏi "her" (của cô ấy/bà ấy) thì đáp lại bằng "She\'s ...".'
        },
        {
          question: "Điền vào chỗ trống: \"Is he a cook? – No, ___ isn't.\"",
          options: ['he', 'she', 'his', 'her'],
          answer: 'he',
          explain: 'Câu hỏi dùng "he" nên câu trả lời ngắn giữ nguyên "he": No, he isn\'t.'
        },
        {
          question: 'Chọn chữ cái đúng theo ngữ âm Lesson 3: "doct__"',
          options: ['or', 'er', 'ar', 'ur'],
          answer: 'or',
          explain: 'Từ bác sĩ viết là doctor (kết thúc bằng -or).'
        },
        {
          question: 'Từ nào kết thúc bằng vần -er (như mother)?',
          options: ['teacher', 'doctor', 'pupil', 'cook'],
          answer: 'teacher',
          explain: 'teacher và mother đều có vần cuối -er (/ə/).'
        },
        {
          question: 'Chọn đáp án đúng: "My sister is a pupil. I am a ___, too."',
          options: ['pupil', 'doctor', 'mother', 'job'],
          answer: 'pupil',
          explain: 'Em gái là học sinh, mình cũng là học sinh (a pupil, too).'
        },
        {
          question: 'Câu nào hỏi xác nhận nghề của mẹ?',
          options: ['Is your mother a teacher?', "What's your mother name?", 'Who is your mother?', 'How old is your mother?'],
          answer: 'Is your mother a teacher?',
          explain: '"Is your mother a [nghề]?" dùng để hỏi xem mẹ có làm nghề đó không.'
        },
        {
          question: 'Điền mạo từ đúng: "My brother is ___ driver."',
          options: ['a', 'an', 'is', 'am'],
          answer: 'a',
          explain: 'Trước danh từ nghề nghiệp số ít "driver" dùng "a".'
        }
      ],

      sbtMix: [
        {
          prompt: 'SBT A1: Điền vần còn thiếu cho từ "bác sĩ": doct___',
          options: ['or', 'er', 'ur', 'ar'],
          answer: 'or',
          explain: 'doctor viết với đuôi -or.'
        },
        {
          prompt: 'SBT A3: Nhìn tranh SBT này là nghề gì?',
          img: 'assets/unit12/sbt_a3_cook.png',
          options: ['cook', 'nurse', 'farmer', 'singer'],
          answer: 'cook',
          explain: 'Đầu bếp đội mũ cao và cầm muôi múc canh là cook.'
        },
        {
          prompt: 'SBT A3: Nhìn tranh SBT này là nghề gì?',
          img: 'assets/unit12/sbt_a3_farmer.png',
          options: ['farmer', 'worker', 'driver', 'doctor'],
          answer: 'farmer',
          explain: 'Bác nông dân đội nón và mặc quần áo lao động là farmer.'
        },
        {
          prompt: 'SBT B1: Ghép câu hoàn chỉnh: "Is your father ___?"',
          options: ['a farmer?', 'worker.', 'her job?', 'a singer.'],
          answer: 'a farmer?',
          explain: 'Câu hỏi Yes/No phải kết thúc bằng dấu hỏi: Is your father a farmer?'
        },
        {
          prompt: 'SBT B2: Trả lời đúng cho câu hỏi "Who\'s that?"',
          options: ["It's my father.", "He's a nurse.", "She's a doctor.", 'Yes, she is.'],
          answer: "It's my father.",
          explain: 'Who\'s that? hỏi người (ai kia) → It\'s my father.'
        },
        {
          prompt: 'SBT C: Nhìn bóng suy nghĩ của bạn nữ: "Is your father a cook?"',
          img: 'assets/unit12/sbt_c_d.png',
          options: ["No, he isn't.", 'Yes, he is.', "Yes, she is.", "No, she isn't."],
          answer: "No, he isn't.",
          explain: 'Trong bóng nghĩ bố đội mũ bảo hộ công nhân (không phải cook) → No, he isn\'t.'
        },
        {
          prompt: 'SBT D1: Chọn từ đúng: "My father ___ a teacher."',
          options: ['is', 'am', 'are', 'a'],
          answer: 'is',
          explain: 'My father (số ít) đi với động từ to be "is".'
        },
        {
          prompt: 'SBT D2: Ben viết "My father is a worker." Vậy câu "His father is a farmer." đúng hay sai?',
          img: 'assets/unit12/sbt_d2_family.png',
          options: ['False', 'True'],
          answer: 'False',
          explain: 'Bố Ben là worker (công nhân), không phải farmer → False.'
        },
        {
          prompt: 'SBT D2: Ben viết "My brother is a singer." Vậy câu "His brother is a cook." đúng hay sai?',
          options: ['False', 'True'],
          answer: 'False',
          explain: 'Anh trai Ben là singer (ca sĩ), không phải cook → False.'
        },
        {
          prompt: 'SBT E1: Chọn từ thích hợp: "My name is Linh. This is my ___."',
          img: 'assets/unit12/sbt_e1_family.png',
          options: ['family', 'mother', 'nurse', 'brother'],
          answer: 'family',
          explain: 'Chữ cái gợi ý f_____ và tranh gia đình → family.'
        }
      ],

      wordScramble: [
        { id: 'u12_ws1', word: 'doctor', scrambled: 'o c t r d o', vn: 'bác sĩ', img: 'assets/unit12/l1_act2_doctor.png' },
        { id: 'u12_ws2', word: 'driver', scrambled: 'r v i d e r', vn: 'tài xế', img: 'assets/unit12/l1_act2_driver.png' },
        { id: 'u12_ws3', word: 'teacher', scrambled: 'e a c t h r e', vn: 'giáo viên', img: 'assets/unit12/l1_act2_teacher.png' },
        { id: 'u12_ws4', word: 'worker', scrambled: 'o r w k e r', vn: 'công nhân', img: 'assets/unit12/l1_act2_worker.png' },
        { id: 'u12_ws5', word: 'cook', scrambled: 'o k o c', vn: 'đầu bếp', img: 'assets/unit12/l2_act2_cook.png' },
        { id: 'u12_ws6', word: 'farmer', scrambled: 'a r f m e r', vn: 'nông dân', img: 'assets/unit12/l2_act2_farmer.png' },
        { id: 'u12_ws7', word: 'singer', scrambled: 'i n g s r e', vn: 'ca sĩ', img: 'assets/unit12/l2_act2_singer.png' },
        { id: 'u12_ws8', word: 'nurse', scrambled: 'u r s n e', vn: 'y tá', img: 'assets/unit12/l2_act2_nurse.png' }
      ],

      miniTest: [
        {
          id: 'u12_mt1',
          type: 'listen',
          prompt: 'Câu 1 (Nghe): Nghe và chọn nghề nghiệp của mẹ:',
          audioText: "What's her job? She's a doctor.",
          options: [
            { key: 'doctor', label: 'a doctor (bác sĩ)', img: 'assets/unit12/l1_act2_doctor.png' },
            { key: 'nurse', label: 'a nurse (y tá)', img: 'assets/unit12/l2_act2_nurse.png' },
            { key: 'teacher', label: 'a teacher (giáo viên)', img: 'assets/unit12/l1_act2_teacher.png' },
            { key: 'cook', label: 'a cook (đầu bếp)', img: 'assets/unit12/l2_act2_cook.png' }
          ],
          answer: 'doctor',
          explain: "Nghe được: \"She's a doctor.\""
        },
        {
          id: 'u12_mt2',
          type: 'listen',
          prompt: 'Câu 2 (Nghe): Bố của bạn ấy làm nghề gì thực sự?',
          audioText: "Is he a doctor? No, he isn't. He's a nurse.",
          options: [
            { key: 'doctor', label: 'a doctor (bác sĩ)' },
            { key: 'nurse', label: 'a nurse (y tá)' },
            { key: 'worker', label: 'a worker (công nhân)' },
            { key: 'driver', label: 'a driver (tài xế)' }
          ],
          answer: 'nurse',
          explain: "No, he isn't. He's a nurse."
        },
        {
          id: 'u12_mt3',
          type: 'mcq',
          prompt: 'Câu 3 (Từ vựng): Nhìn tranh, cô ấy làm nghề gì?',
          img: 'assets/unit12/l1_act5_3.png',
          options: [
            { key: 'a', label: "She's a worker." },
            { key: 'b', label: "She's a teacher." },
            { key: 'c', label: "She's a singer." },
            { key: 'd', label: "She's a cook." }
          ],
          answer: 'a',
          explain: 'Cô ấy đang may công nghiệp trong xưởng → worker.'
        },
        {
          id: 'u12_mt4',
          type: 'mcq',
          prompt: 'Câu 4 (Từ vựng): Nhìn tranh, bác ấy làm nghề gì?',
          img: 'assets/unit12/l2_act3_farmer.png',
          options: [
            { key: 'a', label: "He's a cook." },
            { key: 'b', label: "He's a driver." },
            { key: 'c', label: "He's a farmer." },
            { key: 'd', label: "He's a worker." }
          ],
          answer: 'c',
          explain: 'Bác ấy ôm bó lúa trên cánh đồng → farmer.'
        },
        {
          id: 'u12_mt5',
          type: 'mcq',
          prompt: 'Câu 5 (Mẫu câu): Chọn câu hỏi nghề nghiệp cho nữ giới (mẹ / chị):',
          options: [
            { key: 'a', label: "What's her job?" },
            { key: 'b', label: "What's his job?" },
            { key: 'c', label: "Who's her job?" },
            { key: 'd', label: "Is he a job?" }
          ],
          answer: 'a',
          explain: 'Nữ giới dùng "her": What\'s her job?'
        },
        {
          id: 'u12_mt6',
          type: 'mcq',
          prompt: 'Câu 6 (Yes/No): "Is she a singer?" – Nếu đúng, trả lời thế nào?',
          options: [
            { key: 'a', label: 'Yes, she is.' },
            { key: 'b', label: 'Yes, he is.' },
            { key: 'c', label: "No, she isn't." },
            { key: 'd', label: 'Yes, she are.' }
          ],
          answer: 'a',
          explain: 'Câu hỏi "Is she ...?", đồng ý trả lời "Yes, she is."'
        },
        {
          id: 'u12_mt7',
          type: 'mcq',
          prompt: 'Câu 7 (Yes/No): Nhìn ảnh: "Is he a driver?"',
          img: 'assets/unit12/l2_act5_2.png',
          options: [
            { key: 'a', label: 'Yes, he is.' },
            { key: 'b', label: "No, he isn't. He's a singer." },
            { key: 'c', label: "No, she isn't. She's a singer." },
            { key: 'd', label: "No, he isn't. He's a cook." }
          ],
          answer: 'b',
          explain: 'Chú ấy cầm micro hát chứ không phải lái xe → No, he isn\'t. He\'s a singer.'
        },
        {
          id: 'u12_mt8',
          type: 'mcq',
          prompt: 'Câu 8 (Ngữ âm): Từ nào sau đây có vần cuối "-or"?',
          options: [
            { key: 'a', label: 'mother' },
            { key: 'b', label: 'teacher' },
            { key: 'c', label: 'doctor' },
            { key: 'd', label: 'driver' }
          ],
          answer: 'c',
          explain: 'doctor kết thúc bằng -or; mother, teacher, driver kết thúc bằng -er.'
        },
        {
          id: 'u12_mt9',
          type: 'mcq',
          prompt: 'Câu 9 (Sắp xếp từ): is / My / a driver / brother',
          options: [
            { key: 'a', label: 'My brother is a driver.' },
            { key: 'b', label: 'Is my brother a driver.' },
            { key: 'c', label: 'Brother my is driver a.' },
            { key: 'd', label: 'My driver is a brother.' }
          ],
          answer: 'a',
          explain: 'Trật tự câu trần thuật: My brother is a driver.'
        },
        {
          id: 'u12_mt10',
          type: 'mcq',
          prompt: 'Câu 10 (Đọc hiểu): Minh viết "My mother is a doctor. My father is a cook." Vậy nghề của bố Minh là:',
          options: [
            { key: 'a', label: 'doctor' },
            { key: 'b', label: 'cook' },
            { key: 'c', label: 'pupil' },
            { key: 'd', label: 'nurse' }
          ],
          answer: 'b',
          explain: '"My father is a cook." → Nghề của bố Minh là cook.'
        },
        {
          id: 'u12_mt11',
          type: 'mcq',
          prompt: 'Câu 11 (SBT D2): Trong bài đọc nhà bạn Ben: "My father is a worker. My mother is a doctor. I am a pupil." – Câu nào ĐÚNG (True)?',
          options: [
            { key: 'a', label: 'His mother is a doctor.' },
            { key: 'b', label: 'His father is a farmer.' },
            { key: 'c', label: 'His brother is a cook.' },
            { key: 'd', label: 'Ben is a teacher.' }
          ],
          answer: 'a',
          explain: 'Mẹ Ben là bác sĩ (My mother is a doctor) → Đúng.'
        },
        {
          id: 'u12_mt12',
          type: 'mcq',
          prompt: 'Câu 12 (Ngữ pháp): Chọn từ thích hợp: "My father ___ a teacher. I ___ a pupil."',
          options: [
            { key: 'a', label: 'is / am' },
            { key: 'b', label: 'am / is' },
            { key: 'c', label: 'are / am' },
            { key: 'd', label: 'is / is' }
          ],
          answer: 'a',
          explain: 'My father (ngôi thứ 3 số ít) dùng "is", còn I dùng "am".'
        }
      ]
    }
  };
})(window);
