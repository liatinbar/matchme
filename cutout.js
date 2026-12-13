/* Match | Me automatic cut-out: removes the background around a garment photo in the browser.
   Uses U²-Net (u2netp, Apache-2.0) on ONNX Runtime Web; nothing is uploaded anywhere.
   MMCutout.run(canvas) → Promise<canvas with transparent background> (rejects if it can't run). */
(() => {
  const here = (document.currentScript && document.currentScript.src) || location.href;
  const base = new URL(".", here).href;
  let session = null, loading = null;
  function loadScript(src) {
    return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("load " + src)); document.head.appendChild(s); });
  }
  async function getSession() {
    if (session) return session;
    if (!loading) loading = (async () => {
      if (!window.ort) await loadScript(base + "vendor/ort/ort.wasm.min.js");
      ort.env.wasm.wasmPaths = base + "vendor/ort/";
      ort.env.wasm.numThreads = 1;
      session = await ort.InferenceSession.create(base + "vendor/u2netp.onnx", { executionProviders: ["wasm"] });
      return session;
    })().catch((e) => { loading = null; throw e; });
    return loading;
  }
  async function run(src) {
    const S = 320, sess = await getSession();
    const t = document.createElement("canvas"); t.width = S; t.height = S;
    const tx = t.getContext("2d"); tx.drawImage(src, 0, 0, S, S);
    const px = tx.getImageData(0, 0, S, S).data;
    let mx = 1; for (let k = 0; k < px.length; k += 4) mx = Math.max(mx, px[k], px[k + 1], px[k + 2]);
    const mean = [0.485, 0.456, 0.406], std = [0.229, 0.224, 0.225], input = new Float32Array(3 * S * S);
    for (let i = 0; i < S * S; i++) for (let c = 0; c < 3; c++) input[c * S * S + i] = (px[i * 4 + c] / mx - mean[c]) / std[c];
    const out = await sess.run({ [sess.inputNames[0]]: new ort.Tensor("float32", input, [1, 3, S, S]) });
    const m = out[sess.outputNames[0]].data;
    let lo = Infinity, hi = -Infinity; for (const v of m) { if (v < lo) lo = v; if (v > hi) hi = v; }
    const mask = document.createElement("canvas"); mask.width = S; mask.height = S;
    const mctx = mask.getContext("2d"), mi = mctx.createImageData(S, S);
    for (let i = 0; i < S * S; i++) {
      let a = (m[i] - lo) / ((hi - lo) || 1);
      a = Math.min(1, Math.max(0, (a - 0.15) / 0.6)); // firm up the edges a little
      mi.data[i * 4 + 3] = Math.round(a * 255);
    }
    keepMain(mi.data, S);
    mctx.putImageData(mi, 0, 0);
    const res = document.createElement("canvas"); res.width = src.width; res.height = src.height;
    const r = res.getContext("2d");
    r.drawImage(mask, 0, 0, src.width, src.height);
    r.globalCompositeOperation = "source-in";
    r.drawImage(src, 0, 0);
    // how much of the frame is the item: a near-empty or near-full mask means the model didn't find it
    let on = 0; for (let i = 0; i < S * S; i++) if (mi.data[i * 4 + 3] > 128) on++;
    const share = on / (S * S);
    if (share < 0.02 || share > 0.97) throw new Error("no item found");
    return res;
  }
  /* keep the main item only: drop small separate blobs (a mirror edge, a door handle) */
  function keepMain(d, S) {
    const lab = new Int32Array(S * S), sizes = [0]; let n = 0;
    for (let i = 0; i < S * S; i++) {
      if (lab[i] || d[i * 4 + 3] < 100) continue;
      n++; let size = 0; const st = [i]; lab[i] = n;
      while (st.length) { const p = st.pop(); size++; const x = p % S;
        for (const q of [x > 0 ? p - 1 : -1, x < S - 1 ? p + 1 : -1, p - S, p + S]) if (q >= 0 && q < S * S && !lab[q] && d[q * 4 + 3] >= 100) { lab[q] = n; st.push(q); } }
      sizes.push(size);
    }
    if (n < 2) return;
    const big = Math.max(...sizes);
    for (let i = 0; i < S * S; i++) { const l = lab[i]; if (l && sizes[l] < big * 0.12) d[i * 4 + 3] = 0; }
  }
  window.MMCutout = { run, warm: () => getSession().catch(() => {}) };
})();
