export const currentlyReading = [
  {
    title: 'The Way of Kings',
    author: 'Brandon Sanderson',
    note: "You picked this one in my fantasy book poll, so it's my current read.",
    tag: 'Audience pick',
    officialUrl: 'https://www.brandonsanderson.com/pages/wok',
  },
] satisfies readonly {
  title: string;
  author: string;
  note: string;
  tag?: string;
  officialUrl: string;
}[];
