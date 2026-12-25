import { clearMockStore } from '../api/mockStore';
import { deleteAllStoredDocuments } from './documentService';

export async function resetDemoEnvironment(): Promise<void> {
  await deleteAllStoredDocuments();
  clearMockStore();
}
