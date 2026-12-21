import { bookCovers, type BookCover } from './book-covers';

type ReadingBook = {
  title: string;
  author: string;
  activity: 'Reading' | 'Listening';
  category: string;
  note: string;
  tag?: string;
  officialUrl: string;
  cover?: BookCover;
  coverCredit?: string;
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
    cover: bookCovers['The Way of Kings'],
    coverCredit: 'Cover art by Michael Whelan',
  },
  {
    title: 'Morning Star',
    author: 'Pierce Brown',
    activity: 'Listening',
    category: 'Science fiction',
    note: "I'm listening to the third book in the Red Rising series.",
    tag: 'Audiobook',
    cover: bookCovers['Morning Star'],
    coverCredit: 'Del Rey paperback cover',
    officialUrl: 'https://www.penguinrandomhouse.com/books/221584/morning-star-by-pierce-brown/paperback/',
  },
];
