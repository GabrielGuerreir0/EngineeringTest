import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import "./ModalEdit.css";
const ModalEdit = ({ isOpen, onClose, id }) => {
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const mutation = useMutation({
    mutationFn: async (updatedPost) => {
      const { data } = await axios.patch(
        `https://dev.codeleap.co.uk/careers/${id}/`,
        updatedPost,
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["posts"]);
      onClose();
    },
    onError: (error) => {
      console.error("Erro ao editar:", error);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate({
      title,
      content,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay-edit">
      <div className="modal">
        <h2 className="modal-title">Edit item</h2>
        <form className="modal-form" onSubmit={handleSubmit}>
          <label className="title-input" htmlFor="input">
            Title
          </label>
          <input
            type="text"
            className="modal-input"
            placeholder="Hello world"
            onChange={(e) => setTitle(e.target.value)}
          />
          <label htmlFor="content" className="title-input">
            Content
          </label>
          <textarea
            className="modal-text"
            placeholder="Content here"
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="modal-buttons">
            <button className="cancel-button" onClick={onClose}>
              Cancel
            </button>
            <button
              className="save-button"
              type="submit"
              disabled={!title.trim() || !content.trim()}
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default ModalEdit;
