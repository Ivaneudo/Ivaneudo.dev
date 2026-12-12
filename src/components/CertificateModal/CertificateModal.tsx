import React, { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { CertificateItem } from '../../data/certificates';
import { useLanguage } from '../../contexts/useLanguage';
import {
  CertificateImagePreview,
  CloseIconButton,
  CredentialButton,
  DescriptionText,
  InfoSide,
  MetaBadgeGroup,
  MetaItem,
  ModalBackdrop,
  ModalContainer,
  ModalContent,
  ModalHeader,
  ModalTitle,
} from './CertificateModal.styles';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  certificate,
  onClose,
}) => {
  const { t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (certificate) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  const translation = (t.certificates as Record<string, any>)?.[certificate.id];
  const summary = translation?.summary || '';
  const altText = translation?.alt || certificate.title;

  return (
    <ModalBackdrop onClick={onClose} role="dialog" aria-modal="true">
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <ModalHeader>
          <ModalTitle>{certificate.title}</ModalTitle>
          <CloseIconButton
            type="button"
            onClick={onClose}
            aria-label={t.certificates.closeModal || 'Fechar'}
          >
            <X size={18} />
          </CloseIconButton>
        </ModalHeader>

        <ModalContent>
          <CertificateImagePreview src={certificate.image} alt={altText} />

          <InfoSide>
            <MetaBadgeGroup>
              <MetaItem>
                <strong>{t.certificates.modalIssuer}</strong>
                {certificate.issuer}
              </MetaItem>

              {certificate.hours && (
                <MetaItem>
                  <strong>{t.certificates.modalHours}</strong>
                  {certificate.hours}
                </MetaItem>
              )}

              {certificate.issueDate && (
                <MetaItem>
                  <strong>{t.certificates.modalDate}</strong>
                  {certificate.issueDate}
                </MetaItem>
              )}
            </MetaBadgeGroup>

            {summary && <DescriptionText>{summary}</DescriptionText>}

            {certificate.credentialUrl && (
              <CredentialButton
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={15} />
                {t.certificates.modalLink}
              </CredentialButton>
            )}
          </InfoSide>
        </ModalContent>
      </ModalContainer>
    </ModalBackdrop>
  );
};