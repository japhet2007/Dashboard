import api from "./api"; 

 const motifApi={
    create(motif){
        return api.post(`/motifs`, motif);
    },
    getAll(){
        return api.get(`/motifs`);
    },
    get(id){
        return api.get(`/motifs/${id}`);
    },
    delete(id){
        return api.delete(`/motifs/${id}`);
    },
    update(motif, id){
        return api.put(`/motifs/${id}`, motif);
    }   
}
export default motifApi;
