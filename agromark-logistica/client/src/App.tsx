import React, { useState, useMemo } from 'react';
import { Truck, Bell } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { CalendarView } from './components/CalendarView';
import { ResourceTable } from './components/ResourceTable';
import { ResourceModal } from './components/ResourceModal';
import { ImportModal } from './components/ImportModal';
import { WhatsAppModal } from './components/WhatsAppModal';
import { geocodificar, calcularDistancia } from './services/supabase';
import { Finca, Transporte, Empresa, Material, Asignacion, Notification } from './types';

// Mock Initial Data (In a real app, fetch from Supabase in useEffect)
const INITIAL_FINCAS: Finca[] = [];
const INITIAL_TRANSPORTES: Transporte[] = [];
const INITIAL_MATERIALES: Material[] = [];
const INITIAL_ASIGNACIONES: Asignacion[] = [];
const INITIAL_EMPRESAS: Empresa[] = [];

function App() {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [fincas, setFincas] = useState<Finca[]>(INITIAL_FINCAS);
    const [transportes, setTransportes] = useState<Transporte[]>(INITIAL_TRANSPORTES);
    const [empresas, setEmpresas] = useState<Empresa[]>(INITIAL_EMPRESAS);
    const [materiales, setMateriales] = useState<Material[]>(INITIAL_MATERIALES);
    const [asignaciones, setAsignaciones] = useState<Asignacion[]>(INITIAL_ASIGNACIONES);

    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [showNotifications, setShowNotifications] = useState(false);

    // Modals state
    const [modalType, setModalType] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [modalData, setModalData] = useState({});

    const [showImportModal, setShowImportModal] = useState(false);
    const [importType, setImportType] = useState('');

    const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
    const [whatsappData, setWhatsappData] = useState({});

    // Logic: Notifications
    useMemo(() => {
        const alerts: Notification[] = [];
        const today = new Date().toISOString().split('T')[0];

        // 1. Entregas próximas
        asignaciones.forEach(a => {
            if (a.estado === 'programado') {
                const dias = Math.ceil((new Date(a.fecha).getTime() - new Date(today).getTime()) / (1000 * 60 * 60 * 24));
                if (dias <= 3 && dias >= 0) {
                    alerts.push({
                        tipo: 'entrega',
                        mensaje: `Entrega a ${a.finca} en ${dias} día${dias !== 1 ? 's' : ''}`,
                        prioridad: dias === 0 ? 'alta' : 'media'
                    });
                }
            }
        });

        // 2. Stock bajo
        materiales.forEach(m => {
            if (m.cantidad < 100) {
                alerts.push({
                    tipo: 'stock',
                    mensaje: `Stock bajo: ${m.nombre} (${m.cantidad} ${m.unidad})`,
                    prioridad: m.cantidad < 50 ? 'alta' : 'media'
                });
            }
        });

        // 3. Transporte mantenimiento
        transportes.forEach(t => {
            if (t.estado === 'mantenimiento') {
                alerts.push({
                    tipo: 'transporte',
                    mensaje: `${t.vehiculo} en mantenimiento`,
                    prioridad: 'baja'
                });
            }
        });

        setNotifications(alerts);
    }, [asignaciones, materiales, transportes]);

    // Actions
    const handleOptimizarRutas = () => {
        alert("Funcionalidad de optimización: Se conectará con el Backend en /api/optimize-routes");
    };

    const handleOpenModal = (type: string, data = {}) => {
        setModalType(type);
        setModalData(data);
        setShowModal(true);
    };

    const handleValidation = (type: string, data: any) => {
        if (type === 'asignacion') {
            const material = materiales.find(m => m.nombre === data.material);
            if (material && Number(data.cantidad) > material.cantidad) {
                alert(`Error: Stock insuficiente. Disponible: ${material.cantidad}`);
                return false;
            }
        }
        return true;
    };

    const handleSaveResource = async (type: string, data: any) => {
        if (!handleValidation(type, data)) return;

        const newId = Date.now();
        const item = { ...data, id: data.id || newId };

        switch (type) {
            case 'finca':
                if (!data.id && (!data.lat || !data.lng)) {
                    const coords = await geocodificar(data.ubicacion);
                    item.lat = coords.lat;
                    item.lng = coords.lng;
                }
                setFincas(prev => data.id ? prev.map(f => f.id === data.id ? item : f) : [...prev, item]);
                break;
            case 'transporte':
                setTransportes(prev => data.id ? prev.map(t => t.id === data.id ? item : t) : [...prev, item]);
                break;
            case 'empresa':
                setEmpresas(prev => data.id ? prev.map(e => e.id === data.id ? item : e) : [...prev, item]);
                break;
            case 'material':
                setMateriales(prev => data.id ? prev.map(m => m.id === data.id ? item : m) : [...prev, item]);
                break;
            case 'asignacion':
                // Calculate costs
                const finca = fincas.find(f => f.nombre === data.finca);
                const baseCoords = { lat: 9.9, lng: -84.1 };
                if (finca && finca.lat && finca.lng) {
                    item.distancia = calcularDistancia(baseCoords.lat, baseCoords.lng, Number(finca.lat), Number(finca.lng));
                    const cost = parseFloat((Number(data.tarifaBase || 0) + (Number(item.distancia) * Number(data.tarifaKm))).toFixed(2));
                    item.costoTransporte = cost;
                }

                // Update stock
                if (!data.id) { // Only reduce stock on new assignment for simplicity in this demo
                    setMateriales(prev => prev.map(m => m.nombre === data.material ? { ...m, cantidad: m.cantidad - Number(data.cantidad) } : m));
                }

                setAsignaciones(prev => data.id ? prev.map(a => a.id === data.id ? item : a) : [...prev, item]);
                break;
        }
        setShowModal(false);
    };

    const handleDelete = (type: string, id: number) => {
        if (!confirm("¿Eliminar elemento?")) return;
        switch (type) {
            case 'finca': setFincas(prev => prev.filter(i => i.id !== id)); break;
            case 'transporte': setTransportes(prev => prev.filter(i => i.id !== id)); break;
            case 'empresa': setEmpresas(prev => prev.filter(i => i.id !== id)); break;
            case 'material': setMateriales(prev => prev.filter(i => i.id !== id)); break;
            case 'asignacion': setAsignaciones(prev => prev.filter(i => i.id !== id)); break;
        }
    };

    const abrirWhatsApp = (tipo: string, item: any) => {
        let numero = '';
        let mensaje = '';

        if (tipo === 'transporte') {
            numero = item.whatsapp || item.telefono;
            mensaje = `Hola ${item.conductor}, tienes una nueva asignación.`;
        } else if (tipo === 'finca') {
            numero = item.whatsapp || item.telefono;
            mensaje = `Hola ${item.contacto}, información sobre entrega.`;
        }

        setWhatsappData({ numero, mensaje, tipo });
        setShowWhatsAppModal(true);
    };

    const handleImport = (file: File, type: string) => {
        // Mock import logic
        alert(`Importando ${type} desde ${file.name}... (Simulación)`);
        setShowImportModal(false);
        // In real app: Parse CSV and add to state
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
            {/* Header */}
            <header className="bg-gradient-to-r from-green-700 to-green-600 text-white p-6 shadow-lg">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold flex items-center gap-3">
                            <Truck className="w-8 h-8" />
                            Agromark Logística
                        </h1>
                        <p className="text-green-100 text-sm mt-1">Gestión Inteligente de Operaciones</p>
                    </div>
                    <div className="relative">
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="relative bg-green-600 hover:bg-green-500 p-3 rounded-full transition"
                        >
                            <Bell className="w-6 h-6" />
                            {notifications.length > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                    {notifications.length}
                                </span>
                            )}
                        </button>
                        {showNotifications && (
                            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border z-50 text-gray-800 p-4">
                                <h3 className="font-bold border-b pb-2 mb-2">Notificaciones</h3>
                                {notifications.length === 0 ? <p className="text-sm text-gray-500">Sin notificaciones</p> :
                                    notifications.map((n, i) => (
                                        <div key={i} className="mb-2 p-2 bg-gray-50 rounded border-l-4 border-yellow-500 text-sm">
                                            {n.mensaje}
                                        </div>
                                    ))
                                }
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto p-4">
                {/* Tabs */}
                <div className="bg-white rounded-lg shadow mb-6 overflow-x-auto">
                    <div className="flex">
                        {['dashboard', 'calendario', 'fincas', 'transportes', 'empresas', 'materiales', 'asignaciones'].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-6 py-3 font-medium transition capitalize whitespace-nowrap ${activeTab === tab ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Views */}
                {activeTab === 'dashboard' && (
                    <Dashboard
                        fincas={fincas}
                        transportes={transportes}
                        materiales={materiales}
                        asignaciones={asignaciones}
                        empresasTransporteCount={empresas.length}
                        notifications={notifications}
                        onOptimizarRutas={handleOptimizarRutas}
                    />
                )}

                {activeTab === 'calendario' && <CalendarView asignaciones={asignaciones} />}

                {['fincas', 'transportes', 'empresas', 'materiales', 'asignaciones'].includes(activeTab) && (
                    <ResourceTable
                        type={activeTab as any}
                        data={
                            activeTab === 'fincas' ? fincas :
                                activeTab === 'transportes' ? transportes :
                                    activeTab === 'empresas' ? empresas :
                                        activeTab === 'materiales' ? materiales :
                                            asignaciones
                        }
                        onAdd={() => handleOpenModal(activeTab)}
                        onEdit={(item) => handleOpenModal(activeTab, item)}
                        onDelete={(id) => handleDelete(activeTab, id)}
                        onImport={activeTab !== 'asignaciones' && activeTab !== 'materiales' ? () => { setImportType(activeTab); setShowImportModal(true); } : undefined}
                        onExport={(t) => alert("Exportando " + t)}
                        onWhatsApp={abrirWhatsApp}
                        onUpdateEstadoAsignacion={(id, st) => setAsignaciones(p => p.map(x => x.id === id ? { ...x, estado: st as any } : x))}
                    />
                )}

            </div>

            {/* Shared Modals */}
            <ResourceModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                type={modalType}
                initialData={modalData}
                onSave={handleSaveResource}
                fincas={fincas}
                transportes={transportes}
                empresas={empresas}
                materiales={materiales}
            />

            <ImportModal
                isOpen={showImportModal}
                onClose={() => setShowImportModal(false)}
                type={importType}
                onImport={handleImport}
            />

            <WhatsAppModal
                isOpen={showWhatsAppModal}
                onClose={() => setShowWhatsAppModal(false)}
                initialData={whatsappData}
            />

        </div>
    );
}

export default App;
