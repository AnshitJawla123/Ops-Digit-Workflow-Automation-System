import { OperationalDocument } from '@/types';

const STORAGE_KEY = 'opsdigit_documents';

export const getDocuments = (): OperationalDocument[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveDocuments = (documents: OperationalDocument[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
};

export const addDocument = (doc: OperationalDocument) => {
  const docs = getDocuments();
  const updated = [doc, ...docs];
  saveDocuments(updated);
  return updated;
};

export const updateDocument = (doc: OperationalDocument) => {
  const docs = getDocuments();
  const updated = docs.map((d) => (d.id === doc.id ? doc : d));
  saveDocuments(updated);
  return updated;
};

export const getDocumentById = (id: string): OperationalDocument | undefined => {
  const docs = getDocuments();
  return docs.find((d) => d.id === id);
};
