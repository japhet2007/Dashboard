import api from "./api"; 

 const levelApi={
    create(niveau){
        return api.post(`/niveaux`, niveau);
    },
    getAll(){
        return api.get(`/niveaux`);
    },
    get(id){
        return api.get(`/niveaux/${id}`);
    },
    delete(id){
        return api.delete(`/niveaux/${id}`);
    },
    update(departement, id){
        return api.put(`/niveaux/${id}`, departement);
    }   
}
export default levelApi;
