import React from "react";
import { useQuery } from "@tanstack/react-query";
import "./Main.css";
import FormPost from "../../components/FormPost/FormPost";
import Post from "../../components/Post/Post";
import axios from "axios";

const fetchPosts = async () => {
  const response = await axios.get("https://dev.codeleap.co.uk/careers/");
  console.log(response.data);
  return response.data;
};

const Main = () => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  if (isLoading) return <p>Carregando posts...</p>;
  if (error) return <p>Erro ao carregar posts.</p>;

  const posts = data.results;

  return (
    <div className="page">
      <div className="container">
        <div className="header">
          <h1 className="title">CodeLeap Network</h1>
        </div>
        <div className="content">
          <FormPost />
          {posts.map((post) => (
            <Post key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Main;
