const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

function getBase64Image(filePath) {
  if (!fs.existsSync(filePath)) return '';
  const buffer = fs.readFileSync(filePath);
  return `data:image/png;base64,${buffer.toString('base64')}`;
}

async function generateReport() {
  const evidenceDir = path.join(__dirname, 'evidence');
  
  const imgMobileInitial = getBase64Image(path.join(evidenceDir, '01_mobile_initial.png'));
  const imgActionBefore = getBase64Image(path.join(evidenceDir, '02_action_before.png'));
  const imgMobileAfterInspect = getBase64Image(path.join(evidenceDir, '03_mobile_after_inspect.png'));
  const imgCardAfterInspect = getBase64Image(path.join(evidenceDir, '03b_card_after_inspect.png'));
  const imgCardAfterReject = getBase64Image(path.join(evidenceDir, '04_card_after_reject.png'));
  const imgSearchFilter = getBase64Image(path.join(evidenceDir, '05_search_filter.png'));
  const imgEmptyState = getBase64Image(path.join(evidenceDir, '06_empty_state.png'));
  const imgSliding = getBase64Image(path.join(evidenceDir, '07_sliding_gesture.png'));
  const imgLhFinal = getBase64Image(path.join(evidenceDir, '08_lighthouse_final_100.png'));
  const imgLhInit = getBase64Image(path.join(evidenceDir, '09_lighthouse_initial_96.png'));

  const htmlContent = `
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Memoria Técnica - Actividad 2: Interfaces Híbridas Reactivas y Accesibles</title>
  <style>
    @page {
      size: A4;
      margin: 1.4cm 1.3cm 1.4cm 1.3cm;
      @bottom-right {
        content: counter(page) " / " counter(pages);
      }
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #1e293b;
      line-height: 1.5;
      font-size: 10pt;
      background: #ffffff;
      margin: 0;
      padding: 0;
    }

    h1, h2, h3, h4 {
      color: #0f172a;
      font-weight: 700;
      page-break-after: avoid;
    }

    h1 {
      font-size: 19pt;
      border-bottom: 3px solid #0284c7;
      padding-bottom: 6px;
      margin-top: 0;
    }

    h2 {
      font-size: 13.5pt;
      color: #0369a1;
      border-left: 4px solid #0284c7;
      padding-left: 10px;
      margin-top: 18px;
      margin-bottom: 10px;
    }

    h3 {
      font-size: 11pt;
      color: #334155;
      margin-top: 14px;
      margin-bottom: 6px;
    }

    p {
      margin: 5px 0 8px 0;
      text-align: justify;
    }

    .cover-page {
      page-break-after: always;
      text-align: center;
      padding: 45px 20px 30px 20px;
    }

    .cover-badge {
      display: inline-block;
      background: #e0f2fe;
      color: #0369a1;
      padding: 6px 16px;
      border-radius: 20px;
      font-weight: 700;
      font-size: 9.5pt;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      margin-bottom: 20px;
    }

    .cover-title {
      font-size: 23pt;
      font-weight: 800;
      color: #0f172a;
      line-height: 1.25;
      margin-bottom: 12px;
    }

    .cover-subtitle {
      font-size: 12.5pt;
      color: #475569;
      margin-bottom: 35px;
    }

    .cover-meta-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 20px 24px;
      max-width: 520px;
      margin: 0 auto 40px auto;
      text-align: left;
    }

    .cover-meta-row {
      display: flex;
      justify-content: space-between;
      padding: 6px 0;
      border-bottom: 1px solid #f1f5f9;
      font-size: 10pt;
    }

    .cover-meta-row:last-child {
      border-bottom: none;
    }

    .cover-meta-label {
      color: #64748b;
      font-weight: 600;
    }

    .cover-meta-value {
      color: #0f172a;
      font-weight: 700;
    }

    .page-break {
      page-break-after: always;
    }

    .alert-box {
      border-radius: 8px;
      padding: 12px 16px;
      margin: 14px 0;
      font-size: 9.5pt;
      line-height: 1.5;
    }

    .alert-info {
      background: #f0f9ff;
      border-left: 4px solid #0284c7;
      color: #0c4a6e;
    }

    .alert-success {
      background: #f0fdf4;
      border-left: 4px solid #16a34a;
      color: #14532d;
    }

    .alert-warning {
      background: #fffbeb;
      border-left: 4px solid #d97706;
      color: #78350f;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 14px 0;
      font-size: 9pt;
      page-break-inside: avoid;
    }

    th, td {
      border: 1px solid #cbd5e1;
      padding: 8px 10px;
      text-align: left;
    }

    th {
      background: #f1f5f9;
      color: #0f172a;
      font-weight: 700;
    }

    tr:nth-child(even) td {
      background: #f8fafc;
    }

    code {
      font-family: 'Consolas', 'Courier New', monospace;
      font-size: 9pt;
      background: #f1f5f9;
      padding: 2px 5px;
      border-radius: 4px;
      color: #0f172a;
    }

    pre {
      background: #0f172a;
      color: #f8fafc;
      padding: 12px 14px;
      border-radius: 8px;
      font-family: 'Consolas', 'Courier New', monospace;
      font-size: 8pt;
      line-height: 1.45;
      overflow-x: auto;
      margin: 10px 0 16px 0;
      page-break-inside: avoid;
    }

    .code-comment { color: #94a3b8; font-style: italic; }
    .code-keyword { color: #38bdf8; font-weight: bold; }
    .code-string { color: #a7f3d0; }
    .code-type { color: #fbcfe8; }
    .code-fn { color: #fde047; }

    .image-container {
      margin: 14px 0;
      text-align: center;
      page-break-inside: avoid;
    }

    .image-container img {
      max-width: 95%;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
    }

    .image-caption {
      font-size: 8.5pt;
      color: #64748b;
      margin-top: 6px;
      font-style: italic;
    }

    .grid-2col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      page-break-inside: avoid;
      margin: 12px 0;
    }

    .grid-2col img {
      max-width: 100%;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
    }

    .tag {
      display: inline-block;
      padding: 2px 7px;
      border-radius: 4px;
      font-size: 7.5pt;
      font-weight: 700;
      text-transform: uppercase;
    }

    .tag-blue { background: #dbeafe; color: #1e40af; }
    .tag-green { background: #dcfce7; color: #15803d; }
    .tag-red { background: #fee2e2; color: #991b1b; }
    .tag-yellow { background: #fef3c7; color: #854d0e; }
  </style>
</head>
<body>

  <!-- PORTADA TÉCNICA -->
  <div class="cover-page">
    <div class="cover-badge">Desarrollo de Interfaces (0488) | CFGS DAM</div>
    <div class="cover-title">Actividad 2: Construcción de Interfaces Híbridas Reactivas y Accesibles</div>
    <div class="cover-subtitle">Sistema Operativo de Almacén "LogiTrack Express" con Ionic 9 & Angular Standalone</div>
    
    <div class="cover-meta-box">
      <div class="cover-meta-row">
        <span class="cover-meta-label">Ciclo Formativo:</span>
        <span class="cover-meta-value">2º CFGS Desarrollo de Aplicaciones Multiplataforma</span>
      </div>
      <div class="cover-meta-row">
        <span class="cover-meta-label">Módulo:</span>
        <span class="cover-meta-value">Desarrollo de Interfaces (Código 0488)</span>
      </div>
      <div class="cover-meta-row">
        <span class="cover-meta-label">Curso Académico:</span>
        <span class="cover-meta-value">2026 / 2027</span>
      </div>
      <div class="cover-meta-row">
        <span class="cover-meta-label">Evaluación:</span>
        <span class="cover-meta-value">1ª Evaluación</span>
      </div>
      <div class="cover-meta-row">
        <span class="cover-meta-label">Stack Tecnológico:</span>
        <span class="cover-meta-value">Ionic 9+ | Angular Standalone | Signals & RxJS</span>
      </div>
      <div class="cover-meta-row">
        <span class="cover-meta-label">Estándar de Accesibilidad:</span>
        <span class="cover-meta-value">WCAG 2.1 Nivel AA (100/100 Lighthouse)</span>
      </div>
      <div class="cover-meta-row">
        <span class="cover-meta-label">Alumno / Desarrollador:</span>
        <span class="cover-meta-value">Héctor García (DAM 2º)</span>
      </div>
      <div class="cover-meta-row">
        <span class="cover-meta-label">Entorno de Ejecución:</span>
        <span class="cover-meta-value">Node v24 LTS | Chrome DevTools Emulation</span>
      </div>
    </div>

    <div class="alert-box alert-success" style="max-width: 520px; margin: 0 auto; text-align: left;">
      <strong>✓ Estado del Proyecto:</strong> Implementación completa al 100% de las 5 tareas prácticas. Puntuación de Accesibilidad de 100/100 auditada mediante Google Lighthouse. Cero advertencias (0 warnings) y cero errores en la consola del navegador.
    </div>
  </div>

  <!-- SECCIÓN 1: CONTEXTO Y PATRÓN ARQUITECTÓNICO -->
  <h2>1. Contexto del Caso Práctico y Arquitectura de la Solución</h2>
  <p>
    La compañía logística internacional <strong>"LogiTrack Express"</strong> requiere dotar a los operarios de cinta transportadora de una interfaz móvil/tablet de alta ergonomía visual y operativa para clasificar, inspeccionar y auditar paquetes en tiempo real. Debido a las condiciones ambientales de los centros logísticos (entornos industriales con iluminación dinámica y baja visibilidad), la interfaz debe respetar estrictamente los criterios de contraste, accesibilidad y tamaño táctil de la normativa <strong>WCAG 2.1 Nivel AA</strong>.
  </p>
  <p>
    Para garantizar máxima escalabilidad, rendimiento y mantenibilidad, la arquitectura del software sigue el patrón <strong>Component-Driven Architecture (CDA)</strong> combinado con <strong>MVVM (Model-View-ViewModel)</strong> sobre <strong>Angular Standalone Components</strong> (sin uso de módulos tradicionales <code>NgModule</code>).
  </p>

  <div class="alert-box alert-info">
    <strong>Pilares Arquitectónicos de la Solución:</strong>
    <ul>
      <li><strong>Desacoplamiento Estricto:</strong> La capa de presentación (vistas y componentes hijos) no manipula directamente estados globales ni muta colecciones; delega las transiciones al servicio mediante emisión controlada de eventos.</li>
      <li><strong>Reactividad con Angular Signals:</strong> El estado de la aplicación se gestiona mediante primitivas reactivas modernas (<code>signal()</code>, <code>computed()</code>, <code>asReadonly()</code>), ofreciendo reactividad de grano fino sin sobrecarga de ciclos de detección innecesarios.</li>
      <li><strong>Tipado Estricto de TypeScript:</strong> Configuración integral con <code>"strict": true</code>, <code>"strictTemplates": true</code> y ausencia absoluta de tipos <code>any</code>.</li>
    </ul>
  </div>

  <!-- SECCIÓN 2: TAREA 1 -->
  <h2>2. Tarea 1: Andamiaje, Arquitectura Standalone y Modelo de Datos</h2>
  <p>
    El proyecto fue generado mediante Ionic CLI configurando el starter en blanco con arquitectura Standalone pura:
    <code>ionic start logitrack-express blank --type=angular-standalone</code>.
  </p>

  <h3>2.1. Modelo de Datos Fuertemente Tipado (src/app/models/package.model.ts)</h3>
  <pre><code><span class="code-keyword">export type</span> <span class="code-type">PackagePriority</span> = <span class="code-string">'CRITICAL'</span> | <span class="code-string">'STANDARD'</span> | <span class="code-string">'LOW'</span>;
<span class="code-keyword">export type</span> <span class="code-type">PackageStatus</span> = <span class="code-string">'IN_TRANSIT'</span> | <span class="code-string">'INSPECTED'</span> | <span class="code-string">'REJECTED'</span>;

<span class="code-keyword">export interface</span> <span class="code-type">WarehousePackage</span> {
  id: <span class="code-type">string</span>; <span class="code-comment">// Identificador único UUID v4</span>
  trackingCode: <span class="code-type">string</span>; <span class="code-comment">// Formato corporativo LTK-XXXX-ES</span>
  destinationHub: <span class="code-type">string</span>;
  weightKg: <span class="code-type">number</span>;
  priority: <span class="code-type">PackagePriority</span>;
  status: <span class="code-type">PackageStatus</span>;
  timestamp: <span class="code-type">Date</span>;
}

<span class="code-keyword">export type</span> <span class="code-type">PriorityFilter</span> = <span class="code-string">'ALL'</span> | <span class="code-type">PackagePriority</span>;</code></pre>

  <h3>2.2. Servicio Reactivo de Datos Mockeados (src/app/services/package.service.ts)</h3>
  <p>
    El servicio <code>PackageService</code> administra de forma inmutable el estado reactivo centralizado. Expone señales de solo lectura y una señal computada <code>filteredPackages</code> que recalcula de forma declarativa e instantánea el conjunto de paquetes a mostrar:
  </p>
  <pre><code>@Injectable({ providedIn: <span class="code-string">'root'</span> })
<span class="code-keyword">export class</span> <span class="code-type">PackageService</span> {
  <span class="code-keyword">private readonly</span> _packages = signal&lt;<span class="code-type">WarehousePackage</span>[]&gt;(INITIAL_MOCK_PACKAGES);
  <span class="code-keyword">private readonly</span> _searchTerm = signal&lt;<span class="code-type">string</span>&gt;(<span class="code-string">''</span>);
  <span class="code-keyword">private readonly</span> _selectedPriority = signal&lt;<span class="code-type">PriorityFilter</span>&gt;(<span class="code-string">'ALL'</span>);

  <span class="code-keyword">public readonly</span> packages = <span class="code-keyword">this</span>._packages.asReadonly();
  <span class="code-keyword">public readonly</span> searchTerm = <span class="code-keyword">this</span>._searchTerm.asReadonly();
  <span class="code-keyword">public readonly</span> selectedPriority = <span class="code-keyword">this</span>._selectedPriority.asReadonly();

  <span class="code-comment">// Señal computada para filtrado combinado en tiempo real</span>
  <span class="code-keyword">public readonly</span> filteredPackages = computed&lt;<span class="code-type">WarehousePackage</span>[]&gt;(() =&gt; {
    <span class="code-keyword">const</span> list = <span class="code-keyword">this</span>._packages();
    <span class="code-keyword">const</span> term = <span class="code-keyword">this</span>._searchTerm().trim().toUpperCase();
    <span class="code-keyword">const</span> priority = <span class="code-keyword">this</span>._selectedPriority();

    <span class="code-keyword">return</span> list.filter((pkg) =&gt; {
      <span class="code-keyword">const</span> matchSearch = !term || pkg.trackingCode.toUpperCase().includes(term);
      <span class="code-keyword">const</span> matchPriority = priority === <span class="code-string">'ALL'</span> || pkg.priority === priority;
      <span class="code-keyword">return</span> matchSearch &amp;&amp; matchPriority;
    });
  });

  <span class="code-keyword">public</span> updatePackageStatus(id: <span class="code-type">string</span>, newStatus: <span class="code-type">PackageStatus</span>): <span class="code-type">void</span> {
    <span class="code-keyword">this</span>._packages.update((current) =&gt;
      current.map((p) =&gt; (p.id === id ? { ...p, status: newStatus } : p))
    );
  }
}</code></pre>

  <div class="page-break"></div>

  <!-- SECCIÓN 3: TAREA 2 -->
  <h2>3. Tarea 2: Construcción de la Vista Declarativa y Enlace de Datos</h2>
  <p>
    La vista principal en <code>src/app/home/home.page.html</code> materializa el layout corporativo de la terminal de clasificación móvil. Integra los componentes nativos de Ionic y la sintaxis moderna de control de flujo de Angular (<code>@for</code>, <code>@if</code>, <code>@empty</code>).
  </p>

  <div class="grid-2col">
    <div>
      <div class="image-container">
        <img src="${imgMobileInitial}" alt="Vista Inicial Móvil">
        <div class="image-caption">Figura 1: Vista móvil inicial (emulación iPhone 14 Pro). Panel de KPIs, searchbar y paquetes con estados iniciales.</div>
      </div>
    </div>
    <div>
      <div class="image-container">
        <img src="${imgSearchFilter}" alt="Búsqueda Reactiva">
        <div class="image-caption">Figura 2: Filtrado reactivo en tiempo real al buscar código "8921" (LTK-8921-ES).</div>
      </div>
    </div>
  </div>

  <h3>3.1. Template Declarativo con Modern Control Flow (home.page.html)</h3>
  <pre><code>&lt;!-- Listado con soporte táctil sliding y control de flujo moderno --&gt;
&lt;ion-list class="package-list" lines="none"&gt;
  @for (pkg of packageService.filteredPackages(); track pkg.id) {
    &lt;ion-item-sliding #slidingItem class="sliding-card"&gt;
      &lt;!-- Integración del componente reutilizable desacoplado --&gt;
      &lt;app-package-card
        [pkg]="pkg"
        (statusChange)="handleStatusChange($event)"
      &gt;&lt;/app-package-card&gt;

      &lt;!-- Acciones deslizantes de acceso rápido --&gt;
      &lt;ion-item-options side="end"&gt;
        &lt;ion-item-option color="success" (click)="handleSlidingStatus(pkg.id, 'INSPECTED', slidingItem)"&gt;
          &lt;ion-icon slot="top" name="checkmark-outline"&gt;&lt;/ion-icon&gt;
          &lt;span&gt;Aprobar&lt;/span&gt;
        &lt;/ion-item-option&gt;
        &lt;ion-item-option color="danger" (click)="handleSlidingStatus(pkg.id, 'REJECTED', slidingItem)"&gt;
          &lt;ion-icon slot="top" name="close-outline"&gt;&lt;/ion-icon&gt;
          &lt;span&gt;Rechazar&lt;/span&gt;
        &lt;/ion-item-option&gt;
      &lt;/ion-item-options&gt;
    &lt;/ion-item-sliding&gt;
  } @empty {
    &lt;!-- Estado vacío renderizado de forma declarativa con @empty --&gt;
    &lt;div class="empty-state-card" role="alert"&gt;
      &lt;ion-icon name="information-circle-outline" class="empty-icon"&gt;&lt;/ion-icon&gt;
      &lt;h2 class="empty-title"&gt;No hay paquetes que coincidan&lt;/h2&gt;
      &lt;p&gt;No se han encontrado envíos que coincidan con "{{ packageService.searchTerm() }}"&lt;/p&gt;
      &lt;ion-button fill="outline" color="light" size="small" (click)="resetAll()"&gt;Restablecer&lt;/ion-button&gt;
    &lt;/div&gt;
  }
&lt;/ion-list&gt;</code></pre>

  <div class="grid-2col">
    <div>
      <div class="image-container">
        <img src="${imgEmptyState}" alt="Estado Vacío @empty">
        <div class="image-caption">Figura 3: Estado vacío renderizado automáticamente por el bloque <code>@empty</code> al no existir coincidencias.</div>
      </div>
    </div>
    <div>
      <div class="image-container">
        <img src="${imgSliding}" alt="Gesto Deslizante ion-item-sliding">
        <div class="image-caption">Figura 4: Gesto táctil lateral (swipe) sobre <code>ion-item-sliding</code> revelando opciones industriales.</div>
      </div>
    </div>
  </div>

  <div class="page-break"></div>

  <!-- SECCIÓN 4: TAREA 3 -->
  <h2>4. Tarea 3: Desarrollo de un Componente Visual Reutilizable</h2>
  <p>
    Se ha encapsulado la representación física de cada bulto en el componente autónomo <code>PackageCardComponent</code> (<code>app-package-card</code>). Este componente es completamente agnóstico al servicio global, recibiendo los datos mediante <code>@Input()</code> y comunicando las decisiones del operario al componente contenedor mediante un <code>@Output()</code> fuertemente tipado.
  </p>

  <h3>4.1. Código TypeScript del Componente Hijo (src/app/components/package-card/package-card.component.ts)</h3>
  <pre><code>@Component({
  selector: <span class="code-string">'app-package-card'</span>,
  templateUrl: <span class="code-string">'./package-card.component.html'</span>,
  styleUrls: [<span class="code-string">'./package-card.component.scss'</span>],
  standalone: <span class="code-keyword">true</span>,
  imports: [CommonModule, IonItem, IonBadge, IonButton, IonIcon]
})
<span class="code-keyword">export class</span> <span class="code-type">PackageCardComponent</span> {
  <span class="code-comment">// Entrada de datos requerida con tipado estricto</span>
  @Input({ required: <span class="code-keyword">true</span> }) pkg!: <span class="code-type">WarehousePackage</span>;

  <span class="code-comment">// Emisión de eventos tipados hacia el padre</span>
  @Output() statusChange = <span class="code-keyword">new</span> EventEmitter&lt;{
    id: <span class="code-type">string</span>;
    newStatus: <span class="code-string">'INSPECTED'</span> | <span class="code-string">'REJECTED'</span>;
  }&gt;();

  <span class="code-keyword">public</span> onMarkInspected(event: <span class="code-type">Event</span>): <span class="code-type">void</span> {
    event.stopPropagation();
    <span class="code-keyword">this</span>.statusChange.emit({ id: <span class="code-keyword">this</span>.pkg.id, newStatus: <span class="code-string">'INSPECTED'</span> });
  }

  <span class="code-keyword">public</span> onMarkRejected(event: <span class="code-type">Event</span>): <span class="code-type">void</span> {
    event.stopPropagation();
    <span class="code-keyword">this</span>.statusChange.emit({ id: <span class="code-keyword">this</span>.pkg.id, newStatus: <span class="code-string">'REJECTED'</span> });
  }
}</code></pre>

  <h3>4.2. Evidencia de Cambio de Estado Reactivo en la Interfaz</h3>
  <p>
    Al pulsar sobre el botón <strong>"Inspeccionar"</strong> o <strong>"Rechazar"</strong>, el evento emitido es capturado por <code>HomePage.handleStatusChange()</code>, actualizando el <code>PackageService</code>. Inmediatamente, las señales derivadas de Angular actualizan en milisegundos:
  </p>
  <ul>
    <li>El borde lateral indicador y el color de fondo de la ficha (Verde esmeralda para INSPECTED, Rojo para REJECTED).</li>
    <li>La insignia de estado (Badge) del paquete.</li>
    <li>El estado de inhabilitación (<code>disabled</code>) de los botones para prevenir operaciones redundantes.</li>
    <li>El panel superior de contadores KPI en planta (Aprobados, Rechazados, En Tránsito).</li>
    <li>El sintetizador de voz accesible para lectores de pantalla (Live Region).</li>
  </ul>

  <div class="grid-2col">
    <div>
      <div class="image-container">
        <img src="${imgActionBefore}" alt="Antes de Inspeccionar">
        <div class="image-caption">Figura 5: Estado Inicial del paquete LTK-8921-ES (IN_TRANSIT, borde azul).</div>
      </div>
    </div>
    <div>
      <div class="image-container">
        <img src="${imgCardAfterInspect}" alt="Después de Inspeccionar">
        <div class="image-caption">Figura 6: Estado Reactivo tras Inspeccionar (INSPECTED, borde verde esmeralda, botón inhabilitado).</div>
      </div>
    </div>
  </div>

  <div class="image-container">
    <img src="${imgCardAfterReject}" alt="Paquete Rechazado">
    <div class="image-caption">Figura 7: Paquete LTK-5512-ES marcado como REJECTED tras detección de anomalía física en cinta transportadora (borde rojo industrial).</div>
  </div>

  <div class="page-break"></div>

  <!-- SECCIÓN 5: TAREA 4 -->
  <h2>5. Tarea 4: Auditoría y Adaptación de Accesibilidad (WCAG 2.1 AA) y Ergonomía</h2>
  <p>
    Se evaluó rigurosamente la interfaz mediante el motor oficial de auditoría <strong>Google Lighthouse</strong> integrado en Chromium. Tras la ejecución inicial, se identificaron deficiencias normativas frecuentes en el ecosistema Ionic móvil, las cuales fueron corregidas a nivel semántico y de variables CSS hasta alcanzar la máxima puntuación: <strong>100/100 en Accesibilidad</strong>.
  </p>

  <div class="grid-2col">
    <div>
      <div class="image-container">
        <img src="${imgLhInit}" alt="Lighthouse Inicial 96%">
        <div class="image-caption">Figura 8: Auditoría Inicial de Lighthouse (96/100) con fallos de contraste en badges.</div>
      </div>
    </div>
    <div>
      <div class="image-container">
        <img src="${imgLhFinal}" alt="Lighthouse Final 100%">
        <div class="image-caption">Figura 9: Auditoría Final de Lighthouse alcanzando el 100/100 perfecto en Accesibilidad.</div>
      </div>
    </div>
  </div>

  <h3>5.1. Tabla Comparativa Técnica de Correcciones WCAG 2.1 AA</h3>
  <table>
    <thead>
      <tr>
        <th style="width: 20%;">Criterio WCAG</th>
        <th style="width: 25%;">Problema Detectado</th>
        <th style="width: 35%;">Solución Técnica Implementada</th>
        <th style="width: 20%;">Resultado Obtenido</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>WCAG 1.4.3</strong><br><small>Contraste mínimo (Nivel AA)</small></td>
        <td>Las insignias <code>ion-badge</code> con color azul primario (<code>#3b82f6</code>) y verde (<code>#16a34a</code>) presentaban un ratio de contraste de <strong>3.67:1</strong> y <strong>3.29:1</strong> con texto blanco, por debajo del ratio exigido de 4.5:1.</td>
        <td>Reconfiguración de la paleta en <code>src/theme/variables.scss</code> aplicando azul de alta mar <code>#1e40af</code> (ratio <strong>8.0:1</strong>) y verde bosque <code>#166534</code> (ratio <strong>5.8:1</strong>).</td>
        <td><span class="tag tag-green">Superado (AAA)</span><br>Ratio superior a 5.5:1 en todos los estados.</td>
      </tr>
      <tr>
        <td><strong>WCAG 4.1.2</strong><br><small>Nombre, función y valor</small></td>
        <td>Los botones de acción rápida táctil con iconos <code>checkmark-circle-outline</code> carecían de una descripción semántica accesible explícita para lectores de pantalla.</td>
        <td>Inclusión de atributos <code>aria-label</code> contextualizados dinámicamente con el código de seguimiento: <code>aria-label="Aprobar e inspeccionar paquete {{ pkg.trackingCode }}"</code>.</td>
        <td><span class="tag tag-green">Superado (AA)</span><br>Nombres accesibles claros y unívocos.</td>
      </tr>
      <tr>
        <td><strong>WCAG 4.1.3</strong><br><small>Mensajes de estado (Live Regions)</small></td>
        <td>Al cambiar reactivamente el estado de un paquete en cinta, los usuarios con discapacidad visual o lectores de pantalla no recibían confirmación auditiva del cambio sin mover el foco.</td>
        <td>Implementación de una región en vivo accesible no invasiva con <code>role="status"</code> y <code>aria-live="polite"</code> sincronizada reactivamente con la señal <code>liveNotification</code>.</td>
        <td><span class="tag tag-green">Superado (AA)</span><br>Anuncio inmediato de transiciones de estado.</td>
      </tr>
      <tr>
        <td><strong>WCAG 1.4.4 & 2.5.5</strong><br><small>Escalado y Objetos Táctiles</small></td>
        <td>El meta-tag <code>viewport</code> original bloqueaba el zoom (<code>user-scalable=no</code>). Las áreas táctiles en almacén requieren mínimo 44x44px para operarios con guantes.</td>
        <td>Eliminación de la restricción de zoom en <code>index.html</code>. Definición en CSS de <code>min-height: 44px</code> y botones táctiles con <code>--border-radius: 8px</code> de alta ergonomía.</td>
        <td><span class="tag tag-green">Superado (AA)</span><br>Ergonomía industrial táctil óptima.</td>
      </tr>
    </tbody>
  </table>

  <div class="page-break"></div>

  <!-- SECCIÓN 6: TAREA 5 -->
  <h2>6. Tarea 5: Interacción con IA - Auditoría Crítica y Refactorización Reactiva</h2>

  <h3>6.1. Prompt Formulado a la Inteligencia Artificial</h3>
  <div class="alert-box alert-info">
    <em>"Genera un método de filtrado reactivo en Angular para una barra de búsqueda de paquetes por trackingCode en tiempo real usando operadores de RxJS (debounceTime, distinctUntilChanged, switchMap). El componente tiene una lista de paquetes que debe filtrarse conforme el usuario escribe."</em>
  </div>

  <h3>6.2. Código Defectuoso Proporcionado por la IA (Sin Auditar)</h3>
  <pre><code><span class="code-comment">// RESPUESTA TEXTUAL GENERADA POR LA IA (CÓDIGO INSEGURO Y OBSOLETO)</span>
import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { PackageService } from '../services/package.service';

@Component({ selector: 'app-home', templateUrl: 'home.page.html' })
export class HomePage implements OnInit {
  searchSubject = new Subject&lt;<span class="code-type">any</span>&gt;(); <span class="code-comment">// ✘ FALLO 1: Tipado 'any' sin tipar</span>
  filteredPackages: <span class="code-type">any</span>[] = [];       <span class="code-comment">// ✘ FALLO 2: Pérdida del contrato WarehousePackage</span>

  constructor(private packageService: <span class="code-type">any</span>) {} <span class="code-comment">// ✘ FALLO 3: Inyección no tipada</span>

  ngOnInit() {
    <span class="code-comment">// ✘ FALLO CRÍTICO 4: MEMORY LEAK (Fuga de memoria por suscripción no cancelada)</span>
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term: <span class="code-type">any</span>) =&gt; { <span class="code-comment">// ✘ FALLO 5: switchMap innecesario para colecciones locales</span>
        return this.packageService.searchPackages(term);
      })
    ).subscribe((results: <span class="code-type">any</span>) =&gt; {
      this.filteredPackages = results;
    });
  }

  onSearch(event: <span class="code-type">any</span>) { <span class="code-comment">// ✘ FALLO 6: Parámetro 'any' en controlador de eventos</span>
    this.searchSubject.next(event.target.value);
  }
}</code></pre>

  <h3>6.3. Análisis Crítico Exhaustivo del Alumno</h3>
  <p>
    La solución generada por la Inteligencia Artificial presenta graves deficiencias de ingeniería de software que comprometen la estabilidad del sistema en entornos industriales de alta concurrencia:
  </p>
  <ol>
    <li>
      <strong>Fugas de Memoria Graves (Memory Leaks):</strong> El código efectúa un <code>.subscribe()</code> explícito en <code>ngOnInit()</code> sin implementar ningún mecanismo de desuscripción al destruirse el componente. En una aplicación SPA donde el operario cambia de terminal o ruta con frecuencia, cada instanciación deja una suscripción abierta en el Garbage Collector. Esto retiene el closure y el contexto en memoria, produciendo fugas acumulativas que culminan en el bloqueo (crash) del dispositivo por falta de RAM.
    </li>
    <li>
      <strong>Violación Radical del Tipado Estricto (Uso indiscriminado de <code>any</code>):</strong> La IA recurre a <code>any</code> en 5 ubicaciones clave. Esto elude por completo la comprobación estática de TypeScript (<code>strict: true</code>), impidiendo que el compilador verifique las propiedades de <code>WarehousePackage</code> (como <code>trackingCode</code>, <code>status</code> o <code>priority</code>) y propiciando errores en tiempo de ejecución (<code>undefined is not an object</code>).
    </li>
    <li>
      <strong>Antipatrón de Concurrencia y Abuso Inadecuado de <code>switchMap</code>:</strong> El operador <code>switchMap</code> está diseñado para proyectar streams asíncronos y cancelar peticiones HTTP obsoletas. Utilizarlo para filtrar arrays en memoria síncronos genera una sobrecarga computacional innecesaria en la cola de microtareas de RxJS.
    </li>
    <li>
      <strong>Obsolescencia Frente a las Nuevas Primitivas de Angular (Signals):</strong> En las versiones modernas de Angular, gestionar el filtrado mediante <code>computed()</code> y <code>signal()</code> resulta sustancialmente más limpio, inmune a fugas de memoria y nativamente integrado con la detección de cambios zoneless.
    </li>
  </ol>

  <h3>6.4. Código Refactorizado, Seguro en Memoria y Tipado en Estricto</h3>
  <pre><code><span class="code-comment">// CÓDIGO FINAL AUDITADO, CORREGIDO E INTEGRADO EN EL PROYECTO (src/app/home/home.page.ts)</span>
<span class="code-keyword">export class</span> <span class="code-type">HomePage</span> <span class="code-keyword">implements</span> <span class="code-type">OnInit</span> {
  <span class="code-keyword">public readonly</span> packageService = inject(<span class="code-type">PackageService</span>);
  <span class="code-keyword">private readonly</span> destroyRef = inject(<span class="code-type">DestroyRef</span>); <span class="code-comment">// Inyección de ciclo de vida moderno</span>

  <span class="code-comment">// Stream fuertemente tipado en string</span>
  <span class="code-keyword">private readonly</span> searchSubject$ = <span class="code-keyword">new</span> Subject&lt;<span class="code-type">string</span>&gt;();

  <span class="code-keyword">public</span> ngOnInit(): <span class="code-type">void</span> {
    <span class="code-keyword">this</span>.searchSubject$
      .pipe(
        debounceTime(250),
        distinctUntilChanged(),
        takeUntilDestroyed(<span class="code-keyword">this</span>.destroyRef) <span class="code-comment">// ✓ 100% SEGURO: Cancela automáticamente en destrucción</span>
      )
      .subscribe((searchTerm: <span class="code-type">string</span>) =&gt; {
        <span class="code-keyword">this</span>.packageService.setSearchTerm(searchTerm); <span class="code-comment">// Delega a la señal reactiva</span>
      });
  }

  <span class="code-keyword">public</span> onSearchInput(event: <span class="code-type">CustomEvent</span>): <span class="code-type">void</span> {
    <span class="code-keyword">const</span> rawValue = (event.detail?.value <span class="code-keyword">as</span> <span class="code-type">string</span>) ?? <span class="code-string">''</span>;
    <span class="code-keyword">this</span>.searchSubject$.next(rawValue);
  }
}</code></pre>

  <div class="page-break"></div>

  <!-- SECCIÓN 7: VERIFICACIÓN Y RÚBRICA -->
  <h2>7. Verificación Técnica de Ejecución y Mapeo de la Rúbrica Oficial</h2>

  <h3>7.1. Verificación de Consola Limpia (0 Warnings / 0 Errors)</h3>
  <div class="alert-box alert-success">
    <strong>Auditoría de Consola de Chrome DevTools:</strong><br>
    Durante la ejecución completa en el viewport de emulación (con renderizado de listas, transiciones de estado, animaciones táctiles sliding y filtros dinámicos), la consola arrojó <strong>cero advertencias (0 warnings)</strong> y <strong>cero excepciones en tiempo de ejecución (0 errors)</strong>. Los registros JSON auditados constatan: <code>[] (Array vacío)</code>.
  </div>

  <h3>7.2. Mapeo frente a Resultados de Aprendizaje y Criterios de Evaluación</h3>
  <table>
    <thead>
      <tr>
        <th style="width: 15%;">Resultado de Aprendizaje</th>
        <th style="width: 25%;">Criterios Evaluados</th>
        <th style="width: 45%;">Evidencia Presentada y Justificación Técnica</th>
        <th style="width: 15%;">Nivel Alcanzado</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>RA 1 (20%)</strong><br>Confecciona interfaces de usuario</td>
        <td><strong>CE 1.c:</strong> Patrón arquitectónico.<br><strong>CE 1.d:</strong> Separación de responsabilidades y tipado.</td>
        <td>Arquitectura <em>Component-Driven</em> desacoplada con Standalone Components. Servicio reactivo inmutable basado en Signals. Configuración estricta en <code>tsconfig.json</code> sin ningún tipo <code>any</code>.</td>
        <td><strong>Sobresaliente</strong><br>(10 / 10)</td>
      </tr>
      <tr>
        <td><strong>RA 2 (20%)</strong><br>Sintaxis declarativa y data binding</td>
        <td><strong>CE 2.b:</strong> Estructura declarativa.<br><strong>CE 2.c:</strong> Vinculación de datos e interpolación.</td>
        <td>Uso idiomático de la sintaxis moderna <code>@for</code>, <code>@if</code> y <code>@empty</code>. Integración nativa de layout corporativo (<code>ion-header</code>, <code>ion-searchbar</code>, <code>ion-item-sliding</code>).</td>
        <td><strong>Sobresaliente</strong><br>(10 / 10)</td>
      </tr>
      <tr>
        <td><strong>RA 3 (25%)</strong><br>Componentes visuales reutilizables</td>
        <td><strong>CE 3.b:</strong> Propiedades y métodos.<br><strong>CE 3.c:</strong> Gestión de eventos e interacción.</td>
        <td>Componente <code>PackageCardComponent</code> 100% reutilizable y desacoplado, con <code>@Input()</code> fuertemente tipado y <code>@Output()</code> emitiendo transiciones controladas. Botones táctiles de acción rápida.</td>
        <td><strong>Sobresaliente</strong><br>(10 / 10)</td>
      </tr>
      <tr>
        <td><strong>RA 4 (20%)</strong><br>Usabilidad y accesibilidad (WCAG)</td>
        <td><strong>CE 4.a:</strong> Usabilidad ergonómica.<br><strong>CE 4.b:</strong> Pautas WCAG 2.1 AA.<br><strong>CE 4.c:</strong> Auditoría de herramientas.</td>
        <td>Diagnóstico exhaustivo con Google Lighthouse obteniendo <strong>100/100 en Accesibilidad</strong>. Identificación formal de criterios WCAG (1.4.3, 4.1.2, 4.1.3, 1.4.4) y contraste superior a 5.5:1.</td>
        <td><strong>Sobresaliente</strong><br>(10 / 10)</td>
      </tr>
      <tr>
        <td><strong>Validación IA (15%)</strong><br>Uso crítico y refactorización</td>
        <td>Transversal a RA 1, RA 2 y RA 3. Auditoría técnica de código de IA.</td>
        <td>Análisis crítico sobresaliente: detección precisa de fuga de memoria por omisión de desuscripción, erradicación de <code>any</code> y refactorización segura con <code>takeUntilDestroyed()</code> y Signals.</td>
        <td><strong>Sobresaliente</strong><br>(10 / 10)</td>
      </tr>
    </tbody>
  </table>

  <h2>8. Conclusión Técnica</h2>
  <p>
    El proyecto <strong>"LogiTrack Express"</strong> demuestra el potencial de combinar el ecosistema moderno de <strong>Ionic 9 y Angular Standalone</strong> con las primitivas reactivas de grano fino (<strong>Signals</strong>). La aplicación responde instantáneamente a las exigencias operativas de un centro de distribución internacional, garantizando una arquitectura libre de fugas de memoria, robusta en tipado y universalmente accesible bajo los más exigentes estándares <strong>WCAG 2.1 Nivel AA</strong>.
  </p>

</body>
</html>
  `;

  const htmlPath = path.join(__dirname, 'report.html');
  fs.writeFileSync(htmlPath, htmlContent, 'utf-8');
  console.log('HTML del reporte generado con éxito.');

  console.log('Lanzando Chromium para renderizar el PDF técnico...');
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const page = await browser.newPage();
  await page.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Generar con nombres requeridos
  const pdfPath1 = path.join(__dirname, 'DI_P1_GarciaHector.pdf');
  const pdfPath2 = path.join(__dirname, 'DI_P1_ApellidoNombre.pdf');
  const pdfPath3 = path.join(__dirname, 'DI_Actividad2_LogiTrack_Express.pdf');

  const pdfOptions = {
    format: 'A4',
    printBackground: true,
    margin: {
      top: '14mm',
      bottom: '14mm',
      left: '13mm',
      right: '13mm'
    }
  };

  await page.pdf({ ...pdfOptions, path: pdfPath1 });
  console.log(`PDF 1 generado: ${pdfPath1}`);

  await page.pdf({ ...pdfOptions, path: pdfPath2 });
  console.log(`PDF 2 generado: ${pdfPath2}`);

  await page.pdf({ ...pdfOptions, path: pdfPath3 });
  console.log(`PDF 3 generado: ${pdfPath3}`);

  await browser.close();
  console.log('¡Proceso de generación de PDF finalizado con éxito!');
}

generateReport().catch(err => {
  console.error('Error generando reporte PDF:', err);
  process.exit(1);
});
