import React from 'react';
import { Upload, X } from 'lucide-react';

interface ImportModalProps {
    isOpen: boolean;
    onClose: () => void;
    type: string;
    onImport: (file: File, type: string) => void;
}

export const ImportModal: React.FC<ImportModalProps> = ({ isOpen, onClose, type, onImport }) => {
    if (!isOpen) return null;

    const templates: Record<string, string> = {
        fincas: 'Nombre,Ubicación,Hectáreas,Contacto,Teléfono,WhatsApp\nFinca El Roble,San José Costa Rica,50,Juan Pérez,8888-8888,50688888888',
        transportistas: 'Vehículo,Conductor,Teléfono,WhatsApp,Capacidad,Tarifa por Km\nCamión ABC-123,Pedro López,8888-8888,50688888888,5 ton,1.5',
        empresas: 'Nombre,Contacto,Teléfono,Tarifa Base,Tarifa por Km,Capacidad\nTransportes Rápidos SA,María González,8888-8888,50,2.0,10 ton'
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onImport(e.target.files[0], type);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-2xl w-full">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <Upload className="w-6 h-6" />
                        Importar {type === 'fincas' ? 'Fincas' : type === 'transportistas' ? 'Transportistas' : 'Empresas de Transporte'}
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p className="text-sm font-medium text-blue-900 mb-2">📋 Formato del archivo CSV:</p>
                        <pre className="text-xs bg-white p-3 rounded border overflow-x-auto">
                            {templates[type]}
                        </pre>
                        <p className="text-xs text-blue-700 mt-2">
                            ℹ️ {type === 'fincas' && 'Las fincas serán geolocalizadas automáticamente'}
                            {type === 'transportistas' && 'Se añadirán a tu flota de transportes propios'}
                            {type === 'empresas' && 'Podrás asignar estos transportes externos cuando lo necesites'}
                        </p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Seleccionar archivo CSV
                        </label>
                        <input
                            type="file"
                            accept=".csv"
                            onChange={handleFileChange}
                            className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none p-2"
                        />
                    </div>

                    <div className="flex gap-2 pt-4 border-t">
                        <button
                            onClick={onClose}
                            className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 font-medium transition"
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
