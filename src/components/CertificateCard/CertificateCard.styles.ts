import styled from '@emotion/styled';

export const CardWrapper = styled('button', {
  shouldForwardProp: (prop) => prop !== 'rotationDegree',
})<{ rotationDegree: number }>`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  background: transparent;
  cursor: pointer;
  text-align: center;
  transform: rotate(${({ rotationDegree }) => rotationDegree}deg);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
  outline: none;

  &:hover,
  &:focus-visible {
    transform: rotate(0deg) translateY(-8px) scale(1.02);
    z-index: 5;

    .certificate-frame {
      border-color: ${({ theme }) => theme.colors.primary};
      box-shadow: ${({ theme }) => theme.colors.shadowHover}, 0 0 20px ${({ theme }) => theme.colors.primaryGlow};
    }

    .certificate-title {
      color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

export const FrameBox = styled.div`
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.surfaceBorder};
  box-shadow: ${({ theme }) => theme.colors.shadow};
  padding: 8px;
  overflow: hidden;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const CertificateImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
`;

export const CardMetaWrapper = styled.div`
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const CertificateTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.jetbrains};
  font-size: 15px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  transition: color 0.2s ease;
`;

export const CertificateIssuerBadge = styled.span`
  font-family: ${({ theme }) => theme.fonts.arial};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
`;