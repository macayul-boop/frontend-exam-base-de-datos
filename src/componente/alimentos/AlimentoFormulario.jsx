import CamposLacteos from "../../componente/alimentos/campos/CamposLacteos";
import CamposProteinaAnimal from "./campos/CamposProteinaAnimal";
import CamposGlucemicosFibra from "./campos/CamposGlucemicosFibra";
import CamposPerfilLipidico from "./campos/CamposPerfilLipidico";
import CamposSuplemento from "./campos/CamposSuplemento";
import CamposAntioxidantes from "./campos/CamposAntioxidantes";

function AlimentoFormulario({
    alimento,
    esEdicion,
    onChange,
    onCambiarPorcion,
    onCambiarMacronutriente,
    onCambiarDetalle,
    onAgregarEquivalencia,
    onCambiarEquivalencia,
    onEliminarEquivalencia,
    onSubmit,
    onCancelar,
    guardando,
    error
}) {

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl shadow-xl">

                {/* Encabezado */}
                <div className="flex justify-between items-center p-6 border-b">
                    <div>
                        <h2 className="text-xl font-bold">
                            {esEdicion ? "Editar alimento" : "Crear alimento"}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Completa la información del nuevo alimento.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onCancelar}
                        className="text-gray-500 hover:text-gray-800 text-2xl"
                    >
                        &times;
                    </button>
                </div>

                <form onSubmit={onSubmit} className="p-6 space-y-6">

                    {/* Información general */}
                    <section>
                        <h3 className="font-bold text-gray-800 mb-4">
                            Información general
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Código del alimento
                                </label>

                                <input
                                    type="text"
                                    required
                                    value={alimento.codigo_alimento}
                                    onChange={(e) => onChange("codigo_alimento", e.target.value)}
                                    placeholder="ALI-010"
                                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Nombre
                                </label>

                                <input
                                    type="text"
                                    required
                                    value={alimento.nombre}
                                    onChange={(e) => onChange("nombre", e.target.value)}
                                    placeholder="Nombre del alimento"
                                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium mb-2">
                                    Categoría
                                </label>

                                <select
                                    value={alimento.categoria}
                                    onChange={(e) => onChange("categoria", e.target.value)}
                                    className="w-full border rounded-lg p-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="Lacteos">Lacteos</option>
                                    <option value="Carnes y Aves">Carnes y Aves</option>
                                    <option value="Cereales y Granos">Cereales y Granos</option>
                                    <option value="Grasas Saludables">Grasas Saludables</option>
                                    <option value="Suplementos Deportivos">Suplementos Deportivos</option>
                                    <option value="Frutas">Frutas</option>
                                    <option value="Legumbres">Legumbres</option>
                                </select>
                            </div>

                        </div>
                    </section>

                    {/* Porción estándar */}
                    <section>
                        <h3 className="font-bold text-gray-800 mb-4">
                            Porción estándar
                        </h3>

                        <div className="grid grid-cols-2 gap-4">

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Cantidad
                                </label>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="any"
                                    required
                                    value={alimento.porcion_estandar.cantidad}
                                    onChange={(e) => onCambiarPorcion("cantidad", e.target.value)}
                                    className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">
                                    Unidad
                                </label>

                                <select
                                    value={alimento.porcion_estandar.unidad}
                                    onChange={(e) => onCambiarPorcion("unidad", e.target.value)}
                                    className="w-full border rounded-lg p-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="g">Gramos (g)</option>
                                    <option value="ml">Mililitros (ml)</option>
                                    <option value="unidad">Unidad</option>
                                </select>
                            </div>

                        </div>
                    </section>

                    {/* Macronutrientes */}
                    <section>
                        <h3 className="font-bold text-gray-800 mb-4">
                            Macronutrientes
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            {[
                                { campo: "calorias", etiqueta: "Calorías (kcal)" },
                                { campo: "proteinas_g", etiqueta: "Proteínas (g)" },
                                { campo: "carbohidratos_g", etiqueta: "Carbohidratos (g)" },
                                { campo: "grasas_totales_g", etiqueta: "Grasas totales (g)" }
                            ].map((item) => (

                                <div key={item.campo}>
                                    <label className="block text-sm font-medium mb-2">
                                        {item.etiqueta}
                                    </label>

                                    <input
                                        type="number"
                                        min="0"
                                        step="any"
                                        required
                                        value={alimento.macronutrientes[item.campo]}
                                        onChange={(e) => onCambiarMacronutriente(item.campo, e.target.value)}
                                        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                            ))}

                        </div>
                    </section>

                    {alimento.categoria === "Lacteos" && (
                        <CamposLacteos
                            detalles={alimento.detalles_lacteo || {}}
                            onChange={(campo, valor) =>
                                onCambiarDetalle(
                                    "detalles_lacteo",
                                    campo,
                                    valor
                                )
                            }
                        />
                    )}

                    {alimento.categoria === "Carnes y Aves" && (
                        <CamposProteinaAnimal
                            detalles={alimento.detalles_proteina_animal || {}}
                            onChange={(campo, valor) =>
                            onCambiarDetalle("detalles_proteina_animal", campo, valor)
                            }
                        />
                    )}

                    {["Cereales y Granos", "Legumbres"].includes(alimento.categoria) && (
                        <CamposGlucemicosFibra
                            detalles={alimento.perfil_glucemico_y_fibra || {}}
                            onChange={(campo, valor) =>
                            onCambiarDetalle("perfil_glucemico_y_fibra", campo, valor)
                            }
                        />
                    )}

                    {alimento.categoria === "Grasas Saludables" && (
                        <CamposPerfilLipidico
                            detalles={alimento.perfil_lipidico || {}}
                            onChange={(campo, valor) =>
                            onCambiarDetalle("perfil_lipidico", campo, valor)
                            }
                        />
                    )}

                    {alimento.categoria === "Suplementos Deportivos" && (
                        <CamposSuplemento
                            detalles={alimento.ficha_suplemento || {}}
                            onChange={(campo, valor) =>
                            onCambiarDetalle("ficha_suplemento", campo, valor)
                            }
                        />
                    )}

                    {alimento.categoria === "Frutas" && (
                        <CamposAntioxidantes
                            detalles={alimento.perfil_glucemico_y_antioxidantes || {}}
                            onChange={(campo, valor) =>
                            onCambiarDetalle("perfil_glucemico_y_antioxidantes", campo, valor)
                            }
                        />
                    )}

                    {/* Etiquetas clínicas */}
                    <section>
                        <h3 className="font-bold text-gray-800 mb-2">
                            Etiquetas clínicas
                        </h3>

                        <textarea
                            rows="3"
                            defaultValue={alimento.etiquetas_clinicas.join(", ")}
                            onChange={(e) => onChange(
                                "etiquetas_clinicas",
                                e.target.value.split(",").map((etiqueta) => etiqueta.trim()).filter(Boolean)
                            )}
                            placeholder="Ejemplo: Alto en proteína, Sin azúcar añadida, Vegano"
                            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <p className="text-xs text-gray-500 mt-1">
                            Separa las etiquetas utilizando comas.
                        </p>
                    </section>


                    {/* Equivalencias nutricionales */}
                    <section className="border-t pt-5 space-y-4">

                        <div>
                            <h3 className="text-lg font-bold text-gray-800">
                                Equivalencias nutricionales
                            </h3>

                            <p className="text-sm text-gray-500">
                                Agrega alimentos que puedan utilizarse como alternativas nutricionales.
                            </p>
                        </div>

                        {alimento.equivalencias_nutricionales.map((equivalencia, index) => (

                            <div
                                key={index}
                                className="border border-gray-200 rounded-lg p-4 space-y-3"
                            >

                                <div className="flex justify-between items-center">

                                    <h4 className="font-semibold text-gray-700">
                                        Equivalencia {index + 1}
                                    </h4>

                                    <button
                                        type="button"
                                        onClick={() => onEliminarEquivalencia(index)}
                                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                                    >
                                        Eliminar
                                    </button>

                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Alimento equivalente
                                    </label>

                                    <input
                                        type="text"
                                        value={equivalencia.alimento}
                                        onChange={(e) => onCambiarEquivalencia(
                                            index,
                                            "alimento",
                                            e.target.value
                                        )}
                                        placeholder="Ejemplo: Quesillo fresco"
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Porción
                                    </label>

                                    <input
                                        type="text"
                                        value={equivalencia.porcion}
                                        onChange={(e) => onCambiarEquivalencia(
                                            index,
                                            "porcion",
                                            e.target.value
                                        )}
                                        placeholder="Ejemplo: 120g"
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Motivo de equivalencia
                                    </label>

                                    <textarea
                                        rows="2"
                                        value={equivalencia.motivo}
                                        onChange={(e) => onCambiarEquivalencia(
                                            index,
                                            "motivo",
                                            e.target.value
                                        )}
                                        placeholder="Explica por qué son equivalentes..."
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>

                            </div>

                        ))}

                        <button
                            type="button"
                            onClick={onAgregarEquivalencia}
                            className="w-full border-2 border-dashed border-blue-400 text-blue-600 hover:bg-blue-50 rounded-lg p-3 font-semibold transition"
                        >
                            + Agregar equivalencia
                        </button>

                    </section>


                    {/* Error */}
                    {error && (
                        <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    {/* Botones */}
                    <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t">

                        <button
                            type="button"
                            onClick={onCancelar}
                            className="px-5 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            disabled={guardando}
                            className="px-5 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50"
                        >
                            {guardando
                                ? "Guardando..."
                                : esEdicion
                                    ? "Guardar cambios"
                                    : "Crear alimento"}
                        </button>

                    </div>

                </form>

            </div>
        </div>
    );
}

export default AlimentoFormulario;
