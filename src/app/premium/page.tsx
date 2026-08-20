import SubscriptionPage from '../subscription/page';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'YEVIA Plus & Pro — Premium Membership',
  description: 'Unlock unlimited searches, AI decision intelligence, and priority provider dispatch.',
};

export default function PremiumRoute() {
  return <SubscriptionPage />;
}
