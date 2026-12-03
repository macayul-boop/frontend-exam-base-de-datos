
function CamposLacteos({ detalles, onChange }) {

    // Valores iniciales para los campos del perfil
    const datos = {
  contiene_lactosa: false,
  nivel_lactosa: "",
  calcio_mg: "",
  enzima_agregada: "",
  ...detalles,
  probioticos_activos: detalles?.probioticos_activos || [],
  fortificado_con: detalles?.fortificado_con || []
};

    const cambiarLista = (campo, valor) => {
        onChange(
            campo,
            valor.split(",").map(item => item.trim()).filter(Boolean)
        );
    };

    return (
        <section className="border-t pt-5 space-y-4">

            <div>
                <h3 className="text-lg font-bold text-gray-800">
                    Información específica de lácteos
                </h3>

                <p className="text-sm text-gray-500">
                    Características nutricionales y composición del producto.
                </p>
            </div>

            {/* Contiene lactosa */}
            <div>
                <label className="block text-sm font-medium mb-2">
                    ¿Contiene lactosa?
                </label>

                <select
                    value={String(datos.contiene_lactosa)}
                    onChange={(e) => onChange(
                        "contiene_lactosa",
                        e.target.value === "true"
                    )}
                    className="w-full border rounded-lg p-3 bg-white"
                >
                    <option value="true">Sí</option>
                    <option value="false">No</option>
                </select>
            </div>

            {/* Nivel de lactosa */}
            <div>
                <label className="block text-sm font-medium mb-2">
                    Nivel de lactosa
                </label>

                <input
                    type="text"
                    value={datos.nivel_lactosa}
                    onChange={(e) => onChange("nivel_lactosa", e.target.value)}
                    placeholder="Ejemplo: Bajo"
                    className="w-full border rounded-lg p-3"
                />
            </div>

            {/* Calcio */}
            <div>
                <label className="block text-sm font-medium mb-2">
                    Calcio (mg)
                </label>

                <input
                    type="number"
                    min="0"
                    step="any"
                    value={datos.calcio_mg}
                    onChange={(e) => onChange("calcio_mg", e.target.value)}
                    className="w-full border rounded-lg p-3"
                />
            </div>

            {/* Enzima agregada */}
            <div>
                <label className="block text-sm font-medium mb-2">
                    Enzima agregada
                </label>

                <input
                    type="text"
                    value={datos.enzima_agregada}
                    onChange={(e) => onChange("enzima_agregada", e.target.value)}
                    placeholder="Ejemplo: Lactasa"
                    className="w-full border rounded-lg p-3"
                />
            </div>

            {/* Probióticos */}
            <div>
                <label className="block text-sm font-medium mb-2">
                    Probióticos activos
                </label>

                <textarea
                    rows="2"
                    defaultValue={datos.probioticos_activos.join(", ")}
                    onChange={(e) => cambiarLista("probioticos_activos", e.target.value)}
                    placeholder="Lactobacillus bulgaricus, Streptococcus thermophilus"
                    className="w-full border rounded-lg p-3"
                />
            </div>

            {/* Fortificado con */}
            <div>
                <label className="block text-sm font-medium mb-2">
                    Fortificado con
                </label>

                <textarea
                    rows="2"
                    defaultValue={datos.fortificado_con.join(", ")}
                    onChange={(e) => cambiarLista("fortificado_con", e.target.value)}
                    placeholder="Vitamina D, Vitamina A, Calcio"
                    className="w-full border rounded-lg p-3"
                />
            </div>

        </section>
    );
}

export default CamposLacteos;
