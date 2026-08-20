import React from 'react';
import { CinematicLoginExperience } from '@/components/auth/CinematicLoginExperience';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create Account — YEVIA',
  description: 'Join YEVIA to search, compare, and book everyday services and products.',
};

export default function SignupPage() {
  return <CinematicLoginExperience initialMode="signup" />;
}
