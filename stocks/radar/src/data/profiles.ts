// Owner-confirmed public destinations. Keep personal and consulting identities distinct.
// Creator Page only; Jacob's personal Facebook profile is intentionally separate.
export const facebookPage = { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61596047859545' } as const;
export const xProfile = { name: 'X', url: 'https://x.com/ItsJSol' } as const;
export const channels = [
  { id: 'youtube', name: 'YouTube', identity: '@MrJakecuzzi', url: 'https://www.youtube.com/@MrJakecuzzi', action: 'Visit YouTube' },
  { id: 'instagram', name: 'Instagram', identity: '@jakejustjacob', url: 'https://www.instagram.com/jakejustjacob/', action: 'View Instagram' },
  { id: 'tiktok', name: 'TikTok', identity: '@mrjakecuzzi', url: 'https://www.tiktok.com/@mrjakecuzzi', action: 'View TikTok' },
  { id: 'twitch', name: 'Twitch', identity: 'jakecuzzi', url: 'https://www.twitch.tv/jakecuzzi', action: 'Visit Twitch' },
  { id: 'threads', name: 'Threads', identity: '@jakejustjacob', url: 'https://www.threads.com/@jakejustjacob', action: 'View Threads' },
  { id: 'goodreads', name: 'Goodreads', identity: 'Books & reviews', url: 'https://www.goodreads.com/user/show/109460896-jacob', action: 'View Goodreads' },
  { id: 'substack', name: 'Substack', identity: 'Jsol\u2019s Space', url: 'https://idolorthoughts.substack.com/', action: 'Read on Substack' },
] as const;
export const linkedIn = { name: 'LinkedIn', url: 'https://www.linkedin.com/in/jacob-idolor/' };
export const consultingProfiles = [
  { name: 'Upwork', url: 'https://www.upwork.com/freelancers/~01970b1d2f8e96b33f' },
  { name: 'Guru', url: 'https://www.guru.com/freelancers/jacob-idolor' },
] as const;
