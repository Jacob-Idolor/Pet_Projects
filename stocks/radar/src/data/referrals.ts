// Publish only owner-confirmed destinations with verified program eligibility.
// Keep the disclosure next to each link. Never add tracking parameters here.
export interface ReferralLink {
  id: string;
  name: string;
  category: 'Personal referral' | 'Affiliate link' | 'Paid partnership' | 'Discount offer';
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
  {
    id: 'whoop-advanced-labs',
    name: 'WHOOP Advanced Labs',
    category: 'Personal referral',
    url: 'https://shop.whoop.com/advanced-labs/panels?referral=DC6F86D4FC',
    description: 'Eligible customers can get a free Basic Health Panel or $69 off another test through my link. Check the offer and eligibility at WHOOP before ordering.',
    disclosure: 'Referral disclosure: I may receive a benefit if you redeem this personal referral.',
    action: 'View WHOOP Advanced Labs',
  },
  {
    id: 'brick',
    name: 'Brick',
    category: 'Discount offer',
    url: 'https://www.getbrick.app/Referral73520',
    description: 'Brick is a physical device I use to block distracting apps. This link advertises 10% off eligible purchases. Check the discount at checkout.',
    disclosure: 'This link carries a referral code. Who receives any referral credit has not been verified.',
    action: 'Check Brick offer',
  },
];
