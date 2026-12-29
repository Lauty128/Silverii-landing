import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ClipboardCheck,
  Wrench,
  Smartphone,
  ShieldCheck,
  Users,
  Layers,
  Package,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  CheckCircle2,
  Camera
} from 'lucide-react';

export interface AutoFixerScreen {
  id: string;
  title: string;
  shortTitle: string;
  tag: string;
  url: string;
  description: string;
  highlights: string[];
  image: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const AUTOFIXER_SCREENS: AutoFixerScreen[] = [
  {
    id: 'orden-detalle',
    title: 'Detalle Completo de Orden de Trabajo',
    shortTitle: 'Detalle de Orden (OT)',
    tag: 'Operación',
    url: 'autofixer.silverii.com.ar/ordenes/OT-0001-00000104',
    description:
      'Toda la orden en una sola vista: barra de progreso de 6 etapas, totales y saldo pendiente, ficha del vehículo con nivel de combustible, datos del propietario con WhatsApp directo y avance de cada tarea.',
    highlights: [
      'Stepper de avance sincronizado con el tracking público',
      'Botones rápidos para cobrar, facturar, inspeccionar e imprimir PDF',
      'Control individual por tarea de mano de obra y repuesto'
    ],
    image: '/screenshots/autofixer/orden_detalle.png',
    icon: ClipboardCheck
  },
  {
    id: 'ordenes-taller',
    title: 'Tablero de Órdenes en Taller',
    shortTitle: 'Órdenes en Taller',
    tag: 'Taller en Vivo',
    url: 'autofixer.silverii.com.ar/ordenes/en-taller',
    description:
      'Visualizá todos los vehículos activos dentro del taller filtrados por estado, patente, cliente o mecánico asignado, con totales y saldos al instante.',
    highlights: [
      'Estados visuales configurables (En Taller, Esperando Repuestos, Control de Calidad)',
      'Patentes destacadas y técnico responsable por unidad',
      'Acceso en 1 clic al detalle o impresión de la OT'
    ],
    image: '/screenshots/autofixer/ordenes_en_taller.png',
    icon: Wrench
  },
  {
    id: 'tracking-publico',
    title: 'Seguimiento en Vivo para el Cliente',
    shortTitle: 'Tracking en Vivo',
    tag: 'Experiencia Cliente',
    url: 'autofixer.silverii.com.ar/track/OT-0001-00000104',
    description:
      'Compartí un link por WhatsApp o QR para que el dueño del vehículo consulte el progreso real de su unidad desde el celular, sin usuario ni contraseña.',
    highlights: [
      'Oculta estados internos del taller y muestra solo hitos públicos',
      'Fecha de ingreso, estimado de retiro y detalle de trabajos',
      'Reduce drásticamente los llamados y mensajes de consulta'
    ],
    image: '/screenshots/autofixer/tracking_publico.png',
    icon: Smartphone
  },
  {
    id: 'portal-cliente',
    title: 'Portal Digital del Cliente con PIN',
    shortTitle: 'Portal del Cliente',
    tag: 'Autogestión',
    url: 'autofixer.silverii.com.ar/portal/cuenta/cliente',
    description:
      'Cada cliente accede con su PIN personal para consultar si su cuenta está al día, revisar todas sus órdenes históricas y descargar comprobantes o remitos.',
    highlights: [
      'Acceso privado protegido por token único + PIN de 4 dígitos',
      'Historial completo de presupuestos, órdenes y remitos',
      'Estado de cuenta actualizado en tiempo real'
    ],
    image: '/screenshots/autofixer/portal_cliente.png',
    icon: ShieldCheck
  },
  {
    id: 'cuentas-corrientes',
    title: 'Cuentas Corrientes de Clientes y Flotas',
    shortTitle: 'Cuentas Corrientes',
    tag: 'Cobranzas',
    url: 'autofixer.silverii.com.ar/clientes/cuentas-corrientes',
    description:
      'Administrá deudas, anticipos y saldos a favor de particulares, empresas con flotas y aseguradoras con botones directos de cobranza y WhatsApp.',
    highlights: [
      'Indicadores en vivo de total a cobrar, anticipos y cuentas activas',
      'Envío rápido de estado de cuenta por WhatsApp en 1 clic',
      'Registro de pagos parciales y recibos automáticos'
    ],
    image: '/screenshots/autofixer/cuentas_corrientes.png',
    icon: Users
  },
  {
    id: 'perfiles-permisos',
    title: 'Perfiles y Permisos Adaptables por Taller',
    shortTitle: 'Perfiles y Permisos',
    tag: 'Personalización',
    url: 'autofixer.silverii.com.ar/perfiles',
    description:
      'Adaptá el sistema a la estructura de tu taller sin tocar una línea de código: 57 operaciones granulares, alcance de OTs, cajas habilitadas y tope máximo de descuento por perfil.',
    highlights: [
      'Ocultá precios y costos a mecánicos o detailers',
      'Restringí visibilidad a OTs asignadas y cajas específicas',
      'Creá, cloná o combiná perfiles a medida de cada puesto'
    ],
    image: '/screenshots/autofixer/perfiles_permisos.png',
    icon: Layers
  },
  {
    id: 'stock-deposito',
    title: 'Control de Stock y Depósito con Trazabilidad',
    shortTitle: 'Control de Stock',
    tag: 'Inventario',
    url: 'autofixer.silverii.com.ar/stock',
    description:
      'Cada salida de repuestos queda vinculada a su Orden de Trabajo y vehículo, con remitos de ingreso de mercadería, costos unitarios y alertas de reposición.',
    highlights: [
      'Descuento automático de stock al entregar la orden',
      'Historial completo de movimientos con stock anterior y actual',
      'Remitos de ingreso y actualizador masivo de precios'
    ],
    image: '/screenshots/autofixer/stock_deposito.png',
    icon: Package
  },
  {
    id: 'empleados-equipo',
    title: 'Gestión de Equipo, Técnicos y Comisiones',
    shortTitle: 'Equipo y Operarios',
    tag: 'Personal',
    url: 'autofixer.silverii.com.ar/empleados',
    description:
      'Organizá mecánicos, detailers, recepción y encargados con sus perfiles asignados, historial de trabajos realizados y liquidación de comisiones.',
    highlights: [
      'Perfiles diferenciados por especialidad y sucursal',
      'Seguimiento de trabajos asignados y rendimiento por técnico',
      'Alta y suspensión independiente por taller'
    ],
    image: '/screenshots/autofixer/empleados_equipo.png',
    icon: UserCheck
  }
];

interface AutoFixerShowcaseProps {
  onOpenLightbox: (index: number) => void;
}

export const AutoFixerShowcase: React.FC<AutoFixerShowcaseProps> = ({ onOpenLightbox }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeScreen = AUTOFIXER_SCREENS[activeIndex];

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % AUTOFIXER_SCREENS.length);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + AUTOFIXER_SCREENS.length) % AUTOFIXER_SCREENS.length);

  return (
    <section id="capturas" className="py-24 bg-[#0B1224] text-white relative overflow-hidden border-t border-white/5">
      <div className="absolute top-1/3 right-0 w-[34rem] h-[34rem] bg-amber-500/[0.06] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/20">
            <Camera className="w-3.5 h-3.5" />
            Capturas Reales del Sistema
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 mb-4">
            Así se ve AutoFixer en{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">
              funcionamiento real
            </span>
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            Recorré las pantallas reales del panel administrativo y los portales que ven tus clientes. Hacé clic en cualquier captura para ampliarla en detalle.
          </p>
        </div>

        {/* Mobile horizontal pill selector */}
        <div className="flex lg:hidden gap-2 overflow-x-auto pb-4 mb-6 -mx-4 px-4">
          {AUTOFIXER_SCREENS.map((screen, idx) => {
            const Icon = screen.icon;
            const isActive = activeIndex === idx;
            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                  isActive
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/20'
                    : 'bg-[#16223D] text-slate-300 border-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {screen.shortTitle}
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Desktop vertical navigation */}
          <div className="hidden lg:flex lg:col-span-4 flex-col gap-2.5">
            {AUTOFIXER_SCREENS.map((screen, idx) => {
              const Icon = screen.icon;
              const isActive = activeIndex === idx;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-2xl transition-all duration-200 border flex items-center gap-3.5 ${
                    isActive
                      ? 'bg-[#16223D] border-amber-500/60 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/30'
                      : 'bg-white/[0.02] border-white/5 hover:bg-[#16223D]/60 hover:border-white/15'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className={`text-sm font-bold truncate ${isActive ? 'text-white' : 'text-slate-300'}`}>
                      {screen.shortTitle}
                    </div>
                    <div className={`text-[11px] font-medium ${isActive ? 'text-amber-400' : 'text-slate-500'}`}>
                      {screen.tag}
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isActive ? 'text-amber-400 translate-x-0.5' : 'text-slate-600'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right main preview */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScreen.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="bg-[#111B32] rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
              >
                {/* Browser Frame Header */}
                <div className="bg-slate-900/95 px-4 sm:px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 shrink-0" />
                    <span className="ml-2 text-[11px] sm:text-xs font-mono text-slate-400 truncate">
                      {activeScreen.url}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-block text-[11px] font-mono text-slate-400">
                      {activeIndex + 1} / {AUTOFIXER_SCREENS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(activeIndex)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-slate-950 bg-amber-500/10 hover:bg-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-lg transition-colors"
                      title="Ampliar captura en pantalla completa"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Ampliar</span>
                    </button>
                  </div>
                </div>

                {/* Screenshot Image */}
                <button
                  type="button"
                  onClick={() => onOpenLightbox(activeIndex)}
                  className="block w-full relative aspect-[16/10] bg-slate-950 overflow-hidden group cursor-zoom-in text-left"
                  aria-label={`Ampliar captura: ${activeScreen.title}`}
                >
                  <img
                    src={activeScreen.image}
                    alt={`${activeScreen.title} - AutoFixer`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/90 text-amber-400 border border-amber-500/40 px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-2 shadow-xl">
                      <Maximize2 className="w-4 h-4" />
                      Ver en pantalla completa
                    </span>
                  </div>
                </button>

                {/* Caption & Highlights */}
                <div className="p-6 sm:p-7 bg-[#111B32] border-t border-white/10">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400">
                        {activeScreen.tag}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                        {activeScreen.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Captura anterior"
                        className="w-10 h-10 rounded-xl bg-white/5 hover:bg-amber-500 hover:text-slate-950 border border-white/10 text-slate-200 flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Siguiente captura"
                        className="w-10 h-10 rounded-xl bg-white/5 hover:bg-amber-500 hover:text-slate-950 border border-white/10 text-slate-200 flex items-center justify-center transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed mb-5">
                    {activeScreen.description}
                  </p>

                  <div className="grid sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
                    {activeScreen.highlights.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

interface AutoFixerLightboxProps {
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const AutoFixerLightbox: React.FC<AutoFixerLightboxProps> = ({
  activeIndex,
  onClose,
  onChangeIndex
}) => {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % AUTOFIXER_SCREENS.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + AUTOFIXER_SCREENS.length) % AUTOFIXER_SCREENS.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={AUTOFIXER_SCREENS[activeIndex].title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="max-w-6xl w-full bg-[#111B32] rounded-2xl border border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top bar */}
            <div className="px-5 py-3.5 bg-slate-900 border-b border-white/10 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  {AUTOFIXER_SCREENS[activeIndex].tag} · {activeIndex + 1}/{AUTOFIXER_SCREENS.length}
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white truncate">
                  {AUTOFIXER_SCREENS[activeIndex].title}
                </h4>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex - 1 + AUTOFIXER_SCREENS.length) % AUTOFIXER_SCREENS.length)}
                  aria-label="Imagen anterior"
                  className="p-2 rounded-lg bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-200 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((activeIndex + 1) % AUTOFIXER_SCREENS.length)}
                  aria-label="Imagen siguiente"
                  className="p-2 rounded-lg bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-200 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar vista ampliada"
                  className="p-2 rounded-lg bg-white/10 hover:bg-red-500/80 text-white transition-colors ml-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Image */}
            <div className="bg-slate-950 max-h-[78vh] overflow-auto flex items-center justify-center">
              <img
                src={AUTOFIXER_SCREENS[activeIndex].image}
                alt={AUTOFIXER_SCREENS[activeIndex].title}
                className="w-full h-auto object-contain"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
