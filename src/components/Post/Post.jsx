import React, { useState } from "react";
import "./Post.css";
import { getTimeDifference } from "../../utils/getTimeDifference";
import ModalDelete from "../ModalDelete/Modaldelete";
import ModalEdit from "../ModalEdit/ModalEdit";

const Post = ({ post }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const { title, username, created_datetime, content, id } = post;
  const timeSincePost = getTimeDifference(created_datetime);

  const isMyPost = localStorage.getItem("username") === username;

  const splitIntoParagraphs = (text) => {
    const words = text.split(" ");
    const result = [];
    let temp = [];
    let divider = 35;

    words.forEach((word, index) => {
      temp.push(word);
      if ((index + 1) % divider === 0) {
        result.push(temp.join(" "));
        temp = [];
      }
    });

    if (temp.length > 0) result.push(temp.join(" "));
    return result;
  };

  return (
    <div className="post">
      <div className="post-header">
        <h2 className="post-title">{title}</h2>
        <div className="post-actions">
          {isMyPost && (
            <>
              <img
                className="post-delete"
                src="./src/assets/delete.png"
                alt="delete"
                onClick={() => setShowDeleteModal(true)}
              />
              <img
                className="post-edit"
                src="./src/assets/edit.png"
                alt="edit"
                onClick={() => setShowEditModal(true)}
              />
            </>
          )}
        </div>
      </div>
      <div className="post-body">
        <div className="post-info">
          <p className="post-author">
            @<span className="author">{username}</span>
          </p>
          <p className="post-time">{timeSincePost}</p>
        </div>
        <div className="post-text">
          {splitIntoParagraphs(content).map((paragraph, i) => (
            <p key={i} className="post-paragraph">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {showEditModal && (
        <ModalEdit
          isOpen={showEditModal}
          onClose={() => setShowEditModal(false)}
          id={id}
        />
      )}

      {showDeleteModal && (
        <ModalDelete
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          id={id}
        />
      )}
    </div>
  );
};

export default Post;
