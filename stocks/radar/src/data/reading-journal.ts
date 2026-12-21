import { bookCovers } from './book-covers';
import { currentlyReading } from './currently-reading';
import { books } from './references';
import { featuredReadingUpdate, featuredBookVote, publishedVideos } from './videos.mjs';

const print = currentlyReading.find(book => book.activity === 'Reading');
const audio = currentlyReading.find(book => book.activity === 'Listening');
if (!print || !audio || !featuredReadingUpdate?.reading || !featuredBookVote) {
  throw new Error('The reading journal needs current books, a verified reading update and the original vote.');
}

export const edition = {
  title: 'The Way of Kings',
  name: 'Tor hardcover',
  pages: 1008,
  url: 'https://us.macmillan.com/books/9780765326355/thewayofkings/',
};
const { book, page } = featuredReadingUpdate.reading;
if (print.title !== book || edition.title !== book || page < 1 || page > edition.pages) {
  throw new Error('Check the featured video, current book and reference edition before publishing progress.');
}
export const reading = { ...print, page, percent: Math.round(100 * page / edition.pages) };
export const listening = audio;
export const updateUrl = featuredReadingUpdate.publications[0].url;
const voteUrl = featuredBookVote.publications.find(post => post.platform === 'YouTube')!.url;
const pollChoices = ['The Name of the Wind', 'The Last Wish', 'The Way of Kings'];
const firstUpdate = publishedVideos.find(video => video.id === 'way-of-kings-page-295')?.reading;
if (!firstUpdate) throw new Error('The December 9 journal entry needs its original reading update.');

// Dates mark updates to the site. They are not start dates or video upload dates.
export const entries = [
  {
    date: '2026-12-09',
    title: 'Page ' + firstUpdate.page + ' · ' + firstUpdate.book,
    note: 'The little details are worth slowing down for. I’m turning the pages to see how they fit into the world Sanderson is building.',
  },
  {
    date: '2026-12-02',
    title: 'You picked The Way of Kings',
    note: 'The votes are in. You picked Brandon Sanderson’s The Way of Kings for my next fantasy read.',
    link: { text: 'About the book', href: 'https://www.brandonsanderson.com/pages/wok' },
  },
  {
    date: '2026-11-10',
    title: 'Three books, one vote',
    note: 'I asked you to choose between The Name of the Wind, The Last Wish and The Way of Kings.',
    link: { text: 'Watch the original vote', href: voteUrl },
  },
];

const frontRow = [...currentlyReading.map(item => item.title), ...pollChoices, 'Dune Messiah'];
const byTitle = new Map(books.map(item => [item.title, item]));
// Keep the catalogue and the active pair in sync, including unlisted audiobooks.
export const shelf = [...new Set([...frontRow, ...byTitle.keys()])].map(title => {
  const current = currentlyReading.find(item => item.title === title);
  const reference = byTitle.get(title);
  if (!current && !reference) throw new Error('Missing shelf reference for ' + title);
  return {
    title,
    cover: bookCovers[title],
    author: current?.author ?? reference!.author,
    category: current?.category ?? reference!.category,
    context: current?.note ?? reference!.context,
    url: current?.officialUrl ?? reference!.url,
    activity: current?.activity,
    video: book === title ? { href: updateUrl, text: 'Watch the update' }
      : pollChoices.includes(title) ? { href: voteUrl, text: 'Watch the original vote' } : undefined,
  };
});
