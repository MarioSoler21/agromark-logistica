import React from 'react';
import { Calendar } from 'lucide-react';
import { Asignacion } from '../types';

interface CalendarViewProps {
    asignaciones: Asignacion[];
}

export const CalendarView: React.FC<CalendarViewProps> = ({ asignaciones }) => {
    const asignacionesPorFecha: Record<string, Asignacion[]> = {};

    asignaciones.forEach(a => {
        if (!asignacionesPorFecha[a.fecha]) {
            asignacionesPorFecha[a.fecha] = [];
        }
        asignacionesPorFecha[a.fecha].push(a);
    });

    const fechasOrdenadas = Object.keys(asignacionesPorFecha).sort();

    return (
        <div className="bg-white rounded-lg border shadow-sm p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-green-600" />
                Calendario de Entregas
            </h3>
            <div className="space-y-4">
                {fechasOrdenadas.map(fecha => (
                    <div key={fecha} className="border-l-4 border-green-500 pl-4 py-2">
                        <p className="font-bold text-gray-900 mb-2">{fecha}</p>
                        <div className="space-y-2">
                            {asignacionesPorFecha[fecha].map(asig => (
                                <div key={asig.id} className="bg-gray-50 p-3 rounded flex justify-between items-center">
                                    <div>
                                        <p className="font-medium text-sm">{asig.finca}</p>
                                        <p className="text-xs text-gray-600">{asig.material} - {asig.cantidad} unidades</p>
                                        <p className="text-xs text-gray-500">{asig.transporte}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold text-green-600">${asig.costoTransporte}</p>
                                        <span className={`text-xs px-2 py-1 rounded ${asig.estado === 'completado' ? 'bg-green-100 text-green-700' :
                                                asig.estado === 'en curso' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-orange-100 text-orange-700'
                                            }`}>
                                            {asig.estado}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
                {fechasOrdenadas.length === 0 && (
                    <p className="text-gray-500 text-center py-8">No hay entregas programadas</p>
                )}
            </div>
        </div>
    );
};
