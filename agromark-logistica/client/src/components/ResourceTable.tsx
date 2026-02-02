import React, { useState } from 'react';
import {
    Search, Download, Upload, Plus, Edit2, Trash2,
    MessageCircle, Phone, ArrowUpDown
} from 'lucide-react';
import { Finca, Transporte, Empresa, Material, Asignacion } from '../types';

interface ResourceTableProps {
    type: 'finca' | 'transporte' | 'empresa' | 'material' | 'asignacion';
    data: any[];
    onAdd: () => void;
    onEdit: (item: any) => void;
    onDelete: (id: number) => void;
    onImport?: (type: string) => void;
    onExport?: (type: string) => void;
    onWhatsApp?: (type: string, item: any) => void;
    onUpdateEstadoAsignacion?: (id: number, estado: string) => void;
}

export const ResourceTable: React.FC<ResourceTableProps> = ({
    type, data, onAdd, onEdit, onDelete, onImport, onExport, onWhatsApp,
    onUpdateEstadoAsignacion
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterEstado, setFilterEstado] = useState('todos');

    // Filtrado
    const filteredData = data.filter(item => {
        if (type === 'asignacion') {
            const matchSearch = searchTerm === '' ||
                item.finca?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.material?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.transporte?.toLowerCase().includes(searchTerm.toLowerCase());

            const matchEstado = filterEstado === 'todos' || item.estado === filterEstado;
            return matchSearch && matchEstado;
        }
        // Simple name filtering for others
        if (item.nombre) return item.nombre.toLowerCase().includes(searchTerm.toLowerCase());
        if (item.vehiculo) return item.vehiculo.toLowerCase().includes(searchTerm.toLowerCase());
        return true;
    });

    const getTitle = () => {
        switch (type) {
            case 'finca': return 'Fincas';
            case 'transporte': return 'Transportes Propios';
            case 'empresa': return 'Empresas de Transporte';
            case 'material': return 'Materiales';
            case 'asignacion': return 'Asignaciones';
        }
    };

    return (
        <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 border-b">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h3 className="font-bold text-lg capitalize text-gray-800">{getTitle()}</h3>
                        {type === 'finca' && <p className="text-xs text-gray-600 mt-1">Con geolocalización automática</p>}
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Buscar..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                            />
                        </div>

                        {type === 'asignacion' && (
                            <select
                                value={filterEstado}
                                onChange={(e) => setFilterEstado(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                            >
                                <option value="todos">Todos los estados</option>
                                <option value="programado">Programado</option>
                                <option value="en curso">En Curso</option>
                                <option value="completado">Completado</option>
                            </select>
                        )}

                        {onExport && (
                            <button
                                onClick={() => onExport(type)}
                                className="flex items-center gap-1 bg-purple-600 text-white px-3 py-2 rounded-lg hover:bg-purple-700 transition text-sm"
                            >
                                <Download className="w-4 h-4" /> Exportar
                            </button>
                        )}

                        {onImport && (
                            <button
                                onClick={() => onImport(type === 'finca' ? 'fincas' : type === 'transporte' ? 'transportistas' : 'empresas')}
                                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm"
                            >
                                <Upload className="w-4 h-4" /> Importar
                            </button>
                        )}

                        <button
                            onClick={onAdd}
                            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition shadow-sm"
                        >
                            <Plus className="w-4 h-4" /> Agregar
                        </button>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            {type === 'finca' && (
                                <>
                                    <th className="p-3 text-left">Nombre</th>
                                    <th className="p-3 text-left">Ubicación</th>
                                    <th className="p-3 text-left">Coords</th>
                                    <th className="p-3 text-left">Hectáreas</th>
                                    <th className="p-3 text-left">Contacto</th>
                                </>
                            )}
                            {type === 'transporte' && (
                                <>
                                    <th className="p-3 text-left">Vehículo</th>
                                    <th className="p-3 text-left">Conductor</th>
                                    <th className="p-3 text-left">Capacidad</th>
                                    <th className="p-3 text-left">Tarifa/Km</th>
                                    <th className="p-3 text-left">Estado</th>
                                </>
                            )}
                            {type === 'asignacion' && (
                                <>
                                    <th className="p-3 text-left">Fecha</th>
                                    <th className="p-3 text-left">Finca</th>
                                    <th className="p-3 text-left">Material</th>
                                    <th className="p-3 text-left">Transporte</th>
                                    <th className="p-3 text-left">Costo</th>
                                    <th className="p-3 text-left">Estado</th>
                                </>
                            )}
                            {type === 'material' && (
                                <>
                                    <th className="p-3 text-left">Nombre</th>
                                    <th className="p-3 text-left">Cantidad</th>
                                    <th className="p-3 text-left">Unidad</th>
                                    <th className="p-3 text-left">Estado</th>
                                </>
                            )}
                            {type === 'empresa' && (
                                <>
                                    <th className="p-3 text-left">Nombre</th>
                                    <th className="p-3 text-left">Contacto</th>
                                    <th className="p-3 text-left">Tarifa Base</th>
                                    <th className="p-3 text-left">Tarifa/Km</th>
                                </>
                            )}
                            <th className="p-3 text-left">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map((item, idx) => (
                            <tr key={item.id} className={`border-b hover:bg-gray-50 transition ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-25'}`}>
                                {/* Simplified rendering logic for brevity, matches original columns concept */}

                                {type === 'finca' && (
                                    <>
                                        <td className="p-3 font-medium">{item.nombre}</td>
                                        <td className="p-3">{item.ubicacion}</td>
                                        <td className="p-3 text-xs">{item.lat}, {item.lng}</td>
                                        <td className="p-3">{item.hectareas}</td>
                                        <td className="p-3">
                                            <div className="flex flex-col">
                                                <span>{item.contacto}</span>
                                                <span className="text-xs text-gray-500">{item.telefono}</span>
                                            </div>
                                        </td>
                                    </>
                                )}

                                {type === 'transporte' && (
                                    <>
                                        <td className="p-3 font-medium">{item.vehiculo}</td>
                                        <td className="p-3">{item.conductor}</td>
                                        <td className="p-3">{item.capacidad}</td>
                                        <td className="p-3">${item.tarifaKm}</td>
                                        <td className="p-3">
                                            <span className={`px-2 py-1 rounded text-xs ${item.estado === 'disponible' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                                                }`}>{item.estado}</span>
                                        </td>
                                    </>
                                )}

                                {type === 'material' && (
                                    <>
                                        <td className="p-3 font-medium">{item.nombre}</td>
                                        <td className="p-3">{item.cantidad}</td>
                                        <td className="p-3">{item.unidad}</td>
                                        <td className="p-3">
                                            {item.cantidad < 50 ? <span className="text-red-500 font-bold">Crítico</span> :
                                                item.cantidad < 100 ? <span className="text-orange-500">Bajo</span> :
                                                    <span className="text-green-500">Normal</span>}
                                        </td>
                                    </>
                                )}

                                {type === 'empresa' && (
                                    <>
                                        <td className="p-3 font-medium">{item.nombre}</td>
                                        <td className="p-3">{item.contacto}</td>
                                        <td className="p-3">${item.tarifaBase}</td>
                                        <td className="p-3">${item.tarifaKm}</td>
                                    </>
                                )}

                                {type === 'asignacion' && (
                                    <>
                                        <td className="p-3">{item.fecha}</td>
                                        <td className="p-3 font-medium">{item.finca}</td>
                                        <td className="p-3">{item.material} ({item.cantidad})</td>
                                        <td className="p-3 text-sm">{item.transporte}</td>
                                        <td className="p-3 font-bold text-green-600">${item.costoTransporte}</td>
                                        <td className="p-3">
                                            {onUpdateEstadoAsignacion ? (
                                                <select
                                                    value={item.estado}
                                                    onChange={(e) => onUpdateEstadoAsignacion(item.id, e.target.value)}
                                                    className="text-xs p-1 border rounded"
                                                >
                                                    <option value="programado">Programado</option>
                                                    <option value="en curso">En Curso</option>
                                                    <option value="completado">Completado</option>
                                                </select>
                                            ) : item.estado}
                                        </td>
                                    </>
                                )}

                                <td className="p-3">
                                    <div className="flex gap-2">
                                        <button onClick={() => onEdit(item)} className="p-1 hover:bg-blue-100 rounded text-blue-600">
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button onClick={() => onDelete(item.id)} className="p-1 hover:bg-red-100 rounded text-red-600">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        {onWhatsApp && (
                                            <button onClick={() => onWhatsApp(type, item)} className="p-1 hover:bg-green-100 rounded text-green-600">
                                                <MessageCircle className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filteredData.length === 0 && (
                            <tr>
                                <td colSpan={10} className="p-8 text-center text-gray-500">
                                    No hay datos registrados
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
