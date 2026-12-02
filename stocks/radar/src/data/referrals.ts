// Publish only owner-confirmed destinations with verified program eligibility.
// Keep the disclosure next to each link. Never add tracking parameters here.
export interface ReferralLink {
  id: string;
  name: string;
  category: 'Personal referral' | 'Affiliate link' | 'Paid partnership';
  url: string;
  description: string;
  disclosure: string;
  action: string;
  linkNote?: string;
}

export const referralLinks: ReferralLink[] = [
  {
    id: 'hsa-store',
    name: 'HSA Store',
    category: 'Personal referral',
    url: 'https://bit.ly/4fbaglj',
    description: 'Shop HSA Store through my personal referral link. Check the store for current product eligibility and program terms before purchasing.',
    disclosure: 'Referral disclosure: I may receive HSA Store loyalty points from qualifying purchases made through this link.',
    action: 'Visit HSA Store',
    linkNote: 'Opens HSA Store in a new tab via a shortened referral link.',
  },
  {
    id: 'whoop',
    name: 'WHOOP',
    category: 'Personal referral',
    url: 'https://join.whoop.com/EA0BF43A',
    description: 'Eligible new members can get one month free when they join WHOOP through my link. Check WHOOP for current device and membership terms before signing up.',
    disclosure: 'Referral disclosure: I may receive one month of WHOOP membership credit for a qualifying signup.',
    action: 'Join WHOOP',
  },
];
