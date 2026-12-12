import React, { useState } from 'react';
import { CERTIFICATES_DATA, type CertificateItem } from '../../data/certificates';
import { useLanguage } from '../../contexts/useLanguage';
import { CertificateCard } from '../CertificateCard/CertificateCard';
import { CertificateModal } from '../CertificateModal/CertificateModal';
import {
  CertificatesContainer,
  CertificatesGrid,
  SectionHeadingWrapper,
  SectionTitle,
} from './CertificatesSection.styles';

export const CertificatesSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  return (
    <CertificatesContainer id="certificates">
      <SectionHeadingWrapper>
        <SectionTitle>{t.certificates?.title || 'Certificações'}</SectionTitle>
      </SectionHeadingWrapper>

      <CertificatesGrid>
        {CERTIFICATES_DATA.map((cert, index) => (
          <CertificateCard
            key={cert.id}
            certificate={cert}
            index={index}
            onOpenModal={(item) => setActiveCert(item)}
          />
        ))}
      </CertificatesGrid>

      <CertificateModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </CertificatesContainer>
  );
};