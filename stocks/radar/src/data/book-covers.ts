// Local editorial thumbnails. The ISBN identifies the pictured edition.
// Penguin Random House serves its front covers at images.penguinrandomhouse.com/cover/{isbn}.
// Other sources are recorded beside their entries below.
function jacket(slug: string, isbn: string, width: number, height: number) {
  return { src: '/images/books/' + slug + '.webp', isbn, width, height };
}

export type BookCover = ReturnType<typeof jacket>;
export const bookCovers: Readonly<Record<string, BookCover | undefined>> = {
  'Breaking the Habit of Being Yourself': jacket('breaking-the-habit-of-being-yourself', '9781401938093', 306, 450),
  'Dune Messiah': jacket('dune-messiah', '9780593548448', 298, 450),
  'Eragon': jacket('eragon', '9780375826696', 299, 450),
  'Golden Son': jacket('golden-son', '9780345539823', 299, 450),
  'Man’s Search for Meaning': jacket('mans-search-for-meaning', '9780807018835', 291, 450),
  'Mastery': jacket('mastery', '9780143124177', 316, 450),
  'Morning Star': jacket('morning-star', '9780345539861', 304, 450),
  'Red Rising': jacket('red-rising', '9780345539809', 299, 450),
  'The 48 Laws of Power': jacket('the-48-laws-of-power', '9780670881468', 320, 450),
  'The Art of Seduction': jacket('the-art-of-seduction', '9780142001196', 316, 450),
  'The Dungeon Anarchist’s Cookbook': jacket('the-dungeon-anarchists-cookbook', '9780593820285', 298, 450),
  'The Gate of the Feral Gods': jacket('the-gate-of-the-feral-gods', '9798217287192', 298, 450),
  'The Hitchhiker’s Guide to the Galaxy': jacket('the-hitchhikers-guide-to-the-galaxy', '9780345418913', 300, 450),
  // https://www.hachettebookgroup.com/wp-content/uploads/2026/11/9780316452465.jpg?w=429
  'The Last Wish': jacket('the-last-wish', '9780316452465', 320, 477),
  'The Law of the Sublime': jacket('the-law-of-the-sublime', '9781984881045', 296, 450),
  'The Name of the Wind': jacket('the-name-of-the-wind', '9780756413712', 298, 450),
  // https://www.hachette.co.uk/wp-content/uploads/2024/07/hbg-title-the-power-of-now-3-36.jpg?w=420
  'The Power of Now': jacket('the-power-of-now', '9781399743303', 320, 514),
  // https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781582701707/the-secret-9781582701707_lg.jpg
  'The Secret': jacket('the-secret', '9781582701707', 310, 400),
  // https://us.macmillan.com/books/9780765326355/thewayofkings/
  'The Way of Kings': jacket('the-way-of-kings', '9780765326355', 320, 483),
  // https://www.hachettebookgroup.com/wp-content/uploads/2018/12/97803161601791.jpg?w=423
  'Twilight': jacket('twilight', '9780316160179', 320, 483),
};
