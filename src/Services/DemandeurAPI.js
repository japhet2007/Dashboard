import api from "./api"; 

 const DemandeurAPI={
    create(demandeur){
        return api.post(`/demandeurs`, demandeur, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
    },
    getAll(){
        return api.get(`/demandeurs`);
    },
    get(id){
        return api.get(`/demandeurs/${id}`);
    },
    delete(id){
        return api.delete(`/demandeurs/${id}`);
    },
    update(demandeur, id){
        return api.put(`/demandeurs/${id}`, demandeur);
    }   
}
export default DemandeurAPI;
