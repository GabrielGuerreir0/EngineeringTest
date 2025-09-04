import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import "./ModalDelete.css";

const ModalDelete = ({ isOpen, onClose, id }) => {
  const queryClient = useQueryClient();

  // Mutation para deletar o post
  const deleteMutation = useMutation({
    mutationFn: async (postId) => {
      await axios.delete(`https://dev.codeleap.co.uk/careers/${postId}/`);
    },
    onSuccess: () => {
      // Atualiza automaticamente a lista de posts
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      onClose();
    },
    onError: (error) => {
      console.error("Erro ao deletar o item:", error);
      alert("Não foi possível deletar o item.");
    },
  });

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-delete">
        <h2 className="modal-title">
          Are you sure you want to delete this item?
        </h2>
        <div className="modal-buttons">
          <button className="cancel-button" onClick={onClose}>
            Cancel
          </button>
          <button
            className="delete-button"
            onClick={() => deleteMutation.mutate(id)}
            disabled={deleteMutation.isLoading} // desabilita botão enquanto deleta
          >
            {deleteMutation.isLoading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalDelete;
