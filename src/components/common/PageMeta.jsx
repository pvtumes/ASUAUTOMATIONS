import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function PageMeta({ title, description, keywords }) {
  useDocumentTitle(title, description, keywords);
  return null;
}
