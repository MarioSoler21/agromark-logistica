import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Si no hay credenciales, creamos un cliente "dummy" o null para que no falle la app en demo mode
export const supabase = (supabaseUrl && supabaseAnonKey)
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

// Helper to simulate geocoding since we don't have a real API key in this demo
export const geocodificar = async (ubicacion: string) => {
    // Simulación: Generar coordenadas cerca de Costa Rica
    const randomLat = (Math.random() * 2 + 9).toFixed(6);
    const randomLng = (Math.random() * 2 - 85).toFixed(6);
    return { lat: randomLat, lng: randomLng };
};

export const calcularDistancia = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371; // Radio de la tierra en km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(2);
};
