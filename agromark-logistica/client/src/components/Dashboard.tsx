import React, { useMemo } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import {
    MapPin, Truck, Package, DollarSign, Bell, AlertTriangle,
    TrendingUp, BarChart3, Map, Route
} from 'lucide-react';
import { Finca, Transporte, Material, Asignacion, Notification } from '../types';

interface DashboardProps {
    fincas: Finca[];
    transportes: Transporte[];
    materiales: Material[];
    asignaciones: Asignacion[];
    empresasTransporteCount: number;
    notifications: Notification[];
    onOptimizarRutas: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
    fincas, transportes, materiales, asignaciones, empresasTransporteCount, notifications, onOptimizarRutas
}) => {
    const costosTotales = asignaciones.reduce((sum, a) => sum + (parseFloat(a.costoTransporte?.toString() || '0') || 0), 0);

    // Datos para gráficos
    const costosPorMes = useMemo(() => {
        const cp = {} as Record<string, number>;
        asignaciones.forEach(a => {
            const mes = a.fecha ? a.fecha.substring(0, 7) : 'Sin fecha';
            cp[mes] = (cp[mes] || 0) + parseFloat(a.costoTransporte?.toString() || '0');
        });
        return Object.entries(cp).map(([mes, costo]) => ({
            mes,
            costo: parseFloat(costo.toFixed(2))
        })).sort((a, b) => a.mes.localeCompare(b.mes)).slice(-6);
    }, [asignaciones]);

    const dataEstados = [
        { name: 'Programado', value: asignaciones.filter(a => a.estado === 'programado').length },
        { name: 'En Curso', value: asignaciones.filter(a => a.estado === 'en curso').length },
        { name: 'Completado', value: asignaciones.filter(a => a.estado === 'completado').length }
    ];

    const COLORS = ['#f59e0b', '#3b82f6', '#10b981'];

    const topFincas = useMemo(() => {
        const tf = {} as Record<string, number>;
        asignaciones.forEach(a => {
            tf[a.finca] = (tf[a.finca] || 0) + parseFloat(a.costoTransporte?.toString() || '0');
        });
        return Object.entries(tf)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5)
            .map(([finca, costo]) => ({
                finca: finca.length > 15 ? finca.substring(0, 15) + '...' : finca,
                costo: parseFloat(costo.toFixed(2))
            }));
    }, [asignaciones]);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* KPI Cards */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-600 text-sm font-medium">Fincas Activas</p>
                            <p className="text-3xl font-bold text-blue-900">{fincas.length}</p>
                            <p className="text-xs text-blue-600 mt-1">
                                {fincas.filter(f => f.lat && f.lng).length} geolocalizadas
                            </p>
                        </div>
                        <MapPin className="w-12 h-12 text-blue-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border border-green-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-green-600 text-sm font-medium">Transportes</p>
                            <p className="text-3xl font-bold text-green-900">{transportes.length + empresasTransporteCount}</p>
                            <p className="text-xs text-green-600 mt-1">
                                {transportes.filter(t => t.estado === 'disponible').length} disponibles
                            </p>
                        </div>
                        <Truck className="w-12 h-12 text-green-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-purple-600 text-sm font-medium">Materiales</p>
                            <p className="text-3xl font-bold text-purple-900">{materiales.length}</p>
                            <p className="text-xs text-purple-600 mt-1">
                                {materiales.filter(m => m.cantidad < 100).length} con stock bajo
                            </p>
                        </div>
                        <Package className="w-12 h-12 text-purple-400" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border border-orange-200 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-orange-600 text-sm font-medium">Costos Totales</p>
                            <p className="text-3xl font-bold text-orange-900">${costosTotales.toFixed(2)}</p>
                            <p className="text-xs text-orange-600 mt-1">
                                {asignaciones.length} asignaciones
                            </p>
                        </div>
                        <DollarSign className="w-12 h-12 text-orange-400" />
                    </div>
                </div>
            </div>

            {/* Alertas y Notificaciones */}
            {notifications.length > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h3 className="text-lg font-bold mb-3 flex items-center gap-2 text-yellow-800">
                        <Bell className="w-5 h-5" />
                        Notificaciones Importantes ({notifications.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {notifications.slice(0, 6).map((notif, idx) => (
                            <div key={idx} className={`p-3 rounded flex items-start gap-2 ${notif.prioridad === 'alta' ? 'bg-red-100 border border-red-300' :
                                    notif.prioridad === 'media' ? 'bg-orange-100 border border-orange-300' :
                                        'bg-blue-100 border border-blue-300'
                                }`}>
                                <AlertTriangle className={`w-4 h-4 mt-0.5 ${notif.prioridad === 'alta' ? 'text-red-600' :
                                        notif.prioridad === 'media' ? 'text-orange-600' :
                                            'text-blue-600'
                                    }`} />
                                <p className="text-sm text-gray-800">{notif.mensaje}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Gráficos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg border shadow-sm">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                        Evolución de Costos (Últimos 6 meses)
                    </h3>
                    {costosPorMes.length > 0 ? (
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={costosPorMes}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="mes" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="costo" stroke="#10b981" strokeWidth={2} name="Costo ($)" />
                            </LineChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-gray-500 text-center py-16">No hay datos suficientes</p>
                    )}
                </div>

                <div className="bg-white p-6 rounded-lg border shadow-sm">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <BarChart3 className="w-5 h-5 text-blue-600" />
                        Estado de Asignaciones
                    </h3>
                    {asignaciones.length > 0 ? (
                        <ResponsiveContainer width="100%" height={250}>
                            <PieChart>
                                <Pie
                                    data={dataEstados}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {dataEstados.map((_entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-gray-500 text-center py-16">No hay asignaciones</p>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg border shadow-sm">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-orange-600" />
                        Top 5 Fincas por Costo
                    </h3>
                    {topFincas.length > 0 ? (
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={topFincas}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="finca" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="costo" fill="#f59e0b" name="Costo ($)" />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-gray-500 text-center py-16">No hay datos suficientes</p>
                    )}
                </div>

                <div className="bg-white p-6 rounded-lg border shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <Map className="w-5 h-5 text-blue-600" />
                            Mapa de Fincas
                        </h3>
                        <button
                            onClick={onOptimizarRutas}
                            className="flex items-center gap-1 bg-purple-600 text-white px-3 py-1 rounded text-sm hover:bg-purple-700 transition"
                        >
                            <Route className="w-4 h-4" />
                            Optimizar Rutas
                        </button>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-4 h-60 flex items-center justify-center border border-blue-200">
                        <div className="text-center">
                            <MapPin className="w-16 h-16 text-blue-400 mx-auto mb-2" />
                            <p className="text-gray-700 font-medium">{fincas.filter(f => f.lat && f.lng).length} fincas geolocalizadas</p>
                            <p className="text-sm text-gray-500 mt-2">
                                Coordenadas promedio:<br />
                                Lat: {fincas.length > 0 ? (fincas.reduce((sum, f) => sum + parseFloat(f.lat?.toString() || '0'), 0) / fincas.length).toFixed(4) : 'N/A'},
                                Lng: {fincas.length > 0 ? (fincas.reduce((sum, f) => sum + parseFloat(f.lng?.toString() || '0'), 0) / fincas.length).toFixed(4) : 'N/A'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
