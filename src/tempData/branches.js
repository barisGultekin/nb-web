export const branches = {
    Waller: {
        id: 1,
        open: true,
        name: "Main Branch",
        address: "Waller Heerstraße 1-3, 28217 Bremen, Germany",
        phoneNumber: "+49 1514 5968383",
        contactPerson: {
            name: "Merve Kaya",
            url: "assets/mock/teacherPics/merve_kaya.jpg",
        },
        dates: [
            {
                date: '2024-10-10',
                hours: [
                    { time: '12:00', available: true },
                    { time: '13:00', available: true },
                    { time: '14:00', available: false },
                    { time: '15:00', available: true },
                    { time: '16:00', available: false },
                    { time: '17:00', available: true },
                ],
            },
            {
                date: '2024-10-11',
                hours: [
                    { time: '12:00', available: true },
                    { time: '13:00', available: true },
                    { time: '14:00', available: true },
                    { time: '15:00', available: false },
                    { time: '16:00', available: true },
                    { time: '17:00', available: true },
                ],
            },
        ],
    },
    Duisburg: {
        id: 2,
        open: false,
        name: "Second Branch",
        address: "",
        phoneNumber: "",
        dates: [],
    },
    Other: {
        id: 3,
        open: false,
        name: "Third Branch",
        address: "",
        phoneNumber: "",
        dates: [],
    },
};