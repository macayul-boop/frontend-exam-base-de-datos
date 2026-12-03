
function CamposProteinaAnimal({ detalles, onChange }) {
  const datos = {
    corte: "",
    estado_medicion: "",
    colesterol_mg: "",
    sodio_mg: "",
    hierro_heminico_mg: "",
    ...detalles
  };

  const cambiarNumero = (campo, valor) => {
    onChange(campo, valor === "" ? "" : Number(valor));
  };

  return (
    <section className="space-y-4 border-t pt-5">
      <h3 className="text-lg font-semibold text-gray-800">
        Detalles de proteína animal
      </h3>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Corte
        </label>
        <input
          type="text"
          value={datos.corte}
          onChange={(e) => onChange("corte", e.target.value)}
          className="mt-1 w-full rounded-lg border p-2"
          placeholder="Ej: Pechuga, lomo, posta..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Estado de medición
        </label>
        <input
          type="text"
          value={datos.estado_medicion}
          onChange={(e) => onChange("estado_medicion", e.target.value)}
          className="mt-1 w-full rounded-lg border p-2"
          placeholder="Ej: Crudo, cocido, a la plancha..."
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Colesterol (mg)
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={datos.colesterol_mg}
            onChange={(e) =>
              cambiarNumero("colesterol_mg", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Sodio (mg)
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={datos.sodio_mg}
            onChange={(e) =>
              cambiarNumero("sodio_mg", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Hierro hemínico (mg)
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={datos.hierro_heminico_mg}
            onChange={(e) =>
              cambiarNumero("hierro_heminico_mg", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>
      </div>
    </section>
  );
}

export default CamposProteinaAnimal;
