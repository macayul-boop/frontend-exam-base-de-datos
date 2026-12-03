
function CamposAntioxidantes({ detalles, onChange }) {
  const datos = {
    indice_glucemico: "",
    carga_glucemica: "",
    capacidad_antioxidante_orac: "",
    ...detalles,
    compuestos_bioactivos: detalles?.compuestos_bioactivos || []
};

  const cambiarNumero = (campo, valor) => {
    onChange(campo, valor === "" ? "" : Number(valor));
  };

  const cambiarLista = (campo, valor) => {
    onChange(
      campo,
      valor.split(",").map(item => item.trim()).filter(Boolean)
    );
  };

  return (
    <section className="space-y-4 border-t pt-5">
      <h3 className="text-lg font-semibold text-gray-800">
        Perfil glucémico y antioxidantes
      </h3>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Índice glucémico
          </label>
          <input
            type="number"
            min="0"
            value={datos.indice_glucemico}
            onChange={(e) =>
              cambiarNumero("indice_glucemico", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Carga glucémica
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={datos.carga_glucemica}
            onChange={(e) =>
              cambiarNumero("carga_glucemica", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Capacidad antioxidante ORAC
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={datos.capacidad_antioxidante_orac}
            onChange={(e) =>
              cambiarNumero("capacidad_antioxidante_orac", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Compuestos bioactivos
        </label>
        <textarea
          defaultValue={datos.compuestos_bioactivos.join(", ")}
          onChange={(e) =>
            cambiarLista("compuestos_bioactivos", e.target.value)
          }
          rows="3"
          className="mt-1 w-full rounded-lg border p-2"
          placeholder="Ej: Antocianinas, quercetina, polifenoles..."
        />
        <p className="mt-1 text-xs text-gray-500">
          Separa los diferentes compuestos utilizando comas.
        </p>
      </div>
    </section>
  );
}

export default CamposAntioxidantes;
