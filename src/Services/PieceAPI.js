import api from "./api"; 

 const pieceApi={
    create(piece){
        return api.post(`/pieces`, piece);
    },
    getAll(){
        return api.get(`/pieces`);
    },
    get(id){
        return api.get(`/pieces/${id}`);
    },
    delete(id){
        return api.delete(`/pieces/${id}`);
    },
    update(piece, id){
        return api.put(`/pieces/${id}`, piece);
    }   
}
export default pieceApi;
