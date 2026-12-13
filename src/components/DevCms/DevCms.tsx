import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Check,
  FolderPlus,
  Home,
  Save,
  Trash2,
  Type,
  Upload,
  User,
  Wrench,
  X,
} from 'lucide-react';
import ptJson from '../../i18n/pt.json';
import enJson from '../../i18n/en.json';
import esJson from '../../i18n/es.json';
import { PROJECTS_DATA } from '../../data/projects';
import { STACKS_DATA, type StackItem } from '../../data/stacks';
import { CERTIFICATES_DATA } from '../../data/certificates';
import {
  CheckboxLabel,
  CloseButton,
  CustomStackRow,
  DangerOutlineButton,
  DangerSolidButton,
  DeleteConfirmActions,
  DeleteConfirmBox,
  DeleteConfirmText,
  DevBadge,
  ErrorBanner,
  FieldGroupGrid,
  FieldWrapper,
  FileInputLabel,
  FloatingDevButton,
  HiddenFileInput,
  ImageUploadBox,
  Input,
  Label,
  LangCard,
  LangCardHeader,
  LangGrid,
  ModalBackdrop,
  ModalBody,
  ModalDialog,
  ModalFooter,
  ModalFooterRight,
  ModalHeader,
  ModalTitle,
  PreviewThumb,
  PrimarySubmitButton,
  SecondaryButton,
  SectorTabButton,
  SectorTabsBar,
  Select,
  StackChip,
  StacksPickerGrid,
  Textarea,
  ToastCloseButton,
  ToastContainer,
  ToastIconBadge,
  ToastMessage,
} from './DevCms.styles';

type SectorType = 'project' | 'certificates' | 'home' | 'projectsTitle' | 'about';
type LangKey = 'pt' | 'en' | 'es';

const CUSTOM_STACKS_STORAGE_KEY = '@ivaneudo-portfolio:dev-cms-stacks';

const AVAILABLE_STACKS: StackItem[] = [
  { id: 'react', alt: 'React', src: 'https://skillicons.dev/icons?i=react' },
  { id: 'ts', alt: 'TypeScript', src: 'https://skillicons.dev/icons?i=ts' },
  { id: 'emotion', alt: 'Emotion', src: 'https://skillicons.dev/icons?i=emotion' },
  {
    id: 'quarkus',
    alt: 'Quarkus',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/quarkus/quarkus-original.svg',
  },
  { id: 'spring', alt: 'Spring Boot', src: 'https://skillicons.dev/icons?i=spring' },
  { id: 'postgres', alt: 'PostgreSQL', src: 'https://skillicons.dev/icons?i=postgres' },
  { id: 'docker', alt: 'Docker', src: 'https://skillicons.dev/icons?i=docker' },
  { id: 'nextjs', alt: 'Next.js', src: 'https://skillicons.dev/icons?i=nextjs' },
  { id: 'tailwind', alt: 'Tailwind CSS', src: 'https://skillicons.dev/icons?i=tailwind' },
  { id: 'angular', alt: 'Angular', src: 'https://skillicons.dev/icons?i=angular' },
  { id: 'java', alt: 'Java', src: 'https://skillicons.dev/icons?i=java' },
  { id: 'arch', alt: 'Arch Linux', src: 'https://skillicons.dev/icons?i=arch' },
  { id: 'linux', alt: 'Linux', src: 'https://skillicons.dev/icons?i=linux' },
  { id: 'bash', alt: 'Bash', src: 'https://skillicons.dev/icons?i=bash' },
  { id: 'git', alt: 'Git', src: 'https://skillicons.dev/icons?i=git' },
];

