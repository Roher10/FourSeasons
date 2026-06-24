:root {
  --ivory: #F6F2EA;
  --paper: #FBF9F4;
  --ink: #2A2622;
  --slate: #5A5249;
  --champ: #B6986A;
  --champ-lt: #D8C29A;
  --line: #E4DCCE;
  --green: #6E7B5A;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

html, body { height: 100%; }

body {
  background: #2E2A26;
  font-family: Georgia, "Times New Roman", serif;
  color: var(--ink);
  -webkit-font-smoothing: antialiased;
}

.sans { font-family: Helvetica, Arial, sans-serif; }

/* ── Phone frame ─────────────────────────────────────── */
.stage {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.phone {
  width: 390px;
  height: 844px;
  max-height: calc(100vh - 40px);
  background: #0A0A0A;
  border-radius: 54px;
  padding: 12px;
  box-shadow: 0 30px 70px rgba(0,0,0,0.55), inset 0 0 0 2px #2a2a2a;
  position: relative;
  flex-shrink: 0;
}

.screen {
  width: 100%;
  height: 100%;
  background: var(--ivory);
  border-radius: 44px;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
}

.notch {
  position: absolute;
  top: 0; left: 50%;
  transform: translateX(-50%);
  width: 150px; height: 30px;
  background: #0A0A0A;
  border-radius: 0 0 18px 18px;
  z-index: 50;
}

.statusbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 13px 26px 4px;
  font-family: Helvetica, Arial, sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: var(--ink);
  z-index: 10;
}

.content {
  flex: 1;
  overflow-y: auto;
  position: relative;
}

.content::-webkit-scrollbar { width: 0; }

.page { padding: 8px 24px 24px; }

/* ── Bottom tab bar ──────────────────────────────────── */
.tabbar {
  display: flex;
  border-top: 1px solid var(--line);
  background: var(--paper);
  padding: 8px 4px 20px;
}

.tab {
  flex: 1;
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 4px 0;
  font-family: Helvetica, Arial, sans-serif;
  font-size: 9.5px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--slate);
  text-decoration: none;
}

.tab.active { color: var(--champ); }
.tab svg { width: 22px; height: 22px; }

/* ── Reusable bits ───────────────────────────────────── */
.eyebrow {
  font-family: Helvetica, Arial, sans-serif;
  font-size: 10px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--champ);
}

.card {
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 20px;
}

.btn {
  width: 100%;
  padding: 15px;
  background: var(--ink);
  color: var(--paper);
  border: none;
  border-radius: 2px;
  font-family: Helvetica, Arial, sans-serif;
  font-size: 13px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  cursor: pointer;
  transition: opacity .2s;
}
.btn:hover { opacity: 0.88; }
.btn:disabled { opacity: 0.35; cursor: not-allowed; }

.btn-ghost {
  background: transparent;
  color: var(--ink);
  border: 1px solid var(--champ);
}

.field {
  width: 100%;
  padding: 12px 14px;
  background: var(--ivory);
  border: 1px solid var(--line);
  border-radius: 2px;
  font-family: Helvetica, Arial, sans-serif;
  font-size: 14px;
  color: var(--ink);
}
.field:focus { outline: none; border-color: var(--champ); }

.label {
  font-family: Helvetica, Arial, sans-serif;
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--slate);
  margin-bottom: 7px;
  display: block;
}

@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; animation: none !important; }
}
