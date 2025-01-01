// mockData.js
export const mockData = {
    branches: {
      Bremen: {
        open: true,
        dates: [
          {
            date: '2024-10-10',
            hours: [
              { time: '12:00', available: true },
              { time: '13:00', available: true },
              { time: '14:00', available: false }, // Busy
              { time: '15:00', available: true },
              { time: '16:00', available: false }, // Busy
              { time: '17:00', available: true },
            ],
          },
          {
            date: '2024-10-11',
            hours: [
              { time: '12:00', available: true },
              { time: '13:00', available: true },
              { time: '14:00', available: true }, // Busy
              { time: '15:00', available: false },
              { time: '16:00', available: true }, // Busy
              { time: '17:00', available: true },
            ],
          },
        ],
      },
      Berlin: {
        open: false,
        dates: [
          {
            date: '2024-10-10',
            hours: [
              { time: '12:00', available: false }, // Busy
              { time: '13:00', available: true },
              { time: '14:00', available: true },
              { time: '15:00', available: true },
              { time: '16:00', available: false }, // Busy
              { time: '17:00', available: true },
            ],
          },
          {
            date: '2024-10-11',
            hours: [
              { time: '12:00', available: true }, // Busy
              { time: '13:00', available: false },
              { time: '14:00', available: false },
              { time: '15:00', available: true },
              { time: '16:00', available: false }, // Busy
              { time: '17:00', available: true },
            ],
          },
        ],
      },
      Duisburg: {
        open: false,
        dates: [], // No available dates since it's not open yet
      },
      // More branches, some open, some not...
    },
  };