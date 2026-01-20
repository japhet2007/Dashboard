import api from "./api"; 

 const departementAPI={
    create(departement){
        return api.post(`/departements`, departement);
    },
    getAll(){
        return api.get(`/departements`);
    },
    get(id){
        return api.get(`/departements/${id}`);
    },
    delete(id){
        return api.delete(`/departements/${id}`);
    },
    update(departement, id){
        return api.put(`/departements/${id}`, departement);
    }   
}
export default departementAPI;
