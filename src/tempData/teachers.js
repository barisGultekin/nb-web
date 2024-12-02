import getImageUrl from "../utils/getImgUrl"

export const teachers = [
  {
    _id: 'ahmet-yilmaz',
    fullName: 'Ahmet Yılmaz',
    image: getImageUrl("teachers/ahmet_yilmaz.webp"),
    fields: ['Math'],
    status: 'Available',
    availableHours: [
      {
        date: '2024-10-06',
        hours: [
          { time: '12:00', available: true },
          { time: '13:00', available: true },
          { time: '14:00', available: false },
          { time: '15:00', available: true },
        ],
      },
      {
        date: '2024-10-07',
        hours: [
          { time: '10:00', available: true },
          { time: '11:00', available: true },
          { time: '12:00', available: false },
          { time: '13:00', available: true },
        ],
      },
    ],
  },
  {
    _id: 'sarah-schmidt',
    fullName: 'Sarah Schmidt',
    image: getImageUrl("teachers/sarah_schmidt.webp"),
    fields: ['Biology'],
    status: 'Available',
    availableHours: [
      {
        date: '2024-10-06',
        hours: [
          { time: '09:00', available: true },
          { time: '10:00', available: false },
          { time: '11:00', available: true },
          { time: '12:00', available: true },
        ],
      },
      {
        date: '2024-10-08',
        hours: [
          { time: '12:00', available: true },
          { time: '13:00', available: false },
          { time: '14:00', available: true },
          { time: '15:00', available: true },
        ],
      },
    ],
  },
  {
    _id: 'john-perkinson',
    fullName: 'John Perkinson',
    image: getImageUrl("teachers/john_perkinson.webp"),
    fields: ['Physics'],
    status: 'Busy',
    availableHours: [
      {
        date: '2024-10-06',
        hours: [
          { time: '12:00', available: false },
          { time: '13:00', available: false },
          { time: '14:00', available: false },
          { time: '15:00', available: false },
        ],
      },
      {
        date: '2024-10-09',
        hours: [
          { time: '10:00', available: true },
          { time: '11:00', available: true },
          { time: '12:00', available: false },
          { time: '13:00', available: true },
        ],
      },
    ],
  },
  {
    _id: 'merve-kaya',
    fullName: 'Merve Kaya',
    image: getImageUrl("teachers/merve_kaya.webp"),
    fields: ['Chemistry'],
    status: 'Available',
    availableHours: [
      {
        date: '2024-10-06',
        hours: [
          { time: '09:00', available: true },
          { time: '10:00', available: true },
          { time: '11:00', available: false },
          { time: '12:00', available: true },
        ],
      },
      {
        date: '2024-10-10',
        hours: [
          { time: '10:00', available: true },
          { time: '11:00', available: false },
          { time: '12:00', available: true },
          { time: '13:00', available: true },
        ],
      },
    ],
  },
  {
    _id: 'heinrich-wong',
    fullName: 'Heinrich Wong',
    image: getImageUrl("teachers/heinrich_wong.webp"),
    fields: ['Math', 'Physics'],
    status: 'Available',
    availableHours: [
      {
        date: '2024-10-06',
        hours: [
          { time: '08:00', available: true },
          { time: '09:00', available: false },
          { time: '10:00', available: true },
          { time: '11:00', available: true },
        ],
      },
      {
        date: '2024-10-11',
        hours: [
          { time: '11:00', available: true },
          { time: '12:00', available: false },
          { time: '13:00', available: true },
          { time: '14:00', available: true },
        ],
      },
    ],
  },
  {
    _id: 'gizem-beril',
    fullName: 'Gizem Beril',
    image: getImageUrl("teachers/gizem_beril.webp"),
    fields: ['Biology'],
    status: 'Available',
    availableHours: [
      {
        date: '2024-10-07',
        hours: [
          { time: '09:00', available: true },
          { time: '10:00', available: true },
          { time: '11:00', available: false },
          { time: '12:00', available: true },
        ],
      },
      {
        date: '2024-10-12',
        hours: [
          { time: '08:00', available: true },
          { time: '09:00', available: true },
          { time: '10:00', available: false },
          { time: '11:00', available: true },
        ],
      },
    ],
  },
  {
    _id: 'lena-antonov',
    fullName: 'Lena Antonov',
    image: getImageUrl("teachers/lena_antonov.webp"),
    fields: ['Biology'],
    status: 'Available',
    availableHours: [
      {
        date: '2024-10-06',
        hours: [
          { time: '09:00', available: true },
          { time: '10:00', available: false },
          { time: '11:00', available: true },
          { time: '12:00', available: true },
        ],
      },
      {
        date: '2024-10-13',
        hours: [
          { time: '12:00', available: true },
          { time: '13:00', available: false },
          { time: '14:00', available: true },
          { time: '15:00', available: true },
        ],
      },
    ],
  },
]
