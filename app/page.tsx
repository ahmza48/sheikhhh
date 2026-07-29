import type { Metadata } from 'next';
import GalleryPreview from './components/home/GalleryPreview';
import HomeHero from './components/home/HomeHero';
import NikahCards from './components/home/NikahCards';
import StatsBar from './components/home/StatsBar';
import TestimonialsPreview from './components/home/TestimonialsPreview';
import HowItWorks from './components/HowItWorks';
import Scripture from './components/Scripture';
import Services from './components/Services';

export const metadata: Metadata = {
  title:
    'Nikah Celebrant Sydney | Islamic & Legal Marriage — Qazi Marriage Celebrant',
  alternates: { canonical: '/' },
};

export default function Page() {
  return (
    <>
      <HomeHero />
      <StatsBar />
      <NikahCards />
      <Services />
      <HowItWorks />
      <GalleryPreview />
      <Scripture />
      <TestimonialsPreview />
    </>
  );
}
