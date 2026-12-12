const LOCAL_KEY = "bd_state_v1";

export const store = {
  online: false,
  dataPath: "",
  lastSavedAt: null,
  saveError: null,
  onChange: null,

  _setSaved() {
    this.lastSavedAt = new Date();
    this.saveError = null;
    if (this.onChange) this.onChange();
  },

  async info() {
    try {
      const r = await fetch("/api/info", { cache: "no-store" });
      if (!r.ok) throw new Error("http " + r.status);
      const j = await r.json();
      this.online = true;
      this.dataPath = j.dataPath || "";
      return j;
    } catch (e) {
      this.online = false;
      this.dataPath = "";
      return null;
    }
  },

  async load() {
    try {
      const r = await fetch("/api/state", { cache: "no-store" });
      if (!r.ok) throw new Error("http " + r.status);
      const j = await r.json();
      this.online = true;
      if (j.corrupt) return { state: null, corrupt: true, backup: j.backup };
      if (!j.exists) return { state: null };
      return { state: j.data };
    } catch (e) {
      this.online = false;
      let raw = null;
      try { raw = localStorage.getItem(LOCAL_KEY); } catch (_) { raw = null; }
      if (!raw) return { state: null, offline: true };
      try { return { state: JSON.parse(raw), offline: true }; }
      catch (_) { return { state: null, offline: true }; }
    }
  },

  async save(state) {
    const text = JSON.stringify(state);
    if (!this.online) {
      try { localStorage.setItem(LOCAL_KEY, text); } catch (_) { }
      return { ok: false, error: "未连接本地数据服务" };
    }
    try {
      const r = await fetch("/api/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: text
      });
      if (!r.ok) throw new Error("http " + r.status);
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || "save failed");
      this._setSaved();
      try { localStorage.setItem(LOCAL_KEY, text); } catch (_) { }
      return { ok: true };
    } catch (e) {
      this.saveError = e.message;
      try { localStorage.setItem(LOCAL_KEY, text); } catch (_) { }
      if (this.onChange) this.onChange();
      return { ok: false, error: e.message };
    }
  }
};