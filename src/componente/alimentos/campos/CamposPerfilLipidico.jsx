
function CamposPerfilLipidico({ detalles, onChange }) {
  const datos = {
    grasas_monoinsaturadas_g: "",
    grasas_poliinsaturadas_g: "",
    grasas_saturadas_g: "",
    acido_predominante: "",
    potasio_mg: "",
    ...detalles
  };

  const cambiarNumero = (campo, valor) => {
    onChange(campo, valor === "" ? "" : Number(valor));
  };

  return (
    <section className="space-y-4 border-t pt-5">
      <h3 className="text-lg font-semibold text-gray-800">
        Perfil lipídico
      </h3>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Grasas monoinsaturadas (g)
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={datos.grasas_monoinsaturadas_g}
            onChange={(e) =>
              cambiarNumero("grasas_monoinsaturadas_g", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Grasas poliinsaturadas (g)
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={datos.grasas_poliinsaturadas_g}
            onChange={(e) =>
              cambiarNumero("grasas_poliinsaturadas_g", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Grasas saturadas (g)
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={datos.grasas_saturadas_g}
            onChange={(e) =>
              cambiarNumero("grasas_saturadas_g", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Potasio (mg)
          </label>
          <input
            type="number"
            min="0"
            step="any"
            value={datos.potasio_mg}
            onChange={(e) =>
              cambiarNumero("potasio_mg", e.target.value)
            }
            className="mt-1 w-full rounded-lg border p-2"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Ácido predominante
        </label>
        <input
          type="text"
          value={datos.acido_predominante}
          onChange={(e) =>
            onChange("acido_predominante", e.target.value)
          }
          className="mt-1 w-full rounded-lg border p-2"
          placeholder="Ej: Ácido oleico, linoleico..."
        />
      </div>
    </section>
  );
}

export default CamposPerfilLipidico;
