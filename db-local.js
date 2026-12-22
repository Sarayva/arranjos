// Armazenamento no próprio navegador (localStorage).
// Cada navegador/aparelho tem os seus dados. Para levar de um para outro, use Backup > Baixar e Restaurar.
// Implementa a mesma interface usada pela página:
//   db.collection(nome).limit(n).onSnapshot(ok, erro) / .get()
//   db.doc("colecao/id").set(objeto) / .delete()
(function () {
  const KEY = "arranjos-dados";
  const subs = {};
  let mem = {};
  try { mem = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { mem = {}; }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(mem)); }
    catch (e) { alert("Não consegui guardar os dados neste navegador. Faça um backup agora."); throw e; }
  };
  const snap = (c) => {
    const col = mem[c] || {};
    return { metadata: { fromCache: false }, docs: Object.keys(col).map((id) => ({ id, data: () => structuredClone(col[id]) })) };
  };
  const notify = (c) => (subs[c] || []).forEach((f) => f(snap(c)));
  // outra aba aberta mudou os dados: atualiza esta
  addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    try { mem = JSON.parse(e.newValue) || {}; } catch { mem = {}; }
    Object.keys(subs).forEach(notify);
  });
  // pede ao navegador para não apagar estes dados sozinho
  try { navigator.storage?.persist?.(); } catch {}
  const db = {
    collection: (c) => {
      const q = {
        limit: () => q,
        onSnapshot: (ok) => {
          (subs[c] = subs[c] || []).push(ok);
          queueMicrotask(() => ok(snap(c)));
          return () => { subs[c] = subs[c].filter((f) => f !== ok); };
        },
        get: async () => snap(c),
      };
      return q;
    },
    doc: (path) => {
      const [c, id] = path.split("/");
      return {
        set: async (o) => { (mem[c] = mem[c] || {})[id] = structuredClone(o); save(); notify(c); },
        delete: async () => { if (mem[c]) delete mem[c][id]; save(); notify(c); },
      };
    },
  };
  window.claude = window.claude || { use: async () => db };
})();
