import React from 'react';
import type { CertificateItem } from '../../data/certificates';
import { useLanguage } from '../../contexts/useLanguage';
import {
  CardMetaWrapper,
  CardWrapper,
  CertificateImage,
  CertificateIssuerBadge,
  CertificateTitle,
  FrameBox,
} from './CertificateCard.styles';

interface CertificateCardProps {
  certificate: CertificateItem;
  index: number;
  onOpenModal: (cert: CertificateItem) => void;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certificate,
  index,
  onOpenModal,
}) => {
  const { t } = useLanguage();
  
  // Alterna a rotação: -1.8deg para índices pares e +1.8deg para ímpares
  const rotationDegree = index % 2 === 0 ? -1.8 : 1.8;
  const certTranslation = (t.certificates as Record<string, any>)?.[certificate.id];
  const altText = certTranslation?.alt || certificate.title;

  return (
    <CardWrapper
      type="button"
      rotationDegree={rotationDegree}
      onClick={() => onOpenModal(certificate)}
      aria-label={`Ver detalhes do certificado: ${certificate.title}`}
    >
      <FrameBox className="certificate-frame">
        <CertificateImage
          src={certificate.image}
          alt={altText}
          loading="lazy"
          onError={(e) => {
            // Fallback caso a imagem não exista
            (e.currentTarget as HTMLImageElement).src =
              'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" viewBox="0 0 400 250"><rect width="100%" height="100%" fill="%2316161C"/><text x="50%" y="50%" fill="%23A1A1AA" font-family="monospace" font-size="14" text-anchor="middle">Certificado</text></svg>';
          }}
        />
      </FrameBox>

      <CardMetaWrapper>
        <CertificateTitle className="certificate-title">{certificate.title}</CertificateTitle>
        <CertificateIssuerBadge>{certificate.issuer}</CertificateIssuerBadge>
      </CardMetaWrapper>
    </CardWrapper>
  );
};