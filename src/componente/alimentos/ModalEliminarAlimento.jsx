
function ModalEliminarAlimento({
  alimento,
  onConfirmar,
  onCancelar,
  eliminando
}) {
  if (!alimento) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

        <h2 className="text-xl font-bold text-gray-800">
          Eliminar alimento
        </h2>

        <p className="mt-3 text-gray-600">
          ¿Estás seguro de que deseas eliminar
          {" "}
          <strong>{alimento.nombre}</strong>?
        </p>

        <p className="mt-2 text-sm text-red-600">
          Esta acción no se puede deshacer.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancelar}
            disabled={eliminando}
            className="rounded-lg border px-4 py-2 text-gray-700 hover:bg-gray-100 disabled:opacity-50"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={onConfirmar}
            disabled={eliminando}
            className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
          >
            {eliminando ? "Eliminando..." : "Eliminar"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default ModalEliminarAlimento;
