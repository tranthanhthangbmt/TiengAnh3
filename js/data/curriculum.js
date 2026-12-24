(function (global) {
  'use strict';

  const App = (global.English3App = global.English3App || {});

  App.CURRICULUM = {
    bookTitle: 'Tiếng Anh 3 – Tập 2',
    series: 'Global Success – Kết nối tri thức với cuộc sống',
    themes: [
      {
        id: 'theme1',
        title: 'Me and My Family',
        vnTitle: 'Chủ điểm 1: Tôi và gia đình tôi',
        color: '#ec4899',
        bgSoft: '#fdf2f8',
        units: [
          {
            id: 'unit11',
            number: 11,
            title: 'My family',
            vnTitle: 'Gia đình của tôi',
            page: 6,
            available: true,
            coverImg: 'assets/unit11/l3_act6_family.png',
            competences: [
              'Hỏi và trả lời về thành viên trong gia đình (Who\'s this / that?)',
              'Hỏi và trả lời về tuổi của thành viên (How old is he / she?)'
            ],
            structures: ["Who's this / that? – It's my ...", 'How old is he / she? – He\'s / She\'s ...'],
            vocabPreview: ['mother', 'father', 'brother', 'sister', 'eleven – twenty', 'sure'],
            phonics: ['o (old)', 'ure (sure)']
          },
          {
            id: 'unit12',
            number: 12,
            title: 'Jobs',
            vnTitle: 'Nghề nghiệp',
            page: 12,
            available: true,
            coverImg: 'assets/unit12/l3_act6_project.png',
            competences: [
              'Hỏi và trả lời về nghề nghiệp của ai đó (What\'s his / her job?)',
              'Hỏi xác nhận nghề nghiệp của ai đó (Is he / she ...? – Yes / No)'
            ],
            structures: ["What's his / her job? – He's / She's a ...", 'Is he / she ...? – Yes, he/she is. / No, he/she isn\'t.'],
            vocabPreview: ['cook', 'doctor', 'driver', 'farmer', 'nurse', 'singer', 'teacher', 'worker', 'job', 'pupil'],
            phonics: ['er (mother)', 'or (doctor)']
          },
          {
            id: 'unit13',
            number: 13,
            title: 'My house',
            vnTitle: 'Ngôi nhà của tôi',
            page: 18,
            available: true,
            coverImg: 'assets/unit13/l1_act3_house.png',
            competences: [
              "Hỏi và trả lời về vị trí các phòng trong nhà (Where's the ...? – It's here / there.)",
              "Hỏi và trả lời về vị trí đồ vật số nhiều trong nhà (Where are the ...? – They're in / on ...)"
            ],
            structures: ["Where's the ...? – It's here / there.", 'Where are the ...? – They\'re ...'],
            vocabPreview: ['living room', 'bedroom', 'kitchen', 'bathroom', 'house', 'chair', 'lamp', 'table', 'here', 'there'],
            phonics: ['ou (house)', 'ow (brown)']
          },
          {
            id: 'unit14',
            number: 14,
            title: 'My bedroom',
            vnTitle: 'Phòng ngủ của tôi',
            page: 24,
            available: true,
            coverImg: 'assets/unit14/l1_act3_bedroom.png',
            competences: [
              "Giới thiệu đồ vật trong phòng (There's a ... / There are ... in the room.)",
              'Miêu tả kích thước & tình trạng đồ vật (The ... is big/small. / The ... are new/old.)'
            ],
            structures: ["There's / There are ... in the room.", 'The ... is / are ...'],
            vocabPreview: ['bed', 'desk', 'door', 'window', 'bedroom', 'big', 'small', 'new', 'old', 'chair', 'lamp'],
            phonics: ['oo (room)', 'oo (door)']
          },
          {
            id: 'unit15',
            number: 15,
            title: 'At the dining table',
            vnTitle: 'Tại bàn ăn',
            page: 30,
            available: true,
            coverImg: 'assets/unit15/l1_act3_dining.png',
            competences: [
              'Mời đồ ăn / đồ uống lịch sự (Would you like some ...? – Yes, please. / No, thanks.)',
              "Hỏi và trả lời về món ăn / đồ uống yêu thích (What would you like to eat / drink? – I'd like some ..., please.)"
            ],
            structures: ['Would you like some ...?', 'What would you like to eat / drink?'],
            vocabPreview: ['beans', 'bread', 'chicken', 'eggs', 'fish', 'juice', 'meat', 'milk', 'rice', 'water'],
            phonics: ['ea (bread)', 'ea (meat)']
          },
          {
            id: 'review3',
            number: 'R3',
            title: 'Review 3',
            vnTitle: 'Ôn tập 3 (Unit 11–15)',
            page: 36,
            available: false,
            isReview: true,
            structures: ['Tổng hợp Unit 11 – Unit 15'],
            vocabPreview: ['Nghe – Nói – Đọc – Viết']
          }
        ]
      },
      {
        id: 'theme2',
        title: 'Me and the World Around',
        vnTitle: 'Chủ điểm 2: Tôi và thế giới xung quanh',
        color: '#0ea5e9',
        bgSoft: '#f0f9ff',
        units: [
          {
            id: 'unit16',
            number: 16,
            title: 'My pets',
            vnTitle: 'Thú cưng của tôi',
            page: 40,
            available: false,
            structures: ['Do you have any ...?', 'How many ... do you have?'],
            vocabPreview: ['bird', 'cat', 'dog', 'goldfish', 'parrot', 'rabbit']
          },
          {
            id: 'unit17',
            number: 17,
            title: 'Our toys',
            vnTitle: 'Đồ chơi của chúng tôi',
            page: 46,
            available: false,
            structures: ['He / She has ...', 'They have ...'],
            vocabPreview: ['bus', 'car', 'kite', 'plane', 'ship', 'teddy bear', 'train', 'truck']
          },
          {
            id: 'unit18',
            number: 18,
            title: 'Playing and doing',
            vnTitle: 'Vui chơi và hoạt động',
            page: 52,
            available: false,
            structures: ["I'm ...", 'What are you doing?'],
            vocabPreview: ['dancing', 'drawing a picture', 'listening to music', 'reading', 'singing', 'watching TV']
          },
          {
            id: 'unit19',
            number: 19,
            title: 'Outdoor activities',
            vnTitle: 'Hoạt động ngoài trời',
            page: 58,
            available: false,
            structures: ["He's / She's ...", "What's he / she doing?"],
            vocabPreview: ['cycling', 'flying a kite', 'painting', 'playing badminton', 'running', 'skating', 'skipping']
          },
          {
            id: 'unit20',
            number: 20,
            title: 'At the zoo',
            vnTitle: 'Ở sở thú',
            page: 64,
            available: false,
            structures: ['What can you see?', "What's the ... doing?"],
            vocabPreview: ['elephant', 'horse', 'monkey', 'peacock', 'tiger', 'climbing', 'swinging']
          },
          {
            id: 'review4',
            number: 'R4',
            title: 'Review 4',
            vnTitle: 'Ôn tập 4 (Unit 16–20)',
            page: 70,
            available: false,
            isReview: true,
            structures: ['Tổng hợp Unit 16 – Unit 20'],
            vocabPreview: ['Nghe – Nói – Đọc – Viết']
          }
        ]
      }
    ]
  };
})(window);
