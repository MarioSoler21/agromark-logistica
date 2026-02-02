export interface Finca {
    id: number;
    nombre: string;
    ubicacion: string;
    hectareas: string;
    contacto: string;
    telefono: string;
    whatsapp: string;
    lat?: string | number;
    lng?: string | number;
}

export interface Transporte {
    id: number;
    vehiculo: string;
    conductor: string;
    telefono: string;
    whatsapp: string;
    capacidad: string;
    tarifaKm: number;
    estado: 'disponible' | 'en ruta' | 'mantenimiento';
    tipo: 'propio';
}

export interface Empresa {
    id: number;
    nombre: string;
    contacto: string;
    telefono: string;
    tarifaBase: number;
    tarifaKm: number;
    capacidadDisponible: string;
}

export interface Material {
    id: number;
    nombre: string;
    cantidad: number;
    unidad: string;
    categoria: string;
}

export interface Asignacion {
    id: number;
    fecha: string;
    finca: string;
    material: string;
    cantidad: number;
    transporte: string;
    tipoTransporte: 'propio' | 'empresa';
    distancia?: string | number;
    costoTransporte?: number | string;
    estado: 'programado' | 'en curso' | 'completado';
}

export interface Notification {
    tipo: 'entrega' | 'stock' | 'transporte';
    mensaje: string;
    prioridad: 'alta' | 'media' | 'baja';
}
