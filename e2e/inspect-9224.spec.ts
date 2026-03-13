import { test, expect } from '@playwright/test';

test('inspect localhost:9224 content', async ({ page }) => {
  await page.goto('http://localhost:9224');

  // 等待页面加载
  await page.waitForLoadState('networkidle');

  // 找到 iframe
  const iframeLocator = page.locator('/html/body/chat-app/main/side-navigation-v2/bard-sidenav-container/bard-sidenav-content/div[2]/div/div[2]/chat-window/immersive-panel/code-immersive-panel/div/web-preview/div/div/iframe');

  // 等待 iframe 可见
  await expect(iframeLocator).toBeVisible();

  // 获取 iframe 的内容框架
  const frame = await iframeLocator.contentFrame();

  if (frame) {
    // 在 iframe 内部获取 /html/body/main 的内容
    const main = frame.locator('/html/body/main');

    // 获取文本内容
    const text = await main.innerText();
    console.log('===== Main Content Text =====');
    console.log(text);

    // 获取 HTML 内容
    const html = await main.innerHTML();
    console.log('===== Main Content HTML =====');
    console.log(html);
  } else {
    console.log('无法获取 iframe 内容框架');
  }
});
