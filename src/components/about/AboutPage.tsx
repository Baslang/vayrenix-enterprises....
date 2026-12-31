import { AboutNarrativeSections } from './AboutNarrativeSections';
import { AboutEnterpriseAndValues } from './AboutEnterpriseAndValues';

interface AboutPageProps {
  onDiscoverServices: () => void;
  onOpenInquiry: (topic?: string, title?: string) => void;
}

export function AboutPage({ onDiscoverServices, onOpenInquiry }: AboutPageProps) {
  return (
    <>
      <AboutNarrativeSections onDiscoverServices={onDiscoverServices} />
      <AboutEnterpriseAndValues onOpenInquiry={onOpenInquiry} />
    </>
  );
}
