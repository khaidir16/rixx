export type GalleryPhoto = { id: string; blob: Blob };
export type OwnMedia = { groom: Blob | null; bride: Blob | null; gallery: readonly GalleryPhoto[]; song: File | null };

export const EMPTY_MEDIA: OwnMedia = { groom: null, bride: null, gallery: [], song: null };

const DATABASE = "rixx-undangan";
const STORE = "berkas";
const KEY = "contoh";
const LOAD_TIMEOUT_MS = 3000;

function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    const opening = indexedDB.open(DATABASE, 1);
    opening.onupgradeneeded = () => opening.result.createObjectStore(STORE);
    opening.onerror = () => reject(opening.error);
    opening.onsuccess = () => {
      const database = opening.result;
      const fail = (error: unknown) => {
        database.close();
        reject(error);
      };
      try {
        const transaction = database.transaction(STORE, mode);
        const request = action(transaction.objectStore(STORE));
        transaction.oncomplete = () => {
          database.close();
          resolve(request.result);
        };
        transaction.onabort = () => fail(transaction.error);
      } catch (error) {
        fail(error);
      }
    };
  });
}

export async function loadMedia(): Promise<OwnMedia> {
  // Foto dan lagu hanya tambahan, jadi undangan tidak boleh tertahan olehnya.
  const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("Penyimpanan tidak merespons")), LOAD_TIMEOUT_MS));
  const saved = await Promise.race([run<Partial<OwnMedia> | undefined>("readonly", (store) => store.get(KEY)), timeout]);
  return { ...EMPTY_MEDIA, ...saved };
}

export async function saveMedia(media: OwnMedia): Promise<void> {
  await run("readwrite", (store) => store.put(media, KEY));
}
