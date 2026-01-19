export const Fruits = [
  {
    id: 0,
    name: 'All Fruits',
    children: [
      {
        id: 1,
        name: 'Citrus',
        children: [
          {
            id: 4,
            name: 'Lemon',
          },
          {
            id: 5,
            name: 'Lime',
          },
          {
            id: 6,
            name: 'Orange',
            children: [
              {
                id: 8,
                name: 'Blood Orange',
              },
              {
                id: 9,
                name: 'Navel Orange',
              },
              {
                id: 10,
                name: 'Mandarin Orange',
                children: [{ id: 17, name: 'Mandarin Orange fine' }],
              },
            ],
          },
        ],
      },
      {
        id: 2,
        name: 'Berries',
        children: [
          {
            id: 7,
            name: 'Strawberry',
          },
          {
            id: 11,
            name: 'Blueberry',
          },
          {
            id: 12,
            name: 'Raspberry',
          },
        ],
      },
      {
        id: 3,
        name: 'Apple',
        children: [
          {
            id: 13,
            name: 'Granny Smith',
          },
          {
            id: 14,
            name: 'Fuji',
          },
          {
            id: 15,
            name: 'Gala',
          },
        ],
      },
      {
        id: 16,
        name: 'Banana',
      },
    ],
  },
];
