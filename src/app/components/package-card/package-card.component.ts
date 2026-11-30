import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonItem, IonBadge, IonButton, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  checkmarkCircleOutline,
  closeCircleOutline,
  cubeOutline,
  timeOutline,
  locationOutline,
  scaleOutline,
  alertCircleOutline
} from 'ionicons/icons';
import { WarehousePackage } from '../../models/package.model';

@Component({
  selector: 'app-package-card',
  templateUrl: './package-card.component.html',
  styleUrls: ['./package-card.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonItem,
    IonBadge,
    IonButton,
    IonIcon,
  ],
})
export class PackageCardComponent {
  @Input({ required: true }) pkg!: WarehousePackage;

  @Output() statusChange = new EventEmitter<{
    id: string;
    newStatus: 'INSPECTED' | 'REJECTED';
  }>();

  constructor() {
    addIcons({
      'checkmark-circle-outline': checkmarkCircleOutline,
      'close-circle-outline': closeCircleOutline,
      'cube-outline': cubeOutline,
      'time-outline': timeOutline,
      'location-outline': locationOutline,
      'scale-outline': scaleOutline,
      'alert-circle-outline': alertCircleOutline,
    });
  }

  public onMarkInspected(event: Event): void {
    event.stopPropagation();
    this.statusChange.emit({
      id: this.pkg.id,
      newStatus: 'INSPECTED',
    });
  }

  public onMarkRejected(event: Event): void {
    event.stopPropagation();
    this.statusChange.emit({
      id: this.pkg.id,
      newStatus: 'REJECTED',
    });
  }

  public getStatusColor(status: WarehousePackage['status']): string {
    switch (status) {
      case 'IN_TRANSIT':
        return 'primary';
      case 'INSPECTED':
        return 'success';
      case 'REJECTED':
        return 'danger';
    }
  }

  public getStatusText(status: WarehousePackage['status']): string {
    switch (status) {
      case 'IN_TRANSIT':
        return 'En Cinta / Tránsito';
      case 'INSPECTED':
        return 'Aprobado (Inspeccionado)';
      case 'REJECTED':
        return 'Rechazado (Anomalía)';
    }
  }

  public getPriorityColor(priority: WarehousePackage['priority']): string {
    switch (priority) {
      case 'CRITICAL':
        return 'danger';
      case 'STANDARD':
        return 'warning';
      case 'LOW':
        return 'medium';
    }
  }
}
