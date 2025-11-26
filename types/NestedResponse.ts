export interface NestedResponse {
  status: string;
  timestamp: string;
  data: Data;
}

export interface Data {
  user: User;
  orders: Order[];
  systemLogs: SystemLog[];
}

export interface User {
  id: number;
  name: string;
  email: string;
  roles: Role[];
  addresses: Address[];
}

export interface Role {
  roleName: string;
  permissions: string[];
  modules: Module[];
}

export interface Module {
  moduleId: string;
  widgets: Widget[];
}

export interface Widget {
  widgetId: number;
  settings: WidgetSettings;
}

export interface WidgetSettings {
  refreshInterval?: number;
  filters?: string[];
  charts?: Chart[];
}

export interface Chart {
  type: string;
  dataPoints: number[];
}

export interface Address {
  type: string;
  location: Location;
}

export interface Location {
  country: string;
  city: string;
  geo: Geo;
}

export interface Geo {
  lat: number;
  lng: number;
  nearby: Nearby[];
}

export interface Nearby {
  place: string;
  distanceKM: number;
}

export interface Order {
  orderId: number;
  date: string;
  amount: number;
  currency: string;
  items: OrderItem[];
  shipping: Shipping;
}

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface Product {
  id: number;
  name: string;
  specs: Specs;
  tags: string[];
}

export interface Specs {
  cpu?: string;
  ram?: string;
  storage?: Storage;
  type?: string;
  features?: string[];
  lengthOptions?: string[];
}

export interface Storage {
  type: string;
  options: string[];
}

export interface Shipping {
  method: string;
  tracking: Tracking | null;
}

export interface Tracking {
  status: string;
  history: TrackingHistory[];
}

export interface TrackingHistory {
  time: string;
  location: string;
}

export interface SystemLog {
  logId: number;
  action: string;
  metadata: SystemLogMetadata;
}

export interface SystemLogMetadata {
  ip?: string;
  device?: Device;
  orderId?: number;
  details?: SystemLogDetails;
}

export interface Device {
  type: string;
  os: string;
  network: Network;
}

export interface Network {
  carrier: string;
  speedMbps: number;
}

export interface SystemLogDetails {
  from: string;
  itemsCount: number;
}
