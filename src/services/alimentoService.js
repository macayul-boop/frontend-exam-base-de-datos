
import axiosClient from "../api/axiosClient";

const BASE_URL = "/alimentos";

// Obtener todos los alimentos
export const obtenerAlimentos = () => {
    return axiosClient.get(BASE_URL);
};

// Obtener alimento por ID
export const obtenerAlimentoPorId = (id) => {
    return axiosClient.get(`${BASE_URL}/${id}`);
};

// Buscar alimento por código
export const buscarPorCodigo = (codigo) => {
    return axiosClient.get(
        `${BASE_URL}/codigo/${encodeURIComponent(codigo)}`
    );
};

// Buscar alimentos por categoría
export const buscarPorCategoria = (categoria) => {
    return axiosClient.get(
        `${BASE_URL}/categoria/${encodeURIComponent(categoria)}`
    );
};

// Buscar alimentos por nombre
export const buscarPorNombre = (nombre) => {
    return axiosClient.get(
        `${BASE_URL}/nombre/${encodeURIComponent(nombre)}`
    );
};

// Crear alimento
export const crearAlimento = (alimento) => {
    return axiosClient.post(BASE_URL, alimento);
};

// Actualizar alimento
export const actualizarAlimento = (id, alimento) => {
    return axiosClient.put(`${BASE_URL}/${id}`, alimento);
};

// Eliminar alimento
export const eliminarAlimento = (id) => {
    return axiosClient.delete(`${BASE_URL}/${id}`);
};
