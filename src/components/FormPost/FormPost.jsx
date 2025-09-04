import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import "./FormPost.css";

const FormPost = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newPost) =>
      axios.post("https://dev.codeleap.co.uk/careers/", newPost),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      setTitle("");
      setContent("");
      setSuccess(true);
    },
    onError: (err) => {
      console.error(err);
      setError("Erro ao criar post.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    mutation.mutate({
      username: localStorage.getItem("username"),
      title,
      content,
    });
  };

  return (
    <form className="form-post" onSubmit={handleSubmit}>
      <h1 className="form-post-title">What’s on your mind?</h1>

      <label className="input-title" htmlFor="name">
        Title
      </label>
      <input
        type="text"
        className="form-post-input"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Hello world"
      />
      <label className="input-title" htmlFor="message">
        Content
      </label>
      <textarea
        className="form-post-textarea"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Content here"
      />
      <div className="form-post-button">
        <button
          type="submit"
          className="form-post-submit"
          disabled={!title.trim() || !content.trim() || mutation.isLoading}
        >
          Create
        </button>
      </div>
    </form>
  );
};

export default FormPost;
