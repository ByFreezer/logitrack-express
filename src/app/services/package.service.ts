import { Injectable, computed, signal } from '@angular/core';
import { PackagePriority, PackageStatus, PriorityFilter, WarehousePackage } from '../models/package.model';

const INITIAL_MOCK_PACKAGES: WarehousePackage[] = [
  {
    id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
    trackingCode: 'LTK-8921-ES',
    destinationHub: 'HUB Madrid-Barajas Norte',
    weightKg: 14.5,
    priority: 'CRITICAL',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-30T07:15:00Z'),
  },
  {
    id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
    trackingCode: 'LTK-1043-ES',
    destinationHub: 'HUB Barcelona-El Prat Cargo',
    weightKg: 3.2,
    priority: 'STANDARD',
    status: 'INSPECTED',
    timestamp: new Date('2026-11-30T07:45:00Z'),
  },
  {
    id: '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
    trackingCode: 'LTK-3490-ES',
    destinationHub: 'HUB Valencia-Almussafes',
    weightKg: 28.0,
    priority: 'CRITICAL',
    status: 'REJECTED',
    timestamp: new Date('2026-11-30T08:05:00Z'),
  },
  {
    id: '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d',
    trackingCode: 'LTK-5512-ES',
    destinationHub: 'HUB Sevilla-La Rinconada',
    weightKg: 1.8,
    priority: 'LOW',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-30T08:20:00Z'),
  },
  {
    id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
    trackingCode: 'LTK-7740-ES',
    destinationHub: 'HUB Zaragoza-Plaza Logística',
    weightKg: 8.7,
    priority: 'STANDARD',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-30T08:35:00Z'),
  },
  {
    id: '109156be-c4fb-41ea-b1b4-efe1671c5836',
    trackingCode: 'LTK-9204-ES',
    destinationHub: 'HUB Bilbao-Superpuerto',
    weightKg: 42.1,
    priority: 'CRITICAL',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-30T08:50:00Z'),
  },
  {
    id: 'e3b0c442-98fc-1c14-9afbf4c8996fb924',
    trackingCode: 'LTK-6188-ES',
    destinationHub: 'HUB Málaga-Guadalhorce',
    weightKg: 5.4,
    priority: 'LOW',
    status: 'INSPECTED',
    timestamp: new Date('2026-11-30T09:05:00Z'),
  },
];

@Injectable({
  providedIn: 'root',
})
export class PackageService {
  // Estado base reactivo gestionado mediante Angular Signals
  private readonly _packages = signal<WarehousePackage[]>(INITIAL_MOCK_PACKAGES);
  private readonly _searchTerm = signal<string>('');
  private readonly _selectedPriority = signal<PriorityFilter>('ALL');

  // Señales públicas de solo lectura para componentes consumidores
  public readonly packages = this._packages.asReadonly();
  public readonly searchTerm = this._searchTerm.asReadonly();
  public readonly selectedPriority = this._selectedPriority.asReadonly();

  // Señal computada para filtrado declarativo reactivo de alta eficiencia
  public readonly filteredPackages = computed<WarehousePackage[]>(() => {
    const list = this._packages();
    const term = this._searchTerm().trim().toUpperCase();
    const priority = this._selectedPriority();

    return list.filter((pkg) => {
      const matchesSearch = !term || pkg.trackingCode.toUpperCase().includes(term);
      const matchesPriority = priority === 'ALL' || pkg.priority === priority;
      return matchesSearch && matchesPriority;
    });
  });

  // Métricas reactivas derivadas para dashboard de planta de clasificación
  public readonly stats = computed(() => {
    const list = this._packages();
    return {
      total: list.length,
      inTransit: list.filter((p) => p.status === 'IN_TRANSIT').length,
      inspected: list.filter((p) => p.status === 'INSPECTED').length,
      rejected: list.filter((p) => p.status === 'REJECTED').length,
      critical: list.filter((p) => p.priority === 'CRITICAL').length,
    };
  });

  public setSearchTerm(term: string): void {
    this._searchTerm.set(term);
  }

  public setPriorityFilter(priority: PriorityFilter): void {
    this._selectedPriority.set(priority);
  }

  public updatePackageStatus(id: string, newStatus: PackageStatus): void {
    this._packages.update((currentPackages) =>
      currentPackages.map((pkg) =>
        pkg.id === id ? { ...pkg, status: newStatus } : pkg
      )
    );
  }

  public resetMockData(): void {
    this._packages.set(INITIAL_MOCK_PACKAGES);
    this._searchTerm.set('');
    this._selectedPriority.set('ALL');
  }
}
