import certificatesJson from './certificates.json';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  hours?: string;
  image: string;
  credentialUrl?: string;
}

export const CERTIFICATES_DATA: CertificateItem[] = certificatesJson as CertificateItem[];