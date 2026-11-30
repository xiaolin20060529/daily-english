const database = new Promise((resolve, reject) => {
  const open = indexedDB.open('daily-english-pages-v1', 1);
  open.onupgradeneeded = () => open.result.createObjectStore('learning');
  open.onsuccess = () => resolve(open.result);
  open.onerror = () => reject(open.error);
});
let revision;
const empty = () => ({revision:0,records:{},custom:[],vocabulary:{}});
export async function profile() {
  const db = await database;
  return new Promise((resolve,reject) => {
    const request = db.transaction('learning').objectStore('learning').get('profile');
    request.onsuccess = () => {
      const data = request.result || empty();
      revision = data.revision;
      resolve(data);
    };
    request.onerror = () => reject(request.error);
  });
}
export async function saveProfile(state) {
  document.body.inert = true;
  try {
    const db = await database;
    await new Promise((resolve,reject) => {
      const tx = db.transaction('learning','readwrite');
      const store = tx.objectStore('learning');
      const get = store.get('profile');
      let conflict = false;
      get.onsuccess = () => {
        if ((get.result?.revision || 0) !== revision) {
          conflict = true;
          tx.abort();
        } else {
          store.put({...state, revision: revision+1}, 'profile');
        }
      };
      tx.oncomplete = resolve;
      tx.onabort = () => reject(Error(conflict?'另一個分頁已更新進度。':'瀏覽器無法寫入學習進度。'));
    });
    revision++;
    return true;
  } catch(error) {
    alert(error.message + ' 將重新讀取已儲存的進度。');
    location.reload();
    return false;
  } finally { document.body.inert = false; }
}
export const api = async () => ({ai:false});
export function assembleCustom() { throw Error('AI 自訂教材請使用 Windows 版。'); }

