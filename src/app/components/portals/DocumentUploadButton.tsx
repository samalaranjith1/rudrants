import { useRef, useState, type ReactNode } from 'react';
import { toast } from 'sonner@2.0.3';
import { Button } from '../ui/button';
import { uploadPortalDocument, type PortalDocument } from '../../services/modules/documentService';
import { apiConfig } from '../../services/api/apiConfig';
import type { PortalId } from '../../services/modules/authService';

interface DocumentUploadButtonProps {
  portal: PortalId;
  category: string;
  children: ReactNode;
  className?: string;
  onUploaded?: (document: PortalDocument) => void;
}

export function DocumentUploadButton({
  portal,
  category,
  children,
  className,
  onUploaded,
}: DocumentUploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) {
      return;
    }

    setIsUploading(true);
    try {
      const response = await uploadPortalDocument(portal, file, category);
      if (!response.success) {
        toast.error(response.message);
        return;
      }
      onUploaded?.(response.data);
      toast.success(apiConfig.mode === 'http' ? `${file.name} uploaded.` : `${file.name} saved in this browser.`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Unable to save this document.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        tabIndex={-1}
        onChange={handleFileChange}
      />
      <Button
        type="button"
        aria-label={`Upload ${category} document`}
        disabled={isUploading}
        className={className}
        onClick={() => inputRef.current?.click()}
      >
        {isUploading ? 'Saving...' : children}
      </Button>
    </>
  );
}