const toCamelCaseId = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .map((word, index) =>
      index === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join('');

export const DevCms: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [sector, setSector] = useState<SectorType>('project');
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Estado do setor de Projetos
  const [selectedExistingId, setSelectedExistingId] = useState<string>('__new__');
  const [projectId, setProjectId] = useState('');
  const [idManuallyEdited, setIdManuallyEdited] = useState(false);
  const [projectTitle, setProjectTitle] = useState('');
  const [imagePath, setImagePath] = useState('');
  const [imageUpload, setImageUpload] = useState<{ filename: string; dataUrl: string } | null>(null);
  const [liveUrl, setLiveUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [selectedStacks, setSelectedStacks] = useState<StackItem[]>([]);
  const [customStackId, setCustomStackId] = useState('');
  const [customHistoryStacks, setCustomHistoryStacks] = useState<StackItem[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_STACKS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as StackItem[]) : [];
    } catch {
      return [];
    }
  });
  const [insertAtTop, setInsertAtTop] = useState(true);
  const [projTranslations, setProjTranslations] = useState({
    pt: { alt: '', summary: '' },
    en: { alt: '', summary: '' },
    es: { alt: '', summary: '' },
  });

  // Estado do setor de Certificados
  const [certSelectedId, setCertSelectedId] = useState<string>('__new__');
  const [certId, setCertId] = useState('');
  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certHours, setCertHours] = useState('');
  const [certDate, setCertDate] = useState('');
  const [certImagePath, setCertImagePath] = useState('');
  const [certImageUpload, setCertImageUpload] = useState<{ filename: string; dataUrl: string } | null>(null);
  const [certCredentialUrl, setCertCredentialUrl] = useState('');
  const [certTranslations, setCertTranslations] = useState({
    pt: { alt: '', summary: '' },
    en: { alt: '', summary: '' },
    es: { alt: '', summary: '' },
  });

  const quickStacks = useMemo(() => {
    const stacksMap = new Map<string, StackItem>();

    const registerStack = (stack: StackItem) => {
      const key = stack.id.toLowerCase();
      if (!stacksMap.has(key)) {
        stacksMap.set(key, stack);
      }
    };

    AVAILABLE_STACKS.forEach(registerStack);
    STACKS_DATA.forEach(registerStack);
    PROJECTS_DATA.forEach((project) => {
      (project.stacks ?? []).forEach(registerStack);
    });
    customHistoryStacks.forEach(registerStack);
    selectedStacks.forEach(registerStack);

    return Array.from(stacksMap.values());
  }, [customHistoryStacks, selectedStacks]);

  const [textsState, setTextsState] = useState(() => ({
    pt: JSON.parse(JSON.stringify(ptJson)) as typeof ptJson,
    en: JSON.parse(JSON.stringify(enJson)) as typeof enJson,
    es: JSON.parse(JSON.stringify(esJson)) as typeof esJson,
  }));
  const [activeAboutLang, setActiveAboutLang] = useState<LangKey>('pt');

  useEffect(() => {
    setTextsState({
      pt: JSON.parse(JSON.stringify(ptJson)) as typeof ptJson,
      en: JSON.parse(JSON.stringify(enJson)) as typeof enJson,
      es: JSON.parse(JSON.stringify(esJson)) as typeof esJson,
    });
  }, [ptJson, enJson, esJson]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Handlers de Projetos
  const resetProjectForm = () => {
    setSelectedExistingId('__new__');
    setConfirmDelete(false);
    setProjectId('');
    setIdManuallyEdited(false);
    setProjectTitle('');
    setImagePath('');
    setImageUpload(null);
    setLiveUrl('');
    setGithubUrl('');
    setSelectedStacks([]);
    setInsertAtTop(true);
    setProjTranslations({
      pt: { alt: '', summary: '' },
      en: { alt: '', summary: '' },
      es: { alt: '', summary: '' },
    });
  };

  const handleSelectProjectTarget = (targetId: string) => {
    setErrorMessage(null);
    setConfirmDelete(false);

    if (targetId === '__new__') {
      resetProjectForm();
      return;
    }

    const found = PROJECTS_DATA.find((p) => p.id === targetId);
    if (!found) return;

    setSelectedExistingId(targetId);
    setProjectId(found.id);
    setIdManuallyEdited(true);
    setProjectTitle(found.title);
    setImagePath(found.image || '');
    setImageUpload(null);
    setLiveUrl(found.liveUrl || '');
    setGithubUrl(found.githubUrl || '');
    setSelectedStacks(found.stacks ?? []);

    const ptProj = (textsState.pt.projects as Record<string, any>)?.[found.id];
    const enProj = (textsState.en.projects as Record<string, any>)?.[found.id];
    const esProj = (textsState.es.projects as Record<string, any>)?.[found.id];

    setProjTranslations({
      pt: { alt: ptProj?.alt || '', summary: ptProj?.summary || '' },
      en: { alt: enProj?.alt || '', summary: enProj?.summary || '' },
      es: { alt: esProj?.alt || '', summary: esProj?.summary || '' },
    });
  };

  const handleTitleChange = (val: string) => {
    setProjectTitle(val);
    if (!idManuallyEdited && selectedExistingId === '__new__') {
      setProjectId(toCamelCaseId(val));
    }
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUpload({ filename: file.name, dataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleStack = (stack: StackItem) => {
    const targetKey = stack.id.toLowerCase();
    setSelectedStacks((prev) =>
      prev.some((s) => s.id.toLowerCase() === targetKey)
        ? prev.filter((s) => s.id.toLowerCase() !== targetKey)
        : [...prev, stack]
    );
  };

  const handleAddCustomStack = () => {
    const clean = customStackId.trim().toLowerCase();
    if (!clean) return;

    const existing = quickStacks.find((s) => s.id.toLowerCase() === clean);
    const stackToAdd: StackItem = existing ?? {
      id: clean,
      alt: clean,
      src: `https://skillicons.dev/icons?i=${clean}`,
    };

    if (!selectedStacks.some((s) => s.id.toLowerCase() === clean)) {
      setSelectedStacks((prev) => [...prev, stackToAdd]);
    }

    if (!existing) {
      setCustomHistoryStacks((prev) => {
        if (prev.some((s) => s.id.toLowerCase() === clean)) return prev;
        const updated = [...prev, stackToAdd];
        try {
          localStorage.setItem(CUSTOM_STACKS_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignora erro de quota
        }
        return updated;
      });
    }

    setCustomStackId('');
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!projectId.trim() || !projectTitle.trim()) {
      setErrorMessage('Preencha o ID e o Título do projeto.');
      return;
    }

    const langs: LangKey[] = ['pt', 'en', 'es'];
    for (const lang of langs) {
      if (!projTranslations[lang].alt.trim() || !projTranslations[lang].summary.trim()) {
        setErrorMessage(`Preencha os campos "alt" e "descrição" em ${lang.toUpperCase()}.`);
        return;
      }
    }

    setSaving(true);
    try {
      const response = await fetch('/__dev-cms/project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: projectId,
          title: projectTitle,
          imagePath,
          imageUpload: imageUpload ?? undefined,
          liveUrl,
          githubUrl,
          stacks: selectedStacks,
          insertAtTop,
          translations: projTranslations,
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Erro ao salvar projeto.');

      const isNew = selectedExistingId === '__new__';
      if (isNew) {
        resetProjectForm();
      }
      setConfirmDelete(false);
      setIsOpen(false);
      setToastMessage(
        isNew ? 'Projeto adicionado e salvo com sucesso!' : 'Alterações do projeto salvas!'
      );
    } catch (err) {
      setErrorMessage(String(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async () => {
    if (selectedExistingId === '__new__') return;

    setErrorMessage(null);
    setSaving(true);

    try {
      const response = await fetch('/__dev-cms/delete-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: selectedExistingId }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Erro ao excluir projeto.');

      const deletedTitle = projectTitle || selectedExistingId;
      resetProjectForm();
      setIsOpen(false);
      setToastMessage(`Projeto "${deletedTitle}" excluído com sucesso!`);
    } catch (err) {
      setErrorMessage(String(err));
    } finally {
      setSaving(false);
    }
  };

  // Handlers de Certificados
  const resetCertForm = () => {
    setCertSelectedId('__new__');
    setConfirmDelete(false);
    setCertId('');
    setCertTitle('');
    setCertIssuer('');
    setCertHours('');
    setCertDate('');
    setCertImagePath('');
    setCertImageUpload(null);
    setCertCredentialUrl('');
    setCertTranslations({
      pt: { alt: '', summary: '' },
      en: { alt: '', summary: '' },
      es: { alt: '', summary: '' },
    });
  };

  const handleSelectCertTarget = (targetId: string) => {
    setErrorMessage(null);
    setConfirmDelete(false);

    if (targetId === '__new__') {
      resetCertForm();
      return;
    }

    const found = CERTIFICATES_DATA.find((c) => c.id === targetId);
    if (!found) return;

    setCertSelectedId(targetId);
    setCertId(found.id);
    setCertTitle(found.title);
    setCertIssuer(found.issuer);
    setCertHours(found.hours || '');
    setCertDate(found.issueDate || '');
    setCertImagePath(found.image || '');
    setCertImageUpload(null);
    setCertCredentialUrl(found.credentialUrl || '');

    const ptCert = (textsState.pt.certificates as Record<string, any>)?.[found.id];
    const enCert = (textsState.en.certificates as Record<string, any>)?.[found.id];
    const esCert = (textsState.es.certificates as Record<string, any>)?.[found.id];

    setCertTranslations({
      pt: { alt: ptCert?.alt || '', summary: ptCert?.summary || '' },
      en: { alt: enCert?.alt || '', summary: enCert?.summary || '' },
      es: { alt: esCert?.alt || '', summary: esCert?.summary || '' },
    });
  };

  const handleCertImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCertImageUpload({ filename: file.name, dataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!certId.trim() || !certTitle.trim() || !certIssuer.trim()) {
      setErrorMessage('Preencha o ID, Título e a Instituição do certificado.');
      return;
    }

    const langs: LangKey[] = ['pt', 'en', 'es'];
    for (const lang of langs) {
      if (!certTranslations[lang].alt.trim() || !certTranslations[lang].summary.trim()) {
        setErrorMessage(`Preencha "alt" e "descrição" do certificado em ${lang.toUpperCase()}.`);
        return;
      }
    }

    setSaving(true);
    try {
      const response = await fetch('/__dev-cms/certificate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: certId,
          title: certTitle,
          issuer: certIssuer,
          hours: certHours,
          issueDate: certDate,
          imagePath:
            certImagePath ||
            `/images/certificates/${certImageUpload?.filename || `${certId}.png`}`,
          imageUpload: certImageUpload ?? undefined,
          credentialUrl: certCredentialUrl,
          translations: certTranslations,
        }),
      });

      const rawText = await response.text();
      let result: { error?: string } = {};

      if (rawText) {
        try {
          result = JSON.parse(rawText);
        } catch {
          throw new Error(`Resposta inválida do servidor (HTTP ${response.status}): ${rawText}`);
        }
      }

      if (!response.ok) {
        throw new Error(result.error || `Erro HTTP ${response.status} ao salvar certificado.`);
      }
      if (!response.ok) throw new Error(result.error || 'Erro ao salvar certificado.');

      resetCertForm();
      setIsOpen(false);
      setToastMessage('Certificado salvo com sucesso!');
    } catch (err) {
      setErrorMessage(String(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCertificate = async () => {
    if (certSelectedId === '__new__') return;
    setErrorMessage(null);
    setSaving(true);

    try {
      const response = await fetch('/__dev-cms/delete-certificate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: certSelectedId }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Erro ao excluir certificado.');

      resetCertForm();
      setIsOpen(false);
      setToastMessage('Certificado excluído com sucesso!');
    } catch (err) {
      setErrorMessage(String(err));
    } finally {
      setSaving(false);
    }
  };

  // Handlers de Textos Gerais
  const handleSaveTexts = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSaving(true);

    try {
      const response = await fetch('/__dev-cms/texts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ translations: textsState }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Erro ao atualizar textos.');

      setIsOpen(false);
      setToastMessage('Alterações salvas nos 3 idiomas (PT, EN e ES)!');
    } catch (err) {
      setErrorMessage(String(err));
    } finally {
      setSaving(false);
    }
  };

  const updateTextField = (
    lang: LangKey,
    group: 'nav' | 'home' | 'projects' | 'about',
    key: string,
    value: string
  ) => {
    setTextsState((prev) => ({
      ...prev,
      [lang]: {
        ...prev[lang],
        [group]: {
          ...prev[lang][group],
          [key]: value,
        },
      },
    }));
  };

  const updateAboutBlock = (
    lang: LangKey,
    block: 'block1' | 'block2',
    key: string,
    value: string
  ) => {
    setTextsState((prev) => ({
      ...prev,
      [lang]: {
        ...prev[lang],
        about: {
          ...prev[lang].about,
          [block]: {
            ...prev[lang].about[block],
            [key]: value,
          },
        },
      },
    }));
  };

  const previewUrl = imageUpload?.dataUrl || imagePath;
  const certPreviewUrl = certImageUpload?.dataUrl || certImagePath;

  return (
    <>
      <FloatingDevButton
        type="button"
        onClick={() => {
          setErrorMessage(null);
          setConfirmDelete(false);
          setIsOpen(true);
        }}
      >
        <Wrench size={16} />
        Dev CMS
      </FloatingDevButton>

      {toastMessage && (
        <ToastContainer role="status" aria-live="polite">
          <ToastIconBadge>
            <Check size={16} />
          </ToastIconBadge>
          <ToastMessage>{toastMessage}</ToastMessage>
          <ToastCloseButton
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Fechar notificação"
          >
            <X size={14} />
          </ToastCloseButton>
        </ToastContainer>
      )}

      {isOpen && (
        <ModalBackdrop onClick={() => setIsOpen(false)}>
          <ModalDialog onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>
                Painel do Portfólio <DevBadge>DEV ONLY</DevBadge>
              </ModalTitle>
              <CloseButton type="button" onClick={() => setIsOpen(false)} aria-label="Fechar">
                <X size={18} />
              </CloseButton>
            </ModalHeader>

            <SectorTabsBar>
              <SectorTabButton
                type="button"
                active={sector === 'project'}
                onClick={() => {
                  setSector('project');
                  setErrorMessage(null);
                  setConfirmDelete(false);
                }}
              >
                <FolderPlus size={15} />
                Projetos (Novo / Editar)
              </SectorTabButton>

              <SectorTabButton
                type="button"
                active={sector === 'certificates'}
                onClick={() => {
                  setSector('certificates');
                  setErrorMessage(null);
                  setConfirmDelete(false);
                }}
              >
                <Award size={15} />
                Certificados (Novo / Editar)
              </SectorTabButton>

              <SectorTabButton
                type="button"
                active={sector === 'home'}
                onClick={() => {
                  setSector('home');
                  setErrorMessage(null);
                  setConfirmDelete(false);
                }}
              >
                <Home size={15} />
                Navbar & Home
              </SectorTabButton>

              <SectorTabButton
                type="button"
                active={sector === 'projectsTitle'}
                onClick={() => {
                  setSector('projectsTitle');
                  setErrorMessage(null);
                  setConfirmDelete(false);
                }}
              >
                <Type size={15} />
                Título de Projetos
              </SectorTabButton>

              <SectorTabButton
                type="button"
                active={sector === 'about'}
                onClick={() => {
                  setSector('about');
                  setErrorMessage(null);
                  setConfirmDelete(false);
                }}
              >
                <User size={15} />
                Sobre Mim
              </SectorTabButton>
            </SectorTabsBar>

            {/* ABA DE PROJETOS */}
            {sector === 'project' && (
              <ModalBody onSubmit={handleSaveProject}>
                <FieldGroupGrid>
                  <FieldWrapper>
                    <Label>Modo (Criar novo ou editar existente)</Label>
                    <Select
                      value={selectedExistingId}
                      onChange={(e) => handleSelectProjectTarget(e.target.value)}
                    >
                      <option value="__new__">+ Cadastrar Novo Projeto</option>
                      {PROJECTS_DATA.map((proj) => (
                        <option key={proj.id} value={proj.id}>
                          Editar: {proj.title} ({proj.id})
                        </option>
                      ))}
                    </Select>
                  </FieldWrapper>

                  <FieldWrapper>
                    <Label>ID / Chave JSON (camelCase, sem espaços) *</Label>
                    <Input
                      value={projectId}
                      disabled={selectedExistingId !== '__new__'}
                      onChange={(e) => {
                        setIdManuallyEdited(true);
                        setProjectId(e.target.value);
                      }}
                      placeholder="ex: sistemaB2g"
                      required
                    />
                  </FieldWrapper>

                  <FieldWrapper>
                    <Label>Título do Projeto *</Label>
                    <Input
                      value={projectTitle}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      placeholder="ex: Sistema Integrado B2G"
                      required
                    />
                  </FieldWrapper>

                  <FieldWrapper>
                    <Label>Live URL (deixe vazio se não estiver no ar)</Label>
                    <Input
                      value={liveUrl}
                      onChange={(e) => setLiveUrl(e.target.value)}
                      placeholder="https://..."
                    />
                  </FieldWrapper>

                  <FieldWrapper>
                    <Label>GitHub URL (deixe vazio se for privado)</Label>
                    <Input
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                      placeholder="https://github.com/Ivaneudo/..."
                    />
                  </FieldWrapper>

                  <FieldWrapper>
                    <Label>Caminho ou URL da imagem (opcional se fizer upload)</Label>
                    <Input
                      value={imagePath}
                      onChange={(e) => setImagePath(e.target.value)}
                      placeholder="/images/projects/meu-projeto.png"
                    />
                  </FieldWrapper>
                </FieldGroupGrid>

                <FieldWrapper>
                  <Label>Upload da Imagem do Projeto (salva em public/images/projects/)</Label>
                  <ImageUploadBox>
                    <FileInputLabel>
                      <Upload size={16} />
                      {imageUpload ? imageUpload.filename : 'Selecionar imagem do computador'}
                      <HiddenFileInput
                        type="file"
                        accept="image/*"
                        onChange={handleImageFileChange}
                      />
                    </FileInputLabel>
                    {previewUrl && <PreviewThumb src={previewUrl} alt="Preview" />}
                  </ImageUploadBox>
                </FieldWrapper>

                <FieldWrapper>
                  <Label>Stacks utilizadas (selecione ou adicione por ID do skillicons.dev)</Label>
                  <StacksPickerGrid>
                    {quickStacks.map((stack) => (
                      <StackChip
                        key={stack.id}
                        type="button"
                        selected={selectedStacks.some(
                          (s) => s.id.toLowerCase() === stack.id.toLowerCase()
                        )}
                        onClick={() => toggleStack(stack)}
                      >
                        <img src={stack.src} alt={stack.alt} />
                        {stack.alt}
                      </StackChip>
                    ))}
                  </StacksPickerGrid>

                  <CustomStackRow>
                    <Input
                      style={{ maxWidth: 240 }}
                      value={customStackId}
                      onChange={(e) => setCustomStackId(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddCustomStack();
                        }
                      }}
                      placeholder="Outro ID skillicons (ex: python)"
                    />
                    <SectorTabButton type="button" active={false} onClick={handleAddCustomStack}>
                      + Adicionar Stack
                    </SectorTabButton>
                  </CustomStackRow>
                </FieldWrapper>

                {selectedExistingId === '__new__' && (
                  <CheckboxLabel>
                    <input
                      type="checkbox"
                      checked={insertAtTop}
                      onChange={(e) => setInsertAtTop(e.target.checked)}
                    />
                    Exibir este projeto primeiro (no topo da lista)
                  </CheckboxLabel>
                )}

                <FieldWrapper>
                  <Label>Traduções obrigatórias nos 3 idiomas *</Label>
                  <LangGrid>
                    {(['pt', 'en', 'es'] as LangKey[]).map((lang) => (
                      <LangCard key={lang}>
                        <LangCardHeader>
                          {lang === 'pt'
                            ? '🇧🇷 Português'
                            : lang === 'en'
                            ? '🇺🇸 English'
                            : '🇪🇸 Español'}
                        </LangCardHeader>
                        <FieldWrapper>
                          <Label>Texto alternativo da foto (alt) *</Label>
                          <Input
                            value={projTranslations[lang].alt}
                            onChange={(e) =>
                              setProjTranslations((prev) => ({
                                ...prev,
                                [lang]: { ...prev[lang], alt: e.target.value },
                              }))
                            }
                            required
                          />
                        </FieldWrapper>
                        <FieldWrapper>
                          <Label>Descrição / Resumo *</Label>
                          <Textarea
                            value={projTranslations[lang].summary}
                            onChange={(e) =>
                              setProjTranslations((prev) => ({
                                ...prev,
                                [lang]: { ...prev[lang], summary: e.target.value },
                              }))
                            }
                            required
                          />
                        </FieldWrapper>
                      </LangCard>
                    ))}
                  </LangGrid>
                </FieldWrapper>

                {confirmDelete && selectedExistingId !== '__new__' && (
                  <DeleteConfirmBox>
                    <DeleteConfirmText>
                      Tem certeza que deseja excluir <strong>{projectTitle}</strong>? Isso removerá
                      o projeto de <code>projects.json</code>, dos 3 arquivos de idioma e apagará a
                      imagem local (se não estiver em uso por outro projeto).
                    </DeleteConfirmText>
                    <DeleteConfirmActions>
                      <DangerSolidButton
                        type="button"
                        disabled={saving}
                        onClick={handleDeleteProject}
                      >
                        <Trash2 size={15} />
                        {saving ? 'Excluindo...' : 'Confirmar Exclusão'}
                      </DangerSolidButton>
                      <SecondaryButton
                        type="button"
                        disabled={saving}
                        onClick={() => setConfirmDelete(false)}
                      >
                        Cancelar
                      </SecondaryButton>
                    </DeleteConfirmActions>
                  </DeleteConfirmBox>
                )}

                {errorMessage && <ErrorBanner>{errorMessage}</ErrorBanner>}

                <ModalFooter>
                  {selectedExistingId !== '__new__' && !confirmDelete && (
                    <DangerOutlineButton
                      type="button"
                      disabled={saving}
                      onClick={() => setConfirmDelete(true)}
                    >
                      <Trash2 size={16} />
                      Excluir Projeto
                    </DangerOutlineButton>
                  )}

                  <ModalFooterRight>
                    <PrimarySubmitButton type="submit" disabled={saving}>
                      <Save size={16} />
                      {saving ? 'Salvando...' : 'Salvar Projeto'}
                    </PrimarySubmitButton>
                  </ModalFooterRight>
                </ModalFooter>
              </ModalBody>
            )}

            {/* ABA DE CERTIFICADOS */}
            {sector === 'certificates' && (
              <ModalBody onSubmit={handleSaveCertificate}>
                <FieldGroupGrid>
                  <FieldWrapper>
                    <Label>Modo</Label>
                    <Select
                      value={certSelectedId}
                      onChange={(e) => handleSelectCertTarget(e.target.value)}
                    >
                      <option value="__new__">+ Cadastrar Novo Certificado</option>
                      {CERTIFICATES_DATA.map((cert) => (
                        <option key={cert.id} value={cert.id}>
                          Editar: {cert.title} ({cert.id})
                        </option>
                      ))}
                    </Select>
                  </FieldWrapper>

                  <FieldWrapper>
                    <Label>ID / Chave JSON (camelCase) *</Label>
                    <Input
                      value={certId}
                      disabled={certSelectedId !== '__new__'}
                      onChange={(e) => setCertId(e.target.value)}
                      placeholder="ex: imersaoLinux"
                      required
                    />
                  </FieldWrapper>

                  <FieldWrapper>
                    <Label>Título do Certificado *</Label>
                    <Input
                      value={certTitle}
                      onChange={(e) => {
                        setCertTitle(e.target.value);
                        if (certSelectedId === '__new__') setCertId(toCamelCaseId(e.target.value));
                      }}
                      placeholder="ex: Imersão Linux"
                      required
                    />
                  </FieldWrapper>

                  <FieldWrapper>
                    <Label>Instituição Emissora *</Label>
                    <Input
                      value={certIssuer}
                      onChange={(e) => setCertIssuer(e.target.value)}
                      placeholder="ex: Faculdade INBEC"
                      required
                    />
                  </FieldWrapper>

                  <FieldWrapper>
                    <Label>Carga Horária (opcional)</Label>
                    <Input
                      value={certHours}
                      onChange={(e) => setCertHours(e.target.value)}
                      placeholder="ex: 40h"
                    />
                  </FieldWrapper>

                  <FieldWrapper>
                    <Label>Ano / Data de Emissão (opcional)</Label>
                    <Input
                      value={certDate}
                      onChange={(e) => setCertDate(e.target.value)}
                      placeholder="ex: 2024"
                    />
                  </FieldWrapper>

                  <FieldWrapper>
                    <Label>Link da Credencial / PDF público (opcional)</Label>
                    <Input
                      value={certCredentialUrl}
                      onChange={(e) => setCertCredentialUrl(e.target.value)}
                      placeholder="https://..."
                    />
                  </FieldWrapper>
                </FieldGroupGrid>

                <FieldWrapper>
                  <Label>Foto do Certificado (PNG/JPG salva em public/images/certificates/)</Label>
                  <ImageUploadBox>
                    <FileInputLabel>
                      <Upload size={16} />
                      {certImageUpload ? certImageUpload.filename : 'Selecionar imagem do computador'}
                      <HiddenFileInput
                        type="file"
                        accept="image/*"
                        onChange={handleCertImageChange}
                      />
                    </FileInputLabel>
                    {certPreviewUrl && <PreviewThumb src={certPreviewUrl} alt="Preview" />}
                  </ImageUploadBox>
                </FieldWrapper>

                <FieldWrapper>
                  <Label>Traduções e Descrição do Modal *</Label>
                  <LangGrid>
                    {(['pt', 'en', 'es'] as LangKey[]).map((lang) => (
                      <LangCard key={lang}>
                        <LangCardHeader>
                          {lang === 'pt' ? '🇧🇷 Português' : lang === 'en' ? '🇺🇸 English' : '🇪🇸 Español'}
                        </LangCardHeader>
                        <FieldWrapper>
                          <Label>Texto alternativo da foto (alt) *</Label>
                          <Input
                            value={certTranslations[lang].alt}
                            onChange={(e) =>
                              setCertTranslations((prev) => ({
                                ...prev,
                                [lang]: { ...prev[lang], alt: e.target.value },
                              }))
                            }
                            required
                          />
                        </FieldWrapper>
                        <FieldWrapper>
                          <Label>Descrição completa *</Label>
                          <Textarea
                            value={certTranslations[lang].summary}
                            onChange={(e) =>
                              setCertTranslations((prev) => ({
                                ...prev,
                                [lang]: { ...prev[lang], summary: e.target.value },
                              }))
                            }
                            required
                          />
                        </FieldWrapper>
                      </LangCard>
                    ))}
                  </LangGrid>
                </FieldWrapper>

                {confirmDelete && certSelectedId !== '__new__' && (
                  <DeleteConfirmBox>
                    <DeleteConfirmText>
                      Tem certeza que deseja excluir o certificado <strong>{certTitle}</strong>?
                    </DeleteConfirmText>
                    <DeleteConfirmActions>
                      <DangerSolidButton
                        type="button"
                        disabled={saving}
                        onClick={handleDeleteCertificate}
                      >
                        <Trash2 size={15} />
                        {saving ? 'Excluindo...' : 'Confirmar Exclusão'}
                      </DangerSolidButton>
                      <SecondaryButton
                        type="button"
                        disabled={saving}
                        onClick={() => setConfirmDelete(false)}
                      >
                        Cancelar
                      </SecondaryButton>
                    </DeleteConfirmActions>
                  </DeleteConfirmBox>
                )}

                {errorMessage && <ErrorBanner>{errorMessage}</ErrorBanner>}

                <ModalFooter>
                  {certSelectedId !== '__new__' && !confirmDelete && (
                    <DangerOutlineButton
                      type="button"
                      disabled={saving}
                      onClick={() => setConfirmDelete(true)}
                    >
                      <Trash2 size={16} />
                      Excluir Certificado
                    </DangerOutlineButton>
                  )}

                  <ModalFooterRight>
                    <PrimarySubmitButton type="submit" disabled={saving}>
                      <Save size={16} />
                      {saving ? 'Salvando...' : 'Salvar Certificado'}
                    </PrimarySubmitButton>
                  </ModalFooterRight>
                </ModalFooter>
              </ModalBody>
            )}

            {/* ABAS DE TEXTOS GERAIS (Home, Projetos, Sobre Mim) */}
            {(sector === 'home' || sector === 'projectsTitle' || sector === 'about') && (
              <ModalBody onSubmit={handleSaveTexts}>
                {sector === 'home' && (
                  <LangGrid>
                    {(['pt', 'en', 'es'] as LangKey[]).map((lang) => (
                      <LangCard key={lang}>
                        <LangCardHeader>
                          {lang === 'pt'
                            ? '🇧🇷 Português'
                            : lang === 'en'
                            ? '🇺🇸 English'
                            : '🇪🇸 Español'}
                        </LangCardHeader>
                        <FieldWrapper>
                          <Label>Nav: Início</Label>
                          <Input
                            value={textsState[lang].nav.home}
                            onChange={(e) => updateTextField(lang, 'nav', 'home', e.target.value)}
                          />
                        </FieldWrapper>
                        <FieldWrapper>
                          <Label>Nav: Projetos</Label>
                          <Input
                            value={textsState[lang].nav.projects}
                            onChange={(e) =>
                              updateTextField(lang, 'nav', 'projects', e.target.value)
                            }
                          />
                        </FieldWrapper>
                        <FieldWrapper>
                          <Label>Nav: Sobre mim</Label>
                          <Input
                            value={textsState[lang].nav.about}
                            onChange={(e) => updateTextField(lang, 'nav', 'about', e.target.value)}
                          />
                        </FieldWrapper>
                        <FieldWrapper>
                          <Label>Cargo (Prefixo)</Label>
                          <Input
                            value={textsState[lang].home.rolePrefix}
                            onChange={(e) =>
                              updateTextField(lang, 'home', 'rolePrefix', e.target.value)
                            }
                          />
                        </FieldWrapper>
                        <FieldWrapper>
                          <Label>Cargo (Destaque Vermelho)</Label>
                          <Input
                            value={textsState[lang].home.roleHighlight}
                            onChange={(e) =>
                              updateTextField(lang, 'home', 'roleHighlight', e.target.value)
                            }
                          />
                        </FieldWrapper>
                        <FieldWrapper>
                          <Label>Cargo (Sufixo)</Label>
                          <Input
                            value={textsState[lang].home.roleSuffix}
                            onChange={(e) =>
                              updateTextField(lang, 'home', 'roleSuffix', e.target.value)
                            }
                          />
                        </FieldWrapper>
                        <FieldWrapper>
                          <Label>Subtítulo da Home</Label>
                          <Textarea
                            value={textsState[lang].home.summary}
                            onChange={(e) =>
                              updateTextField(lang, 'home', 'summary', e.target.value)
                            }
                          />
                        </FieldWrapper>
                      </LangCard>
                    ))}
                  </LangGrid>
                )}

                {sector === 'projectsTitle' && (
                  <LangGrid>
                    {(['pt', 'en', 'es'] as LangKey[]).map((lang) => (
                      <LangCard key={lang}>
                        <LangCardHeader>
                          {lang === 'pt'
                            ? '🇧🇷 Português'
                            : lang === 'en'
                            ? '🇺🇸 English'
                            : '🇪🇸 Español'}
                        </LangCardHeader>
                        <FieldWrapper>
                          <Label>Título da Seção Projetos</Label>
                          <Input
                            value={textsState[lang].projects.title}
                            onChange={(e) =>
                              updateTextField(lang, 'projects', 'title', e.target.value)
                            }
                          />
                        </FieldWrapper>
                      </LangCard>
                    ))}
                  </LangGrid>
                )}

                {sector === 'about' && (
                  <>
                    <StacksPickerGrid>
                      {(['pt', 'en', 'es'] as LangKey[]).map((lang) => (
                        <SectorTabButton
                          key={lang}
                          type="button"
                          active={activeAboutLang === lang}
                          onClick={() => setActiveAboutLang(lang)}
                        >
                          {lang === 'pt'
                            ? '🇧🇷 Português'
                            : lang === 'en'
                            ? '🇺🇸 English'
                            : '🇪🇸 Español'}
                        </SectorTabButton>
                      ))}
                    </StacksPickerGrid>

                    <FieldGroupGrid>
                      <FieldWrapper>
                        <Label>Título da Seção</Label>
                        <Input
                          value={textsState[activeAboutLang].about.title}
                          onChange={(e) =>
                            updateTextField(activeAboutLang, 'about', 'title', e.target.value)
                          }
                        />
                      </FieldWrapper>
                      <FieldWrapper>
                        <Label>Título Idiomas</Label>
                        <Input
                          value={textsState[activeAboutLang].about.languagesTitle}
                          onChange={(e) =>
                            updateTextField(
                              activeAboutLang,
                              'about',
                              'languagesTitle',
                              e.target.value
                            )
                          }
                        />
                      </FieldWrapper>
                      <FieldWrapper>
                        <Label>Texto Idiomas</Label>
                        <Input
                          value={textsState[activeAboutLang].about.languages}
                          onChange={(e) =>
                            updateTextField(activeAboutLang, 'about', 'languages', e.target.value)
                          }
                        />
                      </FieldWrapper>
                      <FieldWrapper>
                        <Label>Título Redes Sociais</Label>
                        <Input
                          value={textsState[activeAboutLang].about.socialTitle}
                          onChange={(e) =>
                            updateTextField(
                              activeAboutLang,
                              'about',
                              'socialTitle',
                              e.target.value
                            )
                          }
                        />
                      </FieldWrapper>
                      <FieldWrapper>
                        <Label>Descrição Redes Sociais</Label>
                        <Input
                          value={textsState[activeAboutLang].about.socialDesc}
                          onChange={(e) =>
                            updateTextField(
                              activeAboutLang,
                              'about',
                              'socialDesc',
                              e.target.value
                            )
                          }
                        />
                      </FieldWrapper>
                    </FieldGroupGrid>

                    <LangGrid>
                      <LangCard>
                        <LangCardHeader>Bloco 1 (Bio Principal)</LangCardHeader>
                        {(['p1', 'hl1', 'p2', 'hl2', 'p3', 'hl3', 'p4', 'hl4', 'p5'] as const).map(
                          (key) => (
                            <FieldWrapper key={key}>
                              <Label>
                                {key.startsWith('hl')
                                  ? `Destaque Vermelho (${key})`
                                  : `Texto (${key})`}
                              </Label>
                              <Input
                                value={textsState[activeAboutLang].about.block1[key]}
                                onChange={(e) =>
                                  updateAboutBlock(activeAboutLang, 'block1', key, e.target.value)
                                }
                              />
                            </FieldWrapper>
                          )
                        )}
                      </LangCard>

                      <LangCard>
                        <LangCardHeader>Bloco 2 (Stacks & Linux)</LangCardHeader>
                        {(['p1', 'hl1', 'p2', 'hl2', 'p3', 'hl3', 'p4', 'hl4', 'p5'] as const).map(
                          (key) => (
                            <FieldWrapper key={key}>
                              <Label>
                                {key.startsWith('hl')
                                  ? `Destaque Vermelho (${key})`
                                  : `Texto (${key})`}
                              </Label>
                              <Input
                                value={textsState[activeAboutLang].about.block2[key]}
                                onChange={(e) =>
                                  updateAboutBlock(activeAboutLang, 'block2', key, e.target.value)
                                }
                              />
                            </FieldWrapper>
                          )
                        )}
                      </LangCard>
                    </LangGrid>
                  </>
                )}

                {errorMessage && <ErrorBanner>{errorMessage}</ErrorBanner>}

                <ModalFooter>
                  <ModalFooterRight>
                    <PrimarySubmitButton type="submit" disabled={saving}>
                      <Save size={16} />
                      {saving ? 'Salvando...' : 'Salvar Alterações nos 3 Idiomas'}
                    </PrimarySubmitButton>
                  </ModalFooterRight>
                </ModalFooter>
              </ModalBody>
            )}
          </ModalDialog>
        </ModalBackdrop>
      )}
    </>
  );
};