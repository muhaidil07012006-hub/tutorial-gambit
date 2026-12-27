// Client wrapper untuk berkomunikasi dengan Web Worker Grandmaster Engine

class EngineClient {
  constructor() {
    this.worker = null;
    this.reqId = 0;
    this.pending = new Map();
  }

  init() {
    if (!this.worker && typeof Worker !== 'undefined') {
      this.worker = new Worker(new URL('./engineWorker.js', import.meta.url), {
        type: 'module',
      });
      this.worker.onmessage = (e) => {
        const { id, type, result, error } = e.data || {};
        const handler = this.pending.get(id);
        if (!handler) return;
        this.pending.delete(id);
        if (type === 'error') {
          handler.reject(new Error(error || 'Engine error'));
        } else {
          handler.resolve(result);
        }
      };
      this.worker.onerror = (err) => {
        for (const [, handler] of this.pending.entries()) {
          handler.reject(err);
        }
        this.pending.clear();
      };
    }
  }

  search(fen, options = {}) {
    this.init();
    const id = ++this.reqId;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.worker.postMessage({ id, type: 'search', fen, options });
    });
  }

  terminate() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
      this.pending.clear();
    }
  }
}

export const gmEngine = new EngineClient();
