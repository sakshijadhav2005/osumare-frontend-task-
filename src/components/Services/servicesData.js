import {
  ChartIcon,
  CursorIcon,
  SocialIcon,
  ContentIcon,
  WebIcon,
  InsightsIcon,
  BulbIcon,
  VideoIcon,
} from './icons';

// Text copied from the Figma design. Kept as data so the cards are
// rendered from one list instead of repeating the same markup 8 times.
const services = [
  {
    title: 'Automotive SEO',
    text: 'Drive Your Success with Automotive SEO: Ignite Online Visibility and Outrace the Competition. Accelerate Your Business Growth Today',
    Icon: ChartIcon,
  },
  {
    title: 'PPC Precision',
    text: 'Maximize visibility and drive quality traffic with meticulously targeted Pay-Per-Click campaigns.',
    Icon: CursorIcon,
  },
  {
    title: 'Social Acceleration',
    text: "Engage and influence your audience across social media platforms, amplifying your brand's presence and connection.",
    Icon: SocialIcon,
  },
  {
    title: 'Content Excellence',
    text: 'Craft compelling, automotive-specific content that resonates with enthusiasts and drives engagement.',
    Icon: ContentIcon,
  },
  {
    title: 'Web Design',
    text: 'Transform visitors into customers with high-performance websites designed for seamless user experiences and increased conversions.',
    Icon: WebIcon,
  },
  {
    title: 'Data-Driven Insights',
    text: 'Leverage data to refine your strategies, making informed decisions that drive revenue growth.',
    Icon: InsightsIcon,
  },
  {
    title: 'End-to-End Solutions',
    text: 'From initial awareness to post-purchase loyalty, we offer full-funnel solutions that guide customers through every step of their journey.',
    Icon: BulbIcon,
  },
  {
    title: 'Video marketing',
    text: 'Unleash the Power of Video Marketing: Captivate, Engage, and Elevate Your Brand with Compelling Visual Stories.',
    Icon: VideoIcon,
  },
];

export default services;
