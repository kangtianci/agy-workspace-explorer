/**
 * 跨平台系统级独立预览窗口启动器。
 *
 * 优先探测本机 Edge / Chrome / Chromium（支持通过 `AGY_BROWSER_EXE` 覆盖路径），
 * 以无地址栏 `--app=` 独立窗口及隔离 profile 目录启动，失败时降级为系统默认浏览器打开。
 */

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { resolveDataDir } from './state-store.js';

/**
 * 按平台常见安装路径或环境变量查找支持 `--app` 模式的 Chromium 内核浏览器可执行文件。
 */
export function findBrowserAppExecutable({ platform = process.platform, env = process.env, exists = existsSync } = {}) {
  if (platform === 'win32') {
    const candidates = [
      env.AGY_BROWSER_EXE,
      join(env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      join(env.PROGRAMFILES || 'C:\\Program Files', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      join(env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', 'Google', 'Chrome', 'Application', 'chrome.exe'),
      join(env.PROGRAMFILES || 'C:\\Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe'),
      join(env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
      join(env.LOCALAPPDATA || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    ];
    return candidates.find(candidate => candidate && exists(candidate)) || null;
  }
  if (platform === 'darwin') {
    const candidates = [
      env.AGY_BROWSER_EXE,
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
    ];
    return candidates.find(candidate => candidate && exists(candidate)) || null;
  }
  if (env.AGY_BROWSER_EXE && exists(env.AGY_BROWSER_EXE)) return env.AGY_BROWSER_EXE;
  const chromiumNames = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge'];
  for (const name of chromiumNames) {
    const dirs = (env.PATH || '').split(platform === 'win32' ? ';' : ':').filter(Boolean);
    const exeNames = platform === 'win32' ? [`${name}.exe`, `${name}.cmd`] : [name];
    for (const dir of dirs) {
      for (const exe of exeNames) {
        const full = join(dir, exe);
        if (exists(full)) return full;
      }
    }
  }
  return null;
}

/**
 * 根据本机浏览器探测结果构建独立预览窗口启动命令行与隔离用户数据目录。
 */
export function buildStandaloneWindowPlan({
  url,
  winId,
  width = 1080,
  height = 760,
  dataDir,
  platform = process.platform,
  env = process.env,
  exists = existsSync,
}) {
  const profileDir = join(resolveDataDir(dataDir), 'popout-profile', winId);
  const browserExe = findBrowserAppExecutable({ platform, env, exists });
  if (browserExe) {
    const args = [
      `--app=${url}`,
      `--window-size=${width},${height}`,
      `--user-data-dir=${profileDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-features=TranslateUI',
      '--window-name=Workspace Explorer Preview',
    ];
    return { mode: 'app', command: browserExe, args, profileDir };
  }
  if (platform === 'win32') {
    return {
      mode: 'browser-fallback',
      command: 'cmd.exe',
      args: ['/c', 'start', '', url],
      profileDir,
    };
  }
  if (platform === 'darwin') {
    return { mode: 'browser-fallback', command: 'open', args: [url], profileDir };
  }
  return { mode: 'browser-fallback', command: 'xdg-open', args: [url], profileDir };
}

/**
 * 拉起独立的系统预览窗口进程（设置 `dryRun=true` 时仅返回启动计划用于调试/单测）。
 */
export function launchStandaloneWindow({
  url,
  winId,
  width = 1080,
  height = 760,
  dataDir,
  platform = process.platform,
  env = process.env,
  exists = existsSync,
  spawnFn = spawn,
  dryRun = false,
}) {
  const plan = buildStandaloneWindowPlan({ url, winId, width, height, dataDir, platform, env, exists });
  if (dryRun) {
    return { ok: true, dryRun: true, winId, mode: plan.mode, executable: plan.command, args: plan.args, pid: null };
  }
  if (plan.mode === 'app') {
    try {
      mkdirSync(plan.profileDir, { recursive: true });
    } catch {
      // Profile directory creation is best-effort.
    }
  }
  const child = spawnFn(plan.command, plan.args, {
    detached: true,
    stdio: 'ignore',
    windowsHide: plan.mode !== 'app',
    env,
  });
  child.unref?.();
  return {
    ok: true,
    dryRun: false,
    winId,
    mode: plan.mode,
    executable: plan.command,
    args: plan.args,
    pid: child.pid ?? null,
  };
}
