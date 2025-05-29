export async function getIncidentMedia() {
    return [
      {
        id: 1,
        type: 'image',
        title: 'Near Miss in Hallway',
        timestamp: '2025-05-08 14:35',
        url: '/media/hallway.jpg',

      },
      {
        id: 2,
        type: 'image',
        title: 'Fall in Bathroom',
        timestamp: '2025-05-07 10:20',
        url: '/media/bathroom_fall.png',
      },
      {
        id: 3,
        type: 'image',
        title: 'Wet Floor Near Kitchen',
        timestamp: '2025-05-06 16:00',
        url: '/media/kitchen_wetfloor.jpg',
      },
      {
        id: 4,
        type: 'image',
        title: 'Clutter in Living Room',
        timestamp: '2025-05-05 09:15',
        url: '/media/living_room.jpg',
      },
      {
        id: 5,
        type: 'video',
        title: 'Fall Incident At Indoor',
        timestamp: '2025-05-03 12:00',
        url:'/media/fall_atindoor.mp4'
      },
    ];
  }