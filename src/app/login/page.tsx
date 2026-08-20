import React from 'react';
import { CinematicLoginExperience } from '@/components/auth/CinematicLoginExperience';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In — YEVIA',
  description: 'Log in to your YEVIA Super-App account.',
};

export default function LoginPage() {
  return <CinematicLoginExperience initialMode="login" />;
}
