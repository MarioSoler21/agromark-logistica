import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

interface WhatsAppModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialData: {
        numero?: string;
        mensaje?: string;
        tipo?: string;
    };
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ isOpen, onClose, initialData }) => {
    const [data, setData] = useState(initialData);

    useEffect(() => {
        setData(initialData);
    }, [initialData]);

    if (!isOpen) return null;

    const enviarWhatsApp = () => {
        if (!data.numero) return;
        const numeroLimpio = data.numero.replace(/\D/g, '');
        const mensajeCodificado = encodeURIComponent(data.mensaje || '');
        const url = `https://wa.me/${numeroLimpio}?text=${mensajeCodificado}`;
        window.open(url, '_blank');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <MessageCircle className="w-6 h-6 text-green-600" />
                        Enviar Notificación por WhatsApp
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Número de WhatsApp</label>
                        <input
                            type="text"
                            value={data.numero || ''}
                            onChange={(e) => setData({ ...data, numero: e.target.value })}
                            placeholder="50688888888"
                            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        <p className="text-xs text-gray-500 mt-1">Incluir código de país (ej: 506 para Costa Rica)</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                        <textarea
                            value={data.mensaje || ''}
                            onChange={(e) => setData({ ...data, mensaje: e.target.value })}
                            rows={6}
                            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <p className="text-sm text-green-800">
                            💬 Se abrirá WhatsApp Web o la app de WhatsApp con el mensaje prellenado
                        </p>
                    </div>

                    <div className="flex gap-2 pt-4 border-t">
                        <button
                            onClick={enviarWhatsApp}
                            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium transition"
                        >
                            Enviar por WhatsApp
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
        </div>
    );
};
