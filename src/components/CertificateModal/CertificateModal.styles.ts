import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const scaleUp = keyframes`
  from {
    opacity: 0;
    transform: scale(0.95) translateY(12px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
`;

export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  background-color: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  animation: ${fadeIn} 0.2s ease-out;
`;

export const ModalContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 860px;
  max-height: 90vh;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.surfaceBorder};
  border-radius: 18px;
  box-shadow: ${({ theme }) => theme.colors.shadowHover};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: ${scaleUp} 0.25s ease-out;
`;

export const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px;
  background-color: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.surfaceBorder};
  gap: 16px;
`;

export const ModalTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.jetbrains};
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
`;

export const CloseIconButton = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background-color: ${({ theme }) => theme.colors.codeBg};
  border: 1px solid ${({ theme }) => theme.colors.surfaceBorder};
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const ModalContent = styled.div`
  padding: 24px;
  overflow-y: auto;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 28px;
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

export const CertificateImagePreview = styled.img`
  width: 100%;
  height: auto;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.surfaceBorder};
  box-shadow: ${({ theme }) => theme.colors.shadowSm};
  object-fit: contain;
`;

export const InfoSide = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const MetaBadgeGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px;
  border-radius: 12px;
  background-color: ${({ theme }) => theme.colors.codeBg};
  border: 1px solid ${({ theme }) => theme.colors.surfaceBorder};
`;

export const MetaItem = styled.div`
  font-family: ${({ theme }) => theme.fonts.arial};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};

  strong {
    font-family: ${({ theme }) => theme.fonts.jetbrains};
    color: ${({ theme }) => theme.colors.primary};
    margin-right: 6px;
  }
`;

export const DescriptionText = styled.p`
  font-family: ${({ theme }) => theme.fonts.arial};
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const CredentialButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 10px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: #ffffff;
  font-family: ${({ theme }) => theme.fonts.jetbrains};
  font-size: 13px;
  font-weight: 700;
  transition: background-color 0.2s ease;
  width: fit-content;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryHover};
  }
`;