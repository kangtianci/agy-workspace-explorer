/**
 * 划词与文件引用桥接器。
 *
 * 负责将预览视图中的选中文本、文件路径/文件夹引用通过 `sidecar.ui.addArtifactComment`
 * 注入 Antigravity 对话输入框待发送评论栏；在无宿主对象的独立窗口环境中自动降级为剪贴板复制。
 */

import { pathToFileUri } from './host-adapter.js';
import { pathName, localPath } from '../ui/navigation.js';

let quoteCounter = 0;
const pendingQuotes = new Map();
const removedSubscribers = new Set();

function nextQuoteId() {
  quoteCounter += 1;
  const rand = Math.random().toString(36).slice(2, 8);
  return 'dwe-quote-' + Date.now().toString(36) + '-' + quoteCounter + '-' + rand;
}

function parseQuoteMessage(message) {
  const text = String(message || '');
  const pathMatch = /文件：([^\n]+)/u.exec(text);
  const locationMatch = /位置：([^\n]+)/u.exec(text);
  const origMatch = /原文：\n([\s\S]*?)\nExplorer 引用结束/u.exec(text);
  const absolute = pathMatch ? localPath(pathMatch[1].trim()) || pathMatch[1].trim() : undefined;
  return {
    absolute,
    location: locationMatch ? locationMatch[1].trim() : '',
    original: origMatch ? origMatch[1] : '',
  };
}

function buildSidecarLink(file) {
  if (!file?.absolute) return 'sidecar://agy-workspace-explorer/explorer/';
  return 'sidecar://agy-workspace-explorer/explorer/?file=' + encodeURIComponent(file.absolute);
}

function ensureRemovalBridge() {
  try {
    if (removedSubscribers.size > 0) return;
    if (typeof globalThis.sidecar?.ui?.onArtifactCommentRemoved !== 'function') return;
    globalThis.sidecar.ui.onArtifactCommentRemoved(id => {
      pendingQuotes.delete(id);
      for (const listener of [...removedSubscribers]) {
        try { listener(id); } catch {}
      }
    });
    removedSubscribers.add(() => {});
  } catch {}
}

async function copyFallback(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand?.('copy');
    area.remove();
    return Boolean(ok);
  } catch {
    return false;
  }
}

/**
 * 创建面向 Workbench 与 PopoutApp 的引用输入桥接对象。
 */
export function createQuoteBridge({ notify = () => {} } = {}) {
  ensureRemovalBridge();

  function addArtifactComment(comment, file, selection) {
    const id = nextQuoteId();
    const absolute = file?.absolute || '';
    const title = file?.name || (absolute ? pathName(absolute) : 'Workspace Explorer 引用');
    const sidecarViewLink = buildSidecarLink({ absolute });
    const uri = absolute ? pathToFileUri(absolute) : sidecarViewLink;
    const payload = {
      id,
      uri,
      comment: String(comment || ''),
      selection: typeof selection === 'string' ? selection : '',
      pageTitle: title,
      sidecarViewLink,
      fallbackConversationId: globalThis.sidecar?.conversationId || undefined,
    };
    try {
      if (typeof globalThis.sidecar?.ui?.addArtifactComment === 'function') {
        globalThis.sidecar.ui.addArtifactComment(payload);
        pendingQuotes.set(id, payload);
        notify('info', '已添加到对话框待发送评论');
        return true;
      }
    } catch {}
    void copyFallback(payload.comment);
    pendingQuotes.set(id, payload);
    notify('info', '引用内容已复制到剪贴板');
    return true;
  }

  function insertReferences(items, sessionId) {
    if (!Array.isArray(items) || !items.length) return false;
    const refs = items.map(item => {
      const raw = String(item.path || '');
      const normalized = raw.startsWith('/') ? raw : raw.replaceAll('\\', '/');
      const target = item.folder && !normalized.endsWith('/') ? normalized + '/' : normalized;
      return /\s/u.test(target) ? '@"' + target + '"' : '@' + target;
    });
    const comment = refs.join(' ');
    const first = items[0] || {};
    return addArtifactComment(comment, { absolute: localPath(first.path) || first.path, name: first.name || pathName(first.path) }, comment);
  }

  function getInput(sessionId) {
    return {
      insertQuote(message, meta = {}) {
        const parsed = parseQuoteMessage(message);
        const file = parsed.absolute ? { absolute: parsed.absolute, name: pathName(parsed.absolute) } : null;
        const selection = meta?.detail || parsed.original || parsed.location || meta?.label || '';
        return addArtifactComment(message, file, selection);
      },
      insertText(text) {
        return addArtifactComment(String(text || ''), null, String(text || '').slice(0, 80));
      },
      addFiles(references) {
        const items = (Array.isArray(references) ? references : []).map(ref => {
          const target = String(ref?.clipboardText || ref?.label || '').replace(/^@"?/, '').replace(/"$/, '');
          return { path: target, name: ref?.label, folder: ref?.appearance === 'folder' };
        });
        return insertReferences(items, sessionId);
      },
      async insertComposerItems(items, mode = 'text') {
        const list = Array.isArray(items) ? items : [];
        if (!list.length) return false;
        if (mode === 'reference') {
          return insertReferences(list, sessionId);
        }
        if (mode === 'attachment') {
          // Sidecar 宿主未开放直接注入附件的 API，退化为路径引用并提示。
          const ok = insertReferences(list, sessionId);
          if (ok) notify('info', '已以路径引用形式添加到对话框');
          return ok;
        }
        const text = list.map(item => item.path).filter(Boolean).join('\n');
        if (!text) return false;
        return addArtifactComment(text, null, text.slice(0, 80));
      },
      notify(type, message) {
        notify(type, message);
      },
      focus() {},
      persistDraft() {},
    };
  }

  function revealPendingQuotes(listener) {
    removedSubscribers.add(listener);
    return () => removedSubscribers.delete(listener);
  }

  return { getInput, addArtifactComment, revealPendingQuotes };
}
