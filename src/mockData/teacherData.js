export const teachers = [
    {
      _id: 'ahmet-yilmaz',
      fullName: 'Ahmet Yılmaz',
      image: '/assets/mock/teacherPics/ahmet_yilmaz.jpg',
      fields: ['Math'],
      degree: 'Universität Bremen, Mathematics',
      about: 'A passionate math teacher with over 10 years of experience.',
      languages: ['tr', 'en'],
      status: "Available",
      availableHours: [
        {
          date: '2024-10-06',
          hours: [
            { time: '12:00', available: true },
            { time: '13:00', available: true },
            { time: '14:00', available: false },
            { time: '15:00', available: true },
          ]
        },
        {
          date: '2024-10-07',
          hours: [
            { time: '10:00', available: true },
            { time: '11:00', available: true },
            { time: '12:00', available: false },
            { time: '13:00', available: true },
          ]
        }
      ]
    },
    {
      _id: 'sarah-schmidt',
      fullName: 'Sarah Schmidt',
      image: '/assets/mock/teacherPics/sarah_schmidt.jpg',
      fields: ['Biology'],
      degree: 'TU Berlin, Chemistry',
      about: 'A research-oriented teacher specialized in science education.',
      languages: ['de', 'en'],
      status: "Available",
      availableHours: [
        {
          date: '2024-10-06',
          hours: [
            { time: '09:00', available: true },
            { time: '10:00', available: false },
            { time: '11:00', available: true },
            { time: '12:00', available: true },
          ]
        },
        {
          date: '2024-10-08',
          hours: [
            { time: '12:00', available: true },
            { time: '13:00', available: false },
            { time: '14:00', available: true },
            { time: '15:00', available: true },
          ]
        }
      ]
    },
    {
      _id: 'john-perkinson',
      fullName: 'John Perkinson',
      image: '/assets/mock/teacherPics/john_perkinson.jpg',
      fields: ['Physics'],
      degree: 'Humboldt University, German Language',
      about: 'A teacher focused on German language and literature.',
      languages: ['en', 'de'],
      status: "Busy",
      availableHours: [
        {
          date: '2024-10-06',
          hours: [
            { time: '12:00', available: false },
            { time: '13:00', available: false },
            { time: '14:00', available: false },
            { time: '15:00', available: false },
          ]
        },
        {
          date: '2024-10-09',
          hours: [
            { time: '10:00', available: true },
            { time: '11:00', available: true },
            { time: '12:00', available: false },
            { time: '13:00', available: true },
          ]
        }
      ]
    },
    {
      _id: 'merve-kaya',
      fullName: 'Merve Kaya',
      image: '/assets/mock/teacherPics/merve_kaya.jpg',
      fields: ['Chemistry'],
      degree: 'İstanbul University, History',
      about: 'Experienced in teaching world history with an interdisciplinary approach.',
      languages: ['tr', 'en'],
      status: "Available",
      availableHours: [
        {
          date: '2024-10-06',
          hours: [
            { time: '09:00', available: true },
            { time: '10:00', available: true },
            { time: '11:00', available: false },
            { time: '12:00', available: true },
          ]
        },
        {
          date: '2024-10-10',
          hours: [
            { time: '10:00', available: true },
            { time: '11:00', available: false },
            { time: '12:00', available: true },
            { time: '13:00', available: true },
          ]
        }
      ]
    },
    {
      _id: 'heinrich-wong',
      fullName: 'Heinrich Wong',
      image: '/assets/mock/teacherPics/heinrich_wong.jpg',
      fields: ['Math'],
      degree: 'Shangai University, Mathematics',
      about: 'Chinaman.',
      languages: ['de', 'en', 'cn'],
      status: "Available",
      availableHours: [
        {
          date: '2024-10-06',
          hours: [
            { time: '08:00', available: true },
            { time: '09:00', available: false },
            { time: '10:00', available: true },
            { time: '11:00', available: true },
          ]
        },
        {
          date: '2024-10-11',
          hours: [
            { time: '11:00', available: true },
            { time: '12:00', available: false },
            { time: '13:00', available: true },
            { time: '14:00', available: true },
          ]
        }
      ]
    },
    {
      _id: 'gizem-beril',
      fullName: 'Gizem Beril',
      image: '/assets/mock/teacherPics/gizem_beril.jpg',
      fields: ['Biology'],
      degree: 'Dokuz Eylul University Medial Faculty',
      about: 'Medical doctor.',
      languages: ['de', 'en', 'tr'],
      status: "Available",
      availableHours: [
        {
          date: '2024-10-07',
          hours: [
            { time: '09:00', available: true },
            { time: '10:00', available: true },
            { time: '11:00', available: false },
            { time: '12:00', available: true },
          ]
        },
        {
          date: '2024-10-12',
          hours: [
            { time: '08:00', available: true },
            { time: '09:00', available: true },
            { time: '10:00', available: false },
            { time: '11:00', available: true },
          ]
        }
      ]
    },
    {
      _id: 'lena-antonov',
      fullName: 'Lena Antonov',
      image: '/assets/mock/teacherPics/lena_antonov.jpg',
      fields: ['Biology'],
      degree: 'Kiev State University',
      about: 'Accomplished biolog.',
      languages: ['de', 'ua'],
      status: "Available",
      availableHours: [
        {
          date: '2024-10-06',
          hours: [
            { time: '09:00', available: true },
            { time: '10:00', available: false },
            { time: '11:00', available: true },
            { time: '12:00', available: true },
          ]
        },
        {
          date: '2024-10-13',
          hours: [
            { time: '12:00', available: true },
            { time: '13:00', available: false },
            { time: '14:00', available: true },
            { time: '15:00', available: true },
          ]
        }
      ]
    }
  ];
