import api from "./api";

const TraitantAPI={
    create(traitant){
        return api.post(`/traitants`, traitant,{
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
    },
    getAll(){
        return api.get(`/traitants`);
    },
    get(id){
        return api.get(`/traitants/${id}`);
    },
    delete(id){
        return api.delete(`/traitants/${id}`);
    },
    update(traitant, id){
        return api.put(`/traitants/${id}`, traitant);
    }   
}

export default TraitantAPI;

