import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonContent,
  IonSearchbar,
  IonSelect,
  IonSelectOption,
  IonList,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonIcon,
  IonButton,
  IonFooter,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  refreshOutline,
  funnelOutline,
  statsChartOutline,
  informationCircleOutline,
  checkmarkOutline,
  closeOutline,
  searchOutline,
  hardwareChipOutline,
  shieldCheckmarkOutline,
} from 'ionicons/icons';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { PackageService } from '../services/package.service';
import { PackageCardComponent } from '../components/package-card/package-card.component';
import { PriorityFilter, WarehousePackage, PackageStatus } from '../models/package.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonContent,
    IonSearchbar,
    IonSelect,
    IonSelectOption,
    IonList,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonIcon,
    IonButton,
    IonFooter,
    PackageCardComponent,
  ],
})
export class HomePage implements OnInit {
  public readonly packageService = inject(PackageService);
  private readonly destroyRef = inject(DestroyRef);

  // Stream RxJS para debounce en tiempo real conectado de forma segura en memoria
  private readonly searchSubject$ = new Subject<string>();

  // Mensaje de notificación accesible para lectores de pantalla (WCAG 4.1.3 Live Regions)
  public readonly liveNotification = signal<string>('Sistema listo. Cinta transportadora activa.');

  constructor() {
    addIcons({
      'refresh-outline': refreshOutline,
      'funnel-outline': funnelOutline,
      'stats-chart-outline': statsChartOutline,
      'information-circle-outline': informationCircleOutline,
      'checkmark-outline': checkmarkOutline,
      'close-outline': closeOutline,
      'search-outline': searchOutline,
      'hardware-chip-outline': hardwareChipOutline,
      'shield-checkmark-outline': shieldCheckmarkOutline,
    });
  }

  public ngOnInit(): void {
    // Tarea 5: Implementación reactiva robusta y segura contra fugas de memoria
    this.searchSubject$
      .pipe(
        debounceTime(250),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef) // Previene Memory Leaks
      )
      .subscribe((searchTerm: string) => {
        this.packageService.setSearchTerm(searchTerm);
      });
  }

  public onSearchInput(event: CustomEvent): void {
    const rawValue = (event.detail?.value as string) ?? '';
    this.searchSubject$.next(rawValue);
  }

  public onPriorityChange(event: CustomEvent): void {
    const filter = (event.detail?.value as PriorityFilter) ?? 'ALL';
    this.packageService.setPriorityFilter(filter);
    this.setLiveNotification(`Filtro de prioridad aplicado: ${filter}`);
  }

  // Tarea 3: Captura del evento emitido por el componente hijo app-package-card
  public handleStatusChange(event: { id: string; newStatus: PackageStatus }): void {
    this.packageService.updatePackageStatus(event.id, event.newStatus);
    const updatedPkg = this.packageService.packages().find((p) => p.id === event.id);
    const tracking = updatedPkg ? updatedPkg.trackingCode : event.id;
    const msg = `Paquete ${tracking} marcado como ${event.newStatus === 'INSPECTED' ? 'APROBADO' : 'RECHAZADO'}.`;
    this.setLiveNotification(msg);
  }

  public handleSlidingStatus(id: string, newStatus: PackageStatus, slidingItem: IonItemSliding): void {
    this.handleStatusChange({ id, newStatus });
    void slidingItem.close();
  }

  public resetAll(): void {
    this.packageService.resetMockData();
    this.setLiveNotification('Datos restablecidos al estado inicial.');
  }

  private setLiveNotification(message: string): void {
    this.liveNotification.set(message);
  }
}
