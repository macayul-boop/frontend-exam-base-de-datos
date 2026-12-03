
function CamposGlucemicosFibra({ detalles, onChange }) {
  const datos = {
    indice_glucemico: "",
    clasificacion_ig: "",
    fibra_total_g: "",
    tipo_fibra_predominante: "",
    trazas_gluten: false,
    hierro_no_heminico_mg: "",
    recomendacion_absorcion: "",
    ...detalles
  };

  const cambiarNumero = (campo, valor) => {
    onChange(campo, valor === "" ? "" : Number(valor));
  };

  return (
    <section className="space-y-4 border-t pt-5">
      <h3 className="text-lg font-semibold text-gray-800">
        Perfil glucémico y fibra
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
            Clasificación del índice glucémico
          </label>
          <input
            type="text"
            value={datos.clasificacion_ig}
            onChange={(e) =>
              onChange("clasificacion_ig", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
            placeholder="Ej: Bajo, medio o alto"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Fibra total (g)
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={datos.fibra_total_g}
            onChange={(e) =>
              cambiarNumero("fibra_total_g", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tipo de fibra predominante
          </label>
          <input
            type="text"
            value={datos.tipo_fibra_predominante}
            onChange={(e) =>
              onChange("tipo_fibra_predominante", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
            placeholder="Ej: Soluble, insoluble..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Hierro no hemínico (mg)
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={datos.hierro_no_heminico_mg}
            onChange={(e) =>
              cambiarNumero("hierro_no_heminico_mg", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            ¿Contiene trazas de gluten?
          </label>
          <select
            value={String(datos.trazas_gluten)}
            onChange={(e) =>
              onChange("trazas_gluten", e.target.value === "true")
            }
            className="mt-1 w-full rounded-lg border p-2"
          >
            <option value="false">No</option>
            <option value="true">Sí</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Recomendación para mejorar la absorción
        </label>
        <textarea
          value={datos.recomendacion_absorcion}
          onChange={(e) =>
            onChange("recomendacion_absorcion", e.target.value)
          }
          className="mt-1 w-full rounded-lg border p-2"
          rows="3"
          placeholder="Ej: Consumir junto con alimentos ricos en vitamina C..."
        />
      </div>
    </section>
  );
}

export default CamposGlucemicosFibra;
