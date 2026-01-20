// import API from "./api";

// export const createLoad = (data) =>
//     API.post("/loads", data);

// export const getNearbyLoads = () =>
//     API.get("/loads/nearby");

// export const acceptLoad = (id) =>
//     API.post(`/loads/${id}/accept`);

// export const getMyLoads = () =>
//     API.get("/loads/my");
import API from "./api";

export const createLoad = (data) => {
    return API.post("/loads", data);
};

export const getNearbyLoads = () => {
    return API.get("/loads/nearby");
};

export const acceptLoad = (id) => {
    return API.post(`/loads/${id}/accept`);
};

export const getMyLoads = () => {
    return API.get("/loads/my");
};

