import { useAuth } from "../../context/AuthContext";

function mostrarValor(valor, unidad = "") {
  if (valor === null || valor === undefined || valor === "") {
    return "No especificado";
  }

  if (typeof valor === "boolean") {
    return valor ? "Sí" : "No";
  }

  return `${valor}${unidad ? ` ${unidad}` : ""}`;
}

function CampoDetalle({ titulo, valor, unidad = "" }) {
  return (
    <div className="rounded-lg bg-gray-50 p-3">
      <p className="text-xs font-medium text-gray-500">
        {titulo}
      </p>
      <p className="mt-1 text-sm font-semibold text-gray-800">
        {mostrarValor(valor, unidad)}
      </p>
    </div>
  );
}

function SeccionDetalles({ titulo, children }) {
  return (
    <section className="space-y-3">
      <h4 className="text-sm font-bold text-gray-700">
        {titulo}
      </h4>
      <div className="grid grid-cols-2 gap-3">
        {children}
      </div>
    </section>
  );
}

function AlimentoCard({ alimento, onEditar, onEliminar }) {

  const { usuario } = useAuth();

  const etiquetas = alimento.etiquetas_clinicas || [];
  const equivalencias = alimento.equivalencias_nutricionales || [];

  const perfilFibra = alimento.perfil_glucemico_y_fibra || {};
  const lacteo = alimento.detalles_lacteo || {};
  const proteina = alimento.detalles_proteina_animal || {};
  const lipidico = alimento.perfil_lipidico || {};
  const suplemento = alimento.ficha_suplemento || {};
  const aminograma = suplemento.aminograma_destacado || {};
  const antioxidantes =
    alimento.perfil_glucemico_y_antioxidantes || {};

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">

      {/* Encabezado */}
      <div className="border-b border-gray-100 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-gray-800">
              {alimento.nombre}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Código: {alimento.codigo_alimento}
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            {alimento.categoria}
          </span>
        </div>
      </div>

      {/* Información nutricional general */}
      <div className="space-y-4 p-5">

        <div>
          <h4 className="mb-3 text-sm font-bold text-gray-700">
            Información nutricional
          </h4>

          <div className="grid grid-cols-2 gap-3">
            <CampoDetalle
              titulo="Calorías"
              valor={alimento.macronutrientes?.calorias}
              unidad="kcal"
            />

            <CampoDetalle
              titulo="Proteínas"
              valor={alimento.macronutrientes?.proteinas_g}
              unidad="g"
            />

            <CampoDetalle
              titulo="Carbohidratos"
              valor={alimento.macronutrientes?.carbohidratos_g}
              unidad="g"
            />

            <CampoDetalle
              titulo="Grasas totales"
              valor={alimento.macronutrientes?.grasas_totales_g}
              unidad="g"
            />
          </div>
        </div>

        <div className="rounded-lg border border-gray-100 p-3">
          <p className="text-xs font-medium text-gray-500">
            Porción estándar
          </p>

          <p className="mt-1 text-sm font-semibold text-gray-800">
            {mostrarValor(alimento.porcion_estandar?.cantidad)}
            {" "}
            {alimento.porcion_estandar?.unidad || ""}
          </p>
        </div>

        {/* Detalles específicos por categoría */}

        {alimento.categoria === "Lacteos" && (
          <SeccionDetalles titulo="Detalles de lácteos">
            <CampoDetalle
              titulo="Contiene lactosa"
              valor={lacteo.contiene_lactosa}
            />

            <CampoDetalle
              titulo="Nivel de lactosa"
              valor={lacteo.nivel_lactosa}
            />

            <CampoDetalle
              titulo="Calcio"
              valor={lacteo.calcio_mg}
              unidad="mg"
            />

            <CampoDetalle
              titulo="Enzima agregada"
              valor={lacteo.enzima_agregada}
            />

            <CampoDetalle
              titulo="Probióticos activos"
              valor={lacteo.probioticos_activos?.join(", ")}
            />

            <CampoDetalle
              titulo="Fortificado con"
              valor={lacteo.fortificado_con?.join(", ")}
            />
          </SeccionDetalles>
        )}

        {alimento.categoria === "Carnes y Aves" && (
          <SeccionDetalles titulo="Detalles de proteína animal">
            <CampoDetalle
              titulo="Corte"
              valor={proteina.corte}
            />

            <CampoDetalle
              titulo="Estado de medición"
              valor={proteina.estado_medicion}
            />

            <CampoDetalle
              titulo="Colesterol"
              valor={proteina.colesterol_mg}
              unidad="mg"
            />

            <CampoDetalle
              titulo="Sodio"
              valor={proteina.sodio_mg}
              unidad="mg"
            />

            <CampoDetalle
              titulo="Hierro hemínico"
              valor={proteina.hierro_heminico_mg}
              unidad="mg"
            />
          </SeccionDetalles>
        )}

        {["Cereales y Granos", "Legumbres"].includes(
          alimento.categoria
        ) && (
          <SeccionDetalles titulo="Perfil glucémico y fibra">
            <CampoDetalle
              titulo="Índice glucémico"
              valor={perfilFibra.indice_glucemico}
            />

            <CampoDetalle
              titulo="Clasificación IG"
              valor={perfilFibra.clasificacion_ig}
            />

            <CampoDetalle
              titulo="Fibra total"
              valor={perfilFibra.fibra_total_g}
              unidad="g"
            />

            <CampoDetalle
              titulo="Tipo de fibra"
              valor={perfilFibra.tipo_fibra_predominante}
            />

            <CampoDetalle
              titulo="Trazas de gluten"
              valor={perfilFibra.trazas_gluten}
            />

            <CampoDetalle
              titulo="Hierro no hemínico"
              valor={perfilFibra.hierro_no_heminico_mg}
              unidad="mg"
            />
          </SeccionDetalles>
        )}

        {alimento.categoria === "Grasas Saludables" && (
          <SeccionDetalles titulo="Perfil lipídico">
            <CampoDetalle
              titulo="Grasas monoinsaturadas"
              valor={lipidico.grasas_monoinsaturadas_g}
              unidad="g"
            />

            <CampoDetalle
              titulo="Grasas poliinsaturadas"
              valor={lipidico.grasas_poliinsaturadas_g}
              unidad="g"
            />

            <CampoDetalle
              titulo="Grasas saturadas"
              valor={lipidico.grasas_saturadas_g}
              unidad="g"
            />

            <CampoDetalle
              titulo="Ácido predominante"
              valor={lipidico.acido_predominante}
            />

            <CampoDetalle
              titulo="Potasio"
              valor={lipidico.potasio_mg}
              unidad="mg"
            />
          </SeccionDetalles>
        )}

        {alimento.categoria === "Suplementos Deportivos" && (
          <>
            <SeccionDetalles titulo="Ficha del suplemento">
              <CampoDetalle
                titulo="Marca"
                valor={suplemento.marca}
              />

              <CampoDetalle
                titulo="Formato"
                valor={suplemento.formato}
              />

              <CampoDetalle
                titulo="Sabor"
                valor={suplemento.sabor}
              />

              <CampoDetalle
                titulo="Endulzante"
                valor={suplemento.endulzante}
              />

              <CampoDetalle
                titulo="Velocidad de absorción"
                valor={suplemento.velocidad_absorcion}
              />
            </SeccionDetalles>

            <SeccionDetalles titulo="Aminograma destacado">
              <CampoDetalle
                titulo="Leucina"
                valor={aminograma.leucina_g}
                unidad="g"
              />

              <CampoDetalle
                titulo="BCAA totales"
                valor={aminograma.bcaa_totales_g}
                unidad="g"
              />
            </SeccionDetalles>
          </>
        )}

        {alimento.categoria === "Frutas" && (
          <SeccionDetalles titulo="Perfil glucémico y antioxidantes">
            <CampoDetalle
              titulo="Índice glucémico"
              valor={antioxidantes.indice_glucemico}
            />

            <CampoDetalle
              titulo="Carga glucémica"
              valor={antioxidantes.carga_glucemica}
            />

            <CampoDetalle
              titulo="Capacidad ORAC"
              valor={antioxidantes.capacidad_antioxidante_orac}
            />

            <CampoDetalle
              titulo="Compuestos bioactivos"
              valor={antioxidantes.compuestos_bioactivos?.join(", ")}
            />
          </SeccionDetalles>
        )}

        {/* Etiquetas clínicas */}
        {etiquetas.length > 0 && (
          <section>
            <h4 className="mb-2 text-sm font-bold text-gray-700">
              Etiquetas clínicas
            </h4>

            <div className="flex flex-wrap gap-2">
              {etiquetas.map((etiqueta, index) => (
                <span
                  key={`${etiqueta}-${index}`}
                  className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700"
                >
                  {etiqueta}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Equivalencias nutricionales */}
        {equivalencias.length > 0 && (
          <section>
            <h4 className="mb-2 text-sm font-bold text-gray-700">
              Equivalencias nutricionales
            </h4>

            <div className="space-y-2">
              {equivalencias.map((equivalencia, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-gray-100 p-3"
                >
                  <p className="text-sm font-semibold text-gray-800">
                    {equivalencia.alimento}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Porción: {equivalencia.porcion}
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    {equivalencia.motivo}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>

      {/* Acciones */}
      {usuario.roles[0] === 'ADMINISTRADOR' && 
        <div className="mt-auto flex gap-3 border-t border-gray-100 p-5">
          <button
            type="button"
            onClick={onEditar}
            className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Actualizar
          </button>

          <button
            type="button"
            onClick={onEliminar}
            className="flex-1 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Eliminar
          </button>
        </div>
      }
    </article>
  );
}

export default AlimentoCard;
