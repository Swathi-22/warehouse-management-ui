export type Role = "ADMIN" | "AUDITOR" | "TECHNICIAN";
export interface User { id: number; username: string; role: Role; email?: string; first_name?: string }
export interface TokenResponse { access: string; refresh: string }
export interface Pallet { id: number; pallet_number: string; barcode: string; product_name: string; quantity: number; status: string; location_code: string | null; created_at: string; unloaded_at: string | null }
export interface Location { id: number; code: string; kind: "TRANSFER" | "STORAGE"; occupied: boolean; pallet: Pick<Pallet, "id" | "pallet_number" | "barcode" | "product_name" | "quantity"> | null }
export interface Shuttle { id: number; shuttle_id: string; status: string; battery_percentage: number; updated_at: string }
export interface DashboardSummary { total_locations: number; occupied: number; free: number; occupancy_percentage: number; active_pallets: number; unloaded_pallets: number }
export interface HistoryPoint { date: string; occupied: number; free: number }
