type ReadingBook = {
  title: string;
  author: string;
  activity: 'Reading' | 'Listening';
  category: string;
  note: string;
  tag?: string;
  officialUrl: string;
  cover?: { src: string; width: number; height: number; credit: string };
};

export const currentlyReading: readonly ReadingBook[] = [
  {
    title: 'The Way of Kings',
    author: 'Brandon Sanderson',
    activity: 'Reading',
    category: 'Fantasy',
    note: "You picked this one in my fantasy book poll, so it's my current read.",
    tag: 'Audience pick',
    officialUrl: 'https://www.brandonsanderson.com/pages/wok',
    // Tor Books hardcover, ISBN 9780765326355; publisher-sourced editorial thumbnail.
    cover: {
      src: '/images/books/the-way-of-kings.webp',
      width: 320,
      height: 483,
      credit: 'Cover art by Michael Whelan',
    },
  },
  {
    title: 'Morning Star',
    author: 'Pierce Brown',
    activity: 'Listening',
    category: 'Science fiction',
    note: "I'm listening to the third book in the Red Rising series.",
    tag: 'Audiobook',
    officialUrl: 'https://www.penguinrandomhouse.com/books/221584/morning-star-by-pierce-brown/paperback/',
  },
];
