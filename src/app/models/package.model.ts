export type PackagePriority = 'CRITICAL' | 'STANDARD' | 'LOW';
export type PackageStatus = 'IN_TRANSIT' | 'INSPECTED' | 'REJECTED';

export interface WarehousePackage {
  id: string; // UUID
  trackingCode: string; // Formato LTK-XXXX-ES
  destinationHub: string;
  weightKg: number;
  priority: PackagePriority;
  status: PackageStatus;
  timestamp: Date;
}

export type PriorityFilter = 'ALL' | PackagePriority;
