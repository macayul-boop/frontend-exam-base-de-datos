

function CamposSuplemento({ detalles, onChange }) {
  const datos = {
  marca: "",
  formato: "",
  sabor: "",
  endulzante: "",
  velocidad_absorcion: "",
  ...detalles,
  aminograma_destacado: {
  leucina_g: "",
  bcaa_totales_g: "",
  ...(detalles?.aminograma_destacado || {})
}
};

  const cambiarNumero = (campo, valor) => {
    onChange(
      "aminograma_destacado",
      {
        ...datos.aminograma_destacado,
        [campo]: valor === "" ? "" : Number(valor)
      }
    );
  };

  return (
    <section className="space-y-4 border-t pt-5">
      <h3 className="text-lg font-semibold text-gray-800">
        Ficha del suplemento
      </h3>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Marca
          </label>
          <input
            type="text"
            value={datos.marca}
            onChange={(e) => onChange("marca", e.target.value)}
            className="mt-1 w-full rounded-lg border p-2"
            placeholder="Ej: Optimum Nutrition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Formato
          </label>
          <input
            type="text"
            value={datos.formato}
            onChange={(e) => onChange("formato", e.target.value)}
            className="mt-1 w-full rounded-lg border p-2"
            placeholder="Ej: Polvo, cápsulas..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Sabor
          </label>
          <input
            type="text"
            value={datos.sabor}
            onChange={(e) => onChange("sabor", e.target.value)}
            className="mt-1 w-full rounded-lg border p-2"
            placeholder="Ej: Chocolate, vainilla..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Endulzante
          </label>
          <input
            type="text"
            value={datos.endulzante}
            onChange={(e) => onChange("endulzante", e.target.value)}
            className="mt-1 w-full rounded-lg border p-2"
            placeholder="Ej: Sucralosa, stevia..."
          />
        </div>
      </div>

      <div className="rounded-lg bg-gray-50 p-4 space-y-4">
        <h4 className="font-semibold text-gray-800">
          Aminograma destacado
        </h4>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Leucina (g)
            </label>
            <input
              type="number"
              min="0"
              step="any"
              value={datos.aminograma_destacado.leucina_g}
              onChange={(e) =>
                cambiarNumero("leucina_g", e.target.value)
              }
              className="mt-1 w-full rounded-lg border p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              BCAA totales (g)
            </label>
            <input
              type="number"
              min="0"
              step="any"
              value={datos.aminograma_destacado.bcaa_totales_g}
              onChange={(e) =>
                cambiarNumero("bcaa_totales_g", e.target.value)
              }
              className="mt-1 w-full rounded-lg border p-2"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Velocidad de absorción
        </label>
        <input
          type="text"
          value={datos.velocidad_absorcion}
          onChange={(e) =>
            onChange("velocidad_absorcion", e.target.value)
          }
          className="mt-1 w-full rounded-lg border p-2"
          placeholder="Ej: Rápida, moderada, lenta..."
        />
      </div>
    </section>
  );
}

export default CamposSuplemento;
