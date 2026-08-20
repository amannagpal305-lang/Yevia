'use client';

import React from 'react';
import { CatalogItem } from '@/lib/catalog/types';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context/AppContext';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface ServiceBookingActionProps {
  item: CatalogItem;
  variant?: 'primary' | 'secondary' | 'compact';
}

export const ServiceBookingAction: React.FC<ServiceBookingActionProps> = ({
  item,
  variant = 'primary',
}) => {
  const router = useRouter();
  const { setBookingModalItem } = useApp();

  const handleBookService = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setBookingModalItem(item);
    const queryParams = new URLSearchParams({
      itemId: item.id || 'svc',
      name: item.name || 'Service',
      price: String(item.price || 500),
      category: item.category || 'home-services',
      image: item.images?.[0] || '',
    });
    router.push(`/checkout?${queryParams.toString()}`);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      type="button"
      onClick={handleBookService}
      className={`w-full ${
        variant === 'compact' ? 'py-2 px-3 text-xs' : 'py-3 px-4 text-xs'
      } rounded-xl bg-white text-black font-black hover:bg-zinc-100 transition-all flex items-center justify-center space-x-2 shadow-[0_4px_20px_rgba(255,255,255,0.25)] group cursor-pointer border border-white`}
    >
      <Sparkles className="w-3.5 h-3.5 text-yevia-gold transition-transform group-hover:rotate-12" />
      <span>Book Service</span>
      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
    </motion.button>
  );
};
