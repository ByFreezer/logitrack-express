const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

async function run() {
  const evidenceDir = path.join(__dirname, 'evidence');
  if (!fs.existsSync(evidenceDir)) {
    fs.mkdirSync(evidenceDir, { recursive: true });
  }

  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  // Emulación de iPhone 14 Pro
  const context = await browser.newContext({
    viewport: { width: 420, height: 900 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
  });

  const page = await context.newPage();

  // Escuchar logs de consola para comprobar ausencia de errores o warnings
  const consoleMessages = [];
  page.on('console', msg => {
    consoleMessages.push({ type: msg.type(), text: msg.text() });
  });

  console.log('Navegando a http://localhost:8100...');
  await page.goto('http://localhost:8100', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // 1. Captura Vista Inicial Móvil
  console.log('Captura 1: Vista móvil inicial');
  await page.screenshot({ path: path.join(evidenceDir, '01_mobile_initial.png') });

  // 2. Captura antes de acción (primer paquete LTK-8921-ES en IN_TRANSIT)
  console.log('Captura 2: Antes de accionar');
  const firstCard = page.locator('app-package-card').first();
  await firstCard.screenshot({ path: path.join(evidenceDir, '02_action_before.png') });

  // 3. Pulsar botón "Inspeccionar" del primer paquete
  console.log('Acción: Clic en Inspeccionar');
  const inspectBtn = firstCard.locator('.inspect-btn');
  await inspectBtn.click();
  await page.waitForTimeout(500);

  console.log('Captura 3: Después de Inspeccionar (estado reactivo cambiado)');
  await page.screenshot({ path: path.join(evidenceDir, '03_mobile_after_inspect.png') });
  await firstCard.screenshot({ path: path.join(evidenceDir, '03b_card_after_inspect.png') });

  // 4. Pulsar botón "Rechazar" en paquete LTK-5512-ES (cuarto paquete)
  console.log('Acción: Clic en Rechazar en paquete 4');
  const fourthCard = page.locator('app-package-card').nth(3);
  const rejectBtn = fourthCard.locator('.reject-btn');
  await rejectBtn.click();
  await page.waitForTimeout(500);
  await fourthCard.screenshot({ path: path.join(evidenceDir, '04_card_after_reject.png') });

  // 5. Búsqueda reactiva en tiempo real (Searchbar)
  console.log('Acción: Buscar LTK-8921');
  const searchInput = page.locator('ion-searchbar input');
  await searchInput.fill('8921');
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(evidenceDir, '05_search_filter.png') });

  // 6. Estado Vacío (@empty)
  console.log('Acción: Buscar código inexistente para @empty');
  await searchInput.fill('LTK-9999-NOEXISTE');
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(evidenceDir, '06_empty_state.png') });

  // Limpiar búsqueda
  await searchInput.fill('');
  await page.waitForTimeout(600);

  // 7. Simular deslizamiento ion-item-sliding
  console.log('Acción: Deslizar ion-item-sliding');
  const slidingItem = page.locator('ion-item-sliding').first();
  await slidingItem.evaluate(el => el.open('end'));
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(evidenceDir, '07_sliding_gesture.png') });
  await slidingItem.evaluate(el => el.close());

  // 8. Captura de Auditoría Lighthouse Final HTML renderizado
  console.log('Capturando reportes de Lighthouse...');
  const lhFinalPage = await browser.newPage({ viewport: { width: 1200, height: 950 } });
  await lhFinalPage.goto('file:///C:/Users/hecto/lighthouse-final.report.html', { waitUntil: 'networkidle' });
  await lhFinalPage.waitForTimeout(1000);
  await lhFinalPage.screenshot({ path: path.join(evidenceDir, '08_lighthouse_final_100.png') });

  // 9. Captura de Auditoría Lighthouse Inicial
  const lhInitPage = await browser.newPage({ viewport: { width: 1200, height: 950 } });
  await lhInitPage.goto('file:///C:/Users/hecto/lighthouse-initial.report.html', { waitUntil: 'networkidle' });
  await lhInitPage.waitForTimeout(1000);
  await lhInitPage.screenshot({ path: path.join(evidenceDir, '09_lighthouse_initial_96.png') });

  // Guardar log de consola verificado
  fs.writeFileSync(
    path.join(evidenceDir, 'console_log.json'),
    JSON.stringify(consoleMessages, null, 2)
  );

  console.log('¡Todas las evidencias capturadas con éxito!');
  await browser.close();
}

run().catch(err => {
  console.error('Error al capturar evidencias:', err);
  process.exit(1);
});
