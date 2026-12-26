import { apiDownload, apiRequest } from '../api/apiClient';
import { apiConfig } from '../api/apiConfig';
import { apiEndpoints } from '../api/endpoints';
import { ApiException, type ApiResponse } from '../api/apiTypes';
import { getSession, type PortalId } from './authService';

const databaseName = 'rudrants-demo-documents';
const storeName = 'documents';
const maximumFileSize = 10 * 1024 * 1024;

export interface PortalDocument {
  id: string;
  portal: PortalId;
  userId: string;
  name: string;
  mimeType: string;
  size: number;
  category: string;
  uploadedAt: string;
}

export interface StoredPortalDocument extends PortalDocument {
  file: Blob;
}

function requirePortal(portal: PortalId) {
  const session = getSession();
  if (!session || session.portal !== portal) {
    throw new ApiException('Sign in to the correct demo portal before managing documents.', 'UNAUTHORIZED');
  }
  return session;
}

function openDocumentDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new ApiException('Browser document storage is unavailable.', 'STORAGE_UNAVAILABLE'));
  }

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(storeName)) {
        request.result.createObjectStore(storeName, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new ApiException('Unable to open browser document storage.', 'STORAGE_UNAVAILABLE'));
    request.onblocked = () => reject(new ApiException('Browser document storage is blocked by another tab.', 'STORAGE_BLOCKED'));
  });
}

export function deleteAllStoredDocuments(): Promise<void> {
  if (typeof indexedDB === 'undefined') return Promise.resolve();
  return new Promise((resolve, reject) => {
    const request = indexedDB.deleteDatabase(databaseName);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(new ApiException('Unable to reset browser document storage.', 'DOCUMENT_STORAGE_FAILED'));
    request.onblocked = () => reject(new ApiException('Close other Rudrants tabs before resetting browser document storage.', 'DOCUMENT_STORAGE_BLOCKED'));
  });
}

function runTransaction<T>(
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return openDocumentDatabase().then((database) => new Promise<T>((resolve, reject) => {
    const transaction = database.transaction(storeName, mode);
    const request = operation(transaction.objectStore(storeName));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(new ApiException('The browser could not complete the document operation.', 'DOCUMENT_STORAGE_FAILED'));
    transaction.onabort = () => reject(new ApiException('The browser could not complete the document operation.', 'DOCUMENT_STORAGE_FAILED'));
    transaction.oncomplete = () => database.close();
    transaction.onerror = () => {
      database.close();
      reject(new ApiException('The browser could not complete the document operation.', 'DOCUMENT_STORAGE_FAILED'));
    };
  }));
}

function endpointFor(portal: PortalId) {
  const apiPortal = portal === 'jobseeker' ? 'job-seeker' : portal;
  return `/${apiPortal}/documents`;
}

export function listPortalDocuments(portal: PortalId): Promise<ApiResponse<PortalDocument[]>> {
  return apiRequest(endpointFor(portal), {
    mock: async () => {
      const session = requirePortal(portal);
      const records = await runTransaction('readonly', (store) => store.getAll());
      return (records as StoredPortalDocument[])
        .filter((document) => document.portal === portal && document.userId === session.userId)
        .map(({ file: _file, ...document }) => document)
        .sort((first, second) => second.uploadedAt.localeCompare(first.uploadedAt));
    },
  });
}

export function uploadPortalDocument(
  portal: PortalId,
  file: File,
  category: string,
): Promise<ApiResponse<PortalDocument>> {
  if (apiConfig.mode === 'http') {
    const formData = new FormData();
    formData.set('file', file);
    formData.set('category', category);
    return apiRequest(endpointFor(portal), {
      method: 'POST',
      body: formData,
      successMessage: 'Document uploaded to the server.',
    });
  }
  return apiRequest(endpointFor(portal), {
    method: 'POST',
    body: { name: file.name, size: file.size, type: file.type, category },
    successMessage: 'Document saved in this browser.',
    mock: async () => {
      const session = requirePortal(portal);
      if (file.size === 0 || file.size > maximumFileSize) {
        throw new ApiException('Choose a non-empty file smaller than 10 MB.', 'VALIDATION_ERROR', { maximumFileSize });
      }
      if (!category.trim()) {
        throw new ApiException('Choose a document category.', 'VALIDATION_ERROR', { field: 'category' });
      }

      const document: StoredPortalDocument = {
        id: crypto.randomUUID(),
        portal,
        userId: session.userId,
        name: file.name,
        mimeType: file.type || 'application/octet-stream',
        size: file.size,
        category: category.trim(),
        uploadedAt: new Date().toISOString(),
        file,
      };
      await runTransaction('readwrite', (store) => store.add(document));
      const { file: _file, ...metadata } = document;
      return metadata;
    },
  });
}

export function getPortalDocumentFile(
  portal: PortalId,
  documentId: string,
): Promise<ApiResponse<StoredPortalDocument>> {
  if (apiConfig.mode === 'http') {
    return (async () => {
      const metadata = await apiRequest<PortalDocument>(`${endpointFor(portal)}/${encodeURIComponent(documentId)}`);
      if (!metadata.success) return metadata;
      const downloaded = await apiDownload(`${endpointFor(portal)}/${encodeURIComponent(documentId)}/content`);
      if (!downloaded.success) return downloaded;
      return {
        success: true,
        message: 'Document downloaded.',
        data: { ...metadata.data, file: downloaded.data },
      };
    })();
  }
  return apiRequest(`${endpointFor(portal)}/${encodeURIComponent(documentId)}`, {
    mock: async () => {
      const session = requirePortal(portal);
      const document = await runTransaction('readonly', (store) => store.get(documentId)) as StoredPortalDocument | undefined;
      if (!document || document.portal !== portal || document.userId !== session.userId) {
        throw new ApiException('The requested document was not found.', 'DOCUMENT_NOT_FOUND');
      }
      return document;
    },
  });
}

export async function downloadPortalDocument(portal: PortalId, documentId: string): Promise<ApiResponse<null>> {
  const response = await getPortalDocumentFile(portal, documentId);
  if (!response.success) {
    return response;
  }

  const url = URL.createObjectURL(response.data.file);
  const link = document.createElement('a');
  link.href = url;
  link.download = response.data.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return { success: true, message: 'Document downloaded.', data: null };
}

export function deletePortalDocument(portal: PortalId, documentId: string): Promise<ApiResponse<null>> {
  if (apiConfig.mode === 'http') {
    return apiRequest(`${endpointFor(portal)}/${encodeURIComponent(documentId)}`, {
      method: 'DELETE',
      successMessage: 'Document removed from the server.',
    });
  }
  return apiRequest(`${endpointFor(portal)}/${encodeURIComponent(documentId)}`, {
    method: 'DELETE',
    successMessage: 'Document removed from this browser.',
    mock: async () => {
      const session = requirePortal(portal);
      const document = await runTransaction('readonly', (store) => store.get(documentId)) as StoredPortalDocument | undefined;
      if (!document || document.portal !== portal || document.userId !== session.userId) {
        throw new ApiException('The requested document was not found.', 'DOCUMENT_NOT_FOUND');
      }
      await runTransaction('readwrite', (store) => store.delete(documentId));
      return null;
    },
  });
}
