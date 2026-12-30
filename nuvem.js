// Ligação com o Firebase: login com Google, perfil de acesso e banco de dados.
// Fases avisadas à página:
//   "carregando"  ainda conectando
//   "saiu"        ninguém entrou
//   "primeiro"    ainda não existe responsável: quem entrar pode assumir
//   "sem-acesso"  entrou, mas o responsável ainda não liberou nenhuma área
//   "ok"          pode usar (perfil com as áreas liberadas)
//   "erro"        falhou ao conectar (config, internet ou regras)
(function () {
  const V = "10.12.2", BASE = `https://www.gstatic.com/firebasejs/${V}/`;
  const carrega = (f) => new Promise((ok, erro) => {
    const s = document.createElement("script");
    s.src = BASE + f; s.onload = ok; s.onerror = () => erro(new Error("não carregou " + f));
    document.head.append(s);
  });
  const AREAS = ["car", "limp", "des"];
  let auth = null, db = null, cb = () => {}, paraDoc = null, ultimo = "";
  const avisa = (o) => cb(o);

  function perfilDe(doc, ehDono) {
    const a = doc?.areas || {};
    const areas = Object.fromEntries(AREAS.map((k) => [k, ehDono || doc?.adm ? 2 : Math.max(0, Math.min(2, +a[k] || 0))]));
    return { adm: !!(ehDono || doc?.adm), dono: !!ehDono, areas };
  }

  async function seguirUsuario(u) {
    paraDoc?.(); paraDoc = null;
    if (!u) { ultimo = ""; return avisa({ fase: "saiu" }); }
    avisa({ fase: "carregando", user: u });
    const dono = await db.doc("config/dono").get();
    if (!dono.exists) return avisa({ fase: "primeiro", user: u });
    const ehDono = dono.data().uid === u.uid, eu = db.doc("usuarios/" + u.uid);
    let pediu = false;
    paraDoc = eu.onSnapshot(async (s) => {
      if (!s.exists) {
        // primeira vez desta pessoa: vira um pedido de acesso para o responsável
        if (pediu) return; pediu = true;
        try { await eu.set({ nome: u.displayName || u.email, email: u.email, foto: u.photoURL || "", criadoEm: Date.now(), ultimo: Date.now() }); }
        catch (e) { avisa({ fase: "erro", user: u, erro: e }); }
        return;
      }
      const d = s.data(), p = perfilDe(d, ehDono);
      try { window.NUVEM.meuDoc?.(d); } catch {}
      // marca o último acesso (uma vez por dia)
      const hoje = new Date().toDateString();
      if (ultimo !== hoje) { ultimo = hoje; eu.update({ ultimo: Date.now(), nome: u.displayName || d.nome, foto: u.photoURL || "" }).catch(() => {}); }
      const algum = p.adm || AREAS.some((k) => p.areas[k] > 0);
      avisa(algum ? { fase: "ok", user: u, perfil: p } : { fase: "sem-acesso", user: u, recusado: !!d.recusado });
    }, (e) => avisa({ fase: "erro", user: u, erro: e }));
  }

  // O Firestore não aceita lista dentro de lista (ex.: duplas de Som e Mídias).
  // Na gravação cada lista interna vira { _lista: [...] }; na leitura volta a ser lista.
  const cod = (v, dentro) => Array.isArray(v) ? (dentro ? { _lista: v.map((x) => cod(x, true)) } : v.map((x) => cod(x, true)))
    : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cod(x, false)])) : v;
  const dec = (v) => Array.isArray(v) ? v.map(dec)
    : v && typeof v === "object" ? (Array.isArray(v._lista) && Object.keys(v).length === 1 ? v._lista.map(dec) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, dec(x)]))) : v;
  const snapDoc = (d) => ({ id: d.id, exists: d.exists, data: () => dec(d.data()) });
  const snapCol = (s) => ({ metadata: s.metadata, docs: s.docs.map(snapDoc) });
  const banco = {
    collection: (c) => {
      const w = (q) => ({
        limit: (n) => w(q.limit(n)),
        onSnapshot: (ok, erro) => q.onSnapshot((s) => ok(snapCol(s)), erro),
        get: async () => snapCol(await q.get()),
      });
      return w(db.collection(c));
    },
    doc: (p) => {
      const r = db.doc(p);
      return {
        set: (o) => r.set(cod(o, false)),
        update: (o) => r.update(cod(o, false)),
        delete: () => r.delete(),
        get: async () => snapDoc(await r.get()),
      };
    },
  };

  window.NUVEM = {
    AREAS,
    get db() { return db ? banco : null; },
    async iniciar(f) {
      cb = f;
      avisa({ fase: "carregando" });
      try {
        const c = window.FB_CONFIG || {};
        if (!c.apiKey || /COLE/.test(c.apiKey)) throw new Error("Falta a configuração do Firebase em firebase-config.js");
        await carrega("firebase-app-compat.js");
        await Promise.all([carrega("firebase-auth-compat.js"), carrega("firebase-firestore-compat.js")]);
        firebase.initializeApp(c);
        auth = firebase.auth(); db = firebase.firestore();
        db.settings({ ignoreUndefinedProperties: true });   // campos vazios são ignorados, como no armazenamento antigo
        auth.languageCode = "pt";
        auth.onAuthStateChanged((u) => seguirUsuario(u).catch((e) => avisa({ fase: "erro", user: u, erro: e })));
      } catch (e) { avisa({ fase: "erro", erro: e }); }
    },
    async entrar() {
      const p = new firebase.auth.GoogleAuthProvider();
      p.setCustomParameters({ prompt: "select_account" });
      try { await auth.signInWithPopup(p); }
      catch (e) {
        if (e?.code === "auth/popup-blocked" || e?.code === "auth/operation-not-supported-in-this-environment") return auth.signInWithRedirect(p);
        if (e?.code === "auth/popup-closed-by-user" || e?.code === "auth/cancelled-popup-request") return;
        throw e;
      }
    },
    sair: () => auth?.signOut(),
    // o primeiro a entrar assume como responsável (só funciona enquanto não existe nenhum)
    async virarDono() {
      const u = auth.currentUser, b = db.batch();
      b.set(db.doc("config/dono"), { uid: u.uid, email: u.email, desde: Date.now() });
      b.set(db.doc("usuarios/" + u.uid), { nome: u.displayName || u.email, email: u.email, foto: u.photoURL || "", criadoEm: Date.now(), ultimo: Date.now() });
      await b.commit();
      await seguirUsuario(u);
    },
  };
})();
