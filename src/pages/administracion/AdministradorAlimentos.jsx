import { useEffect, useState } from "react";
import {obtenerAlimentos, crearAlimento, actualizarAlimento, eliminarAlimento} from "../../services/alimentoService";
import AlimentoCard from "../../componente/alimentos/AlimentoCard";
import AlimentoFormulario from "../../componente/alimentos/AlimentoFormulario";
import ModalEliminarAlimento from "../../componente/alimentos/ModalEliminarAlimento";
import { useAuth } from "../../context/AuthContext";

function AdministradorAlimentos(){

    const { usuario } = useAuth();

    // Lista de alimentos
    const [alimentos, setAlimentos] = useState([]);

    // Estado de carga
    const [cargando, setCargando] = useState(true);

    // Mensaje de error
    const [error, setError] = useState("");

    const [busqueda, setBusqueda] = useState("");
    const [categoriaSeleccionada, setCategoriaSeleccionada] = useState("Todas");

    const [modalFormularioAbierto, setModalFormularioAbierto] = useState(false);
    const [guardando, setGuardando] = useState(false);
    const [errorFormulario, setErrorFormulario] = useState("");

    const [alimentoEditandoId, setAlimentoEditandoId] = useState(null);

    const [alimentoAEliminar, setAlimentoAEliminar] = useState(null);
    const [eliminando, setEliminando] = useState(false);

    const [nuevoAlimento, setNuevoAlimento] = useState({
        codigo_alimento: "",
        nombre: "",
        categoria: "Lacteos",
        porcion_estandar: {
            cantidad: "",
            unidad: "g"
        },
        macronutrientes: {
            calorias: "",
            proteinas_g: "",
            carbohidratos_g: "",
            grasas_totales_g: ""
        },
        etiquetas_clinicas: [],
        equivalencias_nutricionales: []
    });

    // Consultar alimentos al cargar el componente
    useEffect(() => {
        // eslint-disable-next-line react-hooks/immutability
        cargarAlimentos();
    }, []);

    const cargarAlimentos = async () => {
        try {
            setCargando(true);
            setError("");

            const respuesta = await obtenerAlimentos();

            setAlimentos(respuesta.data);

        } catch (error) {
            console.error("Error al obtener alimentos:", error);
            setError("No fue posible cargar los alimentos.");
        } finally {
            setCargando(false);
        }
    };

    const abrirFormularioCrear = () => {

        setAlimentoEditandoId(null);

        setNuevoAlimento({
            codigo_alimento: "",
            nombre: "",
            categoria: "Lacteos",
            porcion_estandar: {
                cantidad: "",
                unidad: "g"
            },
            macronutrientes: {
                calorias: "",
                proteinas_g: "",
                carbohidratos_g: "",
                grasas_totales_g: ""
            },
            etiquetas_clinicas: [],
            equivalencias_nutricionales: []
        });

        setErrorFormulario("");
        setModalFormularioAbierto(true);
    };

    const cerrarFormulario = () => {
        setModalFormularioAbierto(false);
        setErrorFormulario("");
    };

    const cambiarCampo = (campo, valor) => {

        if (campo === "categoria") {
            setNuevoAlimento((actual) => ({
                ...actual,
                categoria: valor,

                detalles_lacteo: undefined,
                detalles_proteina_animal: undefined,
                perfil_glucemico_y_fibra: undefined,
                perfil_lipidico: undefined,
                ficha_suplemento: undefined,
                perfil_glucemico_y_antioxidantes: undefined
            }));

            return;
        }

        setNuevoAlimento((actual) => ({
            ...actual,
            [campo]: valor
        }));
    };

    const cambiarPorcion = (campo, valor) => {
        setNuevoAlimento((actual) => ({
            ...actual,
            porcion_estandar: {
                ...actual.porcion_estandar,
                [campo]: valor
            }
        }));
    };

    const cambiarMacronutriente = (campo, valor) => {
        setNuevoAlimento((actual) => ({
            ...actual,
            macronutrientes: {
                ...actual.macronutrientes,
                [campo]: valor
            }
        }));
    };

    const alimentosFiltrados = alimentos.filter((alimento) => {

        const coincideBusqueda =
            alimento.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
            alimento.codigo_alimento.toLowerCase().includes(busqueda.toLowerCase());

        const coincideCategoria =
            categoriaSeleccionada === "Todas" ||
            alimento.categoria === categoriaSeleccionada;

        return coincideBusqueda && coincideCategoria;
    });

    const cambiarDetalleNutricional = (objeto, campo, valor) => {
        setNuevoAlimento((actual) => ({
            ...actual,
            [objeto]: {
                ...actual[objeto],
                [campo]: valor
            }
        }));
    };
    
    
    const guardarAlimento = async () => {
    setGuardando(true);
    setErrorFormulario("");

    try {
        const alimento = {
        ...nuevoAlimento,
        porcion_estandar: {
            ...nuevoAlimento.porcion_estandar,
            cantidad: Number(nuevoAlimento.porcion_estandar.cantidad)
        },
        macronutrientes: {
            calorias: Number(nuevoAlimento.macronutrientes.calorias),
            proteinas_g: Number(nuevoAlimento.macronutrientes.proteinas_g),
            carbohidratos_g: Number(nuevoAlimento.macronutrientes.carbohidratos_g),
            grasas_totales_g: Number(nuevoAlimento.macronutrientes.grasas_totales_g)
        },
        equivalencias_nutricionales:
            nuevoAlimento.equivalencias_nutricionales
            .filter(e => e.alimento.trim() && e.porcion.trim() && e.motivo.trim())
            .map(e => ({
                alimento: e.alimento.trim(),
                porcion: e.porcion.trim(),
                motivo: e.motivo.trim()
            }))
        };

        if (alimentoEditandoId) {
        await actualizarAlimento(alimentoEditandoId, alimento);
        } else {
        await crearAlimento(alimento);
        }

        await cargarAlimentos();
        cerrarFormulario();

        setAlimentoEditandoId(null);

    } catch (error) {
        console.error("Error al guardar alimento:", error);

        setErrorFormulario(
        error.response?.data?.message ||
        "No se pudo guardar el alimento. Verifica los datos e intenta nuevamente."
        );

    } finally {
        setGuardando(false);
    }
    };


    const agregarEquivalencia = () => {
        setNuevoAlimento((actual) => ({
            ...actual,
            equivalencias_nutricionales: [
                ...actual.equivalencias_nutricionales,
                {
                    alimento: "",
                    porcion: "",
                    motivo: ""
                }
            ]
        }));
    };

    const cambiarEquivalencia = (index, campo, valor) => {
        setNuevoAlimento((actual) => ({
            ...actual,
            equivalencias_nutricionales:
                actual.equivalencias_nutricionales.map((equivalencia, i) =>
                    i === index
                        ? { ...equivalencia, [campo]: valor }
                        : equivalencia
                )
        }));
    };

    const eliminarEquivalencia = (index) => {
        setNuevoAlimento((actual) => ({
            ...actual,
            equivalencias_nutricionales:
                actual.equivalencias_nutricionales.filter(
                    (_, i) => i !== index
                )
        }));
    };

    const abrirFormularioEditar = (alimento) => {
        const alimentoCopia = structuredClone(alimento);

        setAlimentoEditandoId(alimento.id);

        delete alimentoCopia.id;

        setNuevoAlimento({
            ...alimentoCopia,
            etiquetas_clinicas: alimentoCopia.etiquetas_clinicas || [],
            equivalencias_nutricionales:
            alimentoCopia.equivalencias_nutricionales || []
        });

        setErrorFormulario("");
        setModalFormularioAbierto(true);
    };

    const abrirModalEliminar = (alimento) => {
        setAlimentoAEliminar(alimento);
    };

    const cerrarModalEliminar = () => {
        if (eliminando) return;

        setAlimentoAEliminar(null);
    };

    const confirmarEliminacion = async () => {
        if (!alimentoAEliminar) return;

        setEliminando(true);

        try {
            await eliminarAlimento(alimentoAEliminar.id);

            await cargarAlimentos();

            setAlimentoAEliminar(null);

        } catch (error) {
            console.error("Error al eliminar alimento:", error);

            alert(
            error.response?.data?.message ||
            "No se pudo eliminar el alimento."
            );

        } finally {
            setEliminando(false);
        }
    };

    return (
        <main className="max-w-8xl overflow-x-hidden lg:ml-[300px] ml-0 lg:ml-20 p-4">

            <section className="bg-gray-900 w-full mt-15 lg:mt-1 rounded-md">
                <h1 className="text-3xl font-bold text-white py-4 px-8">
                    Alimentos
                </h1>
            </section>

            
            <section className="mt-6 flex flex-col md:flex-row gap-4">

                {/* Buscador */}
                <div className="flex-1">

                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Buscar alimento
                    </label>

                    <div className="relative">

                        <input
                            type="text"
                            placeholder="Buscar por nombre o código..."
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-3 pl-10 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            🔍
                        </span>

                    </div>

                </div>

                {/* Filtro por categoría */}
                <div className="w-full md:w-64">

                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Filtrar por categoría
                    </label>

                    <select
                        value={categoriaSeleccionada}
                        onChange={(e) => setCategoriaSeleccionada(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                    >

                        <option value="Todas">Todas las categorías</option>
                        <option value="Lacteos">Lacteos</option>
                        <option value="Carnes y Aves">Carnes y Aves</option>
                        <option value="Cereales y Granos">Cereales y Granos</option>
                        <option value="Grasas Saludables">Grasas Saludables</option>
                        <option value="Suplementos Deportivos">Suplementos Deportivos</option>
                        <option value="Frutas">Frutas</option>
                        <option value="Legumbres">Legumbres</option>

                    </select>

                </div>

            </section>

            {usuario.roles[0] === 'ADMINISTRADOR' && 
                <div className="mt-5 flex justify-end">

                    <button
                        onClick={abrirFormularioCrear}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-3 rounded-lg transition"
                    >
                        + Crear alimento
                    </button>

                </div>
            }

            <section className="mt-6">

                {cargando && (
                    <p className="text-gray-600">
                        Cargando alimentos...
                    </p>
                )}

                {error && (
                    <p className="text-red-500">
                        {error}
                    </p>
                )}

                {!cargando && !error && (

                    

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                        
                        {alimentosFiltrados.map((alimento) => (

                            <AlimentoCard
                                key={alimento.id}
                                alimento={alimento}
                                onEditar={() => abrirFormularioEditar(alimento)}
                                onEliminar={() => abrirModalEliminar(alimento)}
                            />

                        ))}

                        {alimentosFiltrados.length === 0 && (
                            <div className="text-center py-10 bg-white rounded-xl border border-gray-200">
                                <p className="text-gray-500">
                                    No se encontraron alimentos.
                                </p>
                            </div>
                        )}

                    </div>

                )}

            </section>

            {modalFormularioAbierto && (
                <AlimentoFormulario
                    alimento={nuevoAlimento}
                    esEdicion={Boolean(alimentoEditandoId)}
                    onChange={cambiarCampo}
                    onCambiarPorcion={cambiarPorcion}
                    onCambiarMacronutriente={cambiarMacronutriente}
                    onCambiarDetalle={cambiarDetalleNutricional}
                    onAgregarEquivalencia={agregarEquivalencia}
                    onCambiarEquivalencia={cambiarEquivalencia}
                    onEliminarEquivalencia={eliminarEquivalencia}
                    onSubmit={guardarAlimento}
                    onCancelar={cerrarFormulario}
                    guardando={guardando}
                    error={errorFormulario}
                />
            )}

            <ModalEliminarAlimento
                alimento={alimentoAEliminar}
                onConfirmar={confirmarEliminacion}
                onCancelar={cerrarModalEliminar}
                eliminando={eliminando}
            />

        </main>
    );
}

export default AdministradorAlimentos;