/**
 * Outcomes Data for Service Outcomes Section (/service/branddesign)
 */

export interface OutcomeItem {
  id: string;
  title: string;
  pills: string[];
  image: string;
}

// Toggle to true once images are dropped into /public/images/outcomes/
export const HAS_OUTCOMES_IMAGES = false;

export const OUTCOMES_DATA: OutcomeItem[] = [
  {
    id: 'brand-visibility',
    title: 'Brand visibility',
    pills: ['Reach', 'Exposure', 'Recall'],
    image: '/card-icon/brand-visibility.jpg',
  },
  {
    id: 'audience-engagement',
    title: 'Audience engagement',
    pills: ['Clicks', 'Engagement', 'Enquiries'],
    image: '/card-icon/audience-engagement.png',
  },
  {
    id: 'business-growth',
    title: 'Business growth',
    pills: ['Leads', 'Sales', 'Revenue'],
    image: '/card-icon/business-growth.png',
  },
  {
    id: 'market-presence',
    title: 'Market presence',
    pills: ['Territories', 'Platforms', 'Audiences'],
    image: '/card-icon/market-presence.png',
  },
  {
    id: 'customer-acquisition',
    title: 'Customer acquisition',
    pills: ['Discovery', 'Conversion', 'Retention'],
    image: '/card-icon/customer-acquisition.png',
  },
  {
    id: 'brand-credibility',
    title: 'Brand credibility',
    pills: ['Authority', 'Recognition', 'Trust'],
    image: '/card-icon/brand-credibility.png',
  },
];

export default OUTCOMES_DATA;
