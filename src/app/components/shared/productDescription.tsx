import DOMPurify from 'isomorphic-dompurify';

interface ProductDescriptionProps {
  html: string;
}

export default function ProductDescription({ html }: ProductDescriptionProps) {
  const sanitizedHtml = DOMPurify.sanitize(html);

  return <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />;
}