import React from 'react';
import { RequestTrackingView } from '@/components/requests/RequestTrackingView';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function RequestsPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      <Link
        href="/"
        className="inline-flex items-center space-x-2 text-xs font-semibold text-yevia-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Search & Explore</span>
      </Link>

      <RequestTrackingView />
    </div>
  );
}
