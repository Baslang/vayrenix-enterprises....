import { ServicesHeroAndOverview } from './ServicesHeroAndOverview';
import { ServiceShowcaseSections } from './ServiceShowcaseSections';
import { ServicesProcessAndCta } from './ServicesProcessAndCta';

interface ServicesPageProps {
  onOpenInquiry: (topic?: string, title?: string) => void;
}

export function ServicesPage({ onOpenInquiry }: ServicesPageProps) {
  return (
    <>
      <ServicesHeroAndOverview onOpenInquiry={onOpenInquiry} />
      <ServiceShowcaseSections onOpenInquiry={onOpenInquiry} />
      <ServicesProcessAndCta onOpenInquiry={onOpenInquiry} />
    </>
  );
}
