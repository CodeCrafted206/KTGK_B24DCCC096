import PostCard from "./PostCard";
import { Post } from "../types";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

function PostList({ posts, onDelete }: Props) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Danh sách bài viết ({filtered.length})</h2>
      <input
        placeholder="Tìm kiếm theo tiêu đề..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={() => navigate("/create")}>Viết bài mới</button>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 20 }}>
        {filtered.map((post) => (
          <PostCard key={post.id} post={post} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}

export default PostList;