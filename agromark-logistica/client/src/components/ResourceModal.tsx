import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Finca, Transporte, Empresa, Material, Asignacion } from '../types';

interface ResourceModalProps {
    isOpen: boolean;
    onClose: () => void;
    type: string;
    initialData: any;
    onSave: (type: string, data: any) => void;
    // Lookup lists for asignaciones
    fincas?: Finca[];
    transportes?: Transporte[];
    empresas?: Empresa[];
    materiales?: Material[];
}

export const ResourceModal: React.FC<ResourceModalProps> = ({
    isOpen, onClose, type, initialData, onSave,
    fincas = [], transportes = [], empresas = [], materiales = []
}) => {
    const [formData, setFormData] = useState<any>({});

    useEffect(() => {
        setFormData(initialData || {});
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleSave = () => {
        // Basic validation handled by parent or here if simple
        onSave(type, formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-lg p-6 max-w-md w-full my-8">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold capitalize">
                        {formData.id ? 'Editar' : 'Agregar'} {type}
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                    {type === 'finca' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la finca</label>
                                <input
                                    type="text"
                                    placeholder="Ej: Finca El Roble"
                                    value={formData.nombre || ''}
                                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación</label>
                                <input
                                    type="text"
                                    placeholder="Ej: San José, Costa Rica"
                                    value={formData.ubicacion || ''}
                                    onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Hectáreas</label>
                                <input
                                    type="number"
                                    placeholder="50"
                                    value={formData.hectareas || ''}
                                    onChange={(e) => setFormData({ ...formData, hectareas: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Contacto</label>
                                <input
                                    type="text"
                                    placeholder="Nombre del responsable"
                                    value={formData.contacto || ''}
                                    onChange={(e) => setFormData({ ...formData, contacto: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                                <input
                                    type="text"
                                    placeholder="8888-8888"
                                    value={formData.telefono || ''}
                                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                                <input
                                    type="text"
                                    placeholder="50688888888"
                                    value={formData.whatsapp || ''}
                                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                        </>
                    )}

                    {type === 'transporte' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Vehículo</label>
                                <input
                                    type="text"
                                    placeholder="Ej: Camión ABC-123"
                                    value={formData.vehiculo || ''}
                                    onChange={(e) => setFormData({ ...formData, vehiculo: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Conductor</label>
                                <input
                                    type="text"
                                    placeholder="Nombre del conductor"
                                    value={formData.conductor || ''}
                                    onChange={(e) => setFormData({ ...formData, conductor: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                                <input
                                    type="text"
                                    placeholder="8888-8888"
                                    value={formData.telefono || ''}
                                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                                <input
                                    type="text"
                                    placeholder="50688888888"
                                    value={formData.whatsapp || ''}
                                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Capacidad</label>
                                <input
                                    type="text"
                                    placeholder="Ej: 5 ton"
                                    value={formData.capacidad || ''}
                                    onChange={(e) => setFormData({ ...formData, capacidad: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tarifa por Km ($)</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    placeholder="1.5"
                                    value={formData.tarifaKm || ''}
                                    onChange={(e) => setFormData({ ...formData, tarifaKm: parseFloat(e.target.value) })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                                <select
                                    value={formData.estado || 'disponible'}
                                    onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                >
                                    <option value="disponible">Disponible</option>
                                    <option value="en ruta">En Ruta</option>
                                    <option value="mantenimiento">Mantenimiento</option>
                                </select>
                            </div>
                        </>
                    )}

                    {type === 'empresa' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Empresa</label>
                                <input
                                    type="text"
                                    value={formData.nombre || ''}
                                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Contacto</label>
                                <input
                                    type="text"
                                    value={formData.contacto || ''}
                                    onChange={(e) => setFormData({ ...formData, contacto: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                                <input
                                    type="text"
                                    value={formData.telefono || ''}
                                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tarifa Base ($)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={formData.tarifaBase || ''}
                                    onChange={(e) => setFormData({ ...formData, tarifaBase: parseFloat(e.target.value) })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tarifa Km ($)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={formData.tarifaKm || ''}
                                    onChange={(e) => setFormData({ ...formData, tarifaKm: parseFloat(e.target.value) })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                        </>
                    )}

                    {type === 'material' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                                <input
                                    type="text"
                                    value={formData.nombre || ''}
                                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
                                <input
                                    type="number"
                                    value={formData.cantidad || ''}
                                    onChange={(e) => setFormData({ ...formData, cantidad: parseFloat(e.target.value) })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Unidad</label>
                                <input
                                    type="text"
                                    value={formData.unidad || ''}
                                    onChange={(e) => setFormData({ ...formData, unidad: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                                <input
                                    type="text"
                                    value={formData.categoria || ''}
                                    onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                        </>
                    )}

                    {type === 'asignacion' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Finca</label>
                                <select
                                    value={formData.finca || ''}
                                    onChange={(e) => setFormData({ ...formData, finca: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                >
                                    <option value="">Seleccionar Finca</option>
                                    {fincas.map(f => <option key={f.id} value={f.nombre}>{f.nombre} - {f.ubicacion}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Transporte</label>
                                <select
                                    value={formData.tipoTransporte || 'propio'}
                                    onChange={(e) => {
                                        setFormData({ ...formData, tipoTransporte: e.target.value, transporte: '', tarifaKm: 0, tarifaBase: 0 });
                                    }}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                >
                                    <option value="propio">Transporte Propio</option>
                                    <option value="empresa">Empresa Externa</option>
                                </select>
                            </div>

                            {formData.tipoTransporte === 'propio' ? (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Transporte</label>
                                    <select
                                        value={formData.transporte || ''}
                                        onChange={(e) => {
                                            const t = transportes.find(tr => tr.vehiculo === e.target.value);
                                            setFormData({ ...formData, transporte: e.target.value, tarifaKm: t?.tarifaKm || 0, tarifaBase: 0 });
                                        }}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    >
                                        <option value="">Seleccionar Transporte</option>
                                        {transportes.filter(t => t.estado === 'disponible').map(t =>
                                            <option key={t.id} value={t.vehiculo}>{t.vehiculo} - {t.conductor} (${t.tarifaKm}/km)</option>
                                        )}
                                    </select>
                                </div>
                            ) : (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Empresa de Transporte</label>
                                    <select
                                        value={formData.transporte || ''}
                                        onChange={(e) => {
                                            const emp = empresas.find(em => em.nombre === e.target.value);
                                            setFormData({ ...formData, transporte: e.target.value, tarifaKm: emp?.tarifaKm || 0, tarifaBase: emp?.tarifaBase || 0 });
                                        }}
                                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                    >
                                        <option value="">Seleccionar Empresa</option>
                                        {empresas.map(e =>
                                            <option key={e.id} value={e.nombre}>{e.nombre} - Base: ${e.tarifaBase} + ${e.tarifaKm}/km</option>
                                        )}
                                    </select>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Material</label>
                                <select
                                    value={formData.material || ''}
                                    onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                >
                                    <option value="">Seleccionar Material</option>
                                    {materiales.map(m => (
                                        <option key={m.id} value={m.nombre} disabled={m.cantidad === 0}>
                                            {m.nombre} (Disponible: {m.cantidad} {m.unidad})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
                                <input
                                    type="number"
                                    value={formData.cantidad || ''}
                                    onChange={(e) => setFormData({ ...formData, cantidad: parseFloat(e.target.value) })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
                                <input
                                    type="date"
                                    value={formData.fecha || ''}
                                    onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                        </>
                    )}

                </div>

                <div className="flex gap-2 pt-4 border-t mt-4">
                    <button
                        onClick={handleSave}
                        className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium transition"
                    >
                        Guardar
                    </button>
                    <button
                        onClick={onClose}
                        className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 font-medium transition"
                    >
                        Cancelar
                    </button>
                </div>
            </div>
        </div>
    );
};
