import { Link } from "react-router-dom";
import { Post } from "../types";

interface Props {
  post: Post;
  onDelete: (id: number) => void;
}

function PostCard({ post, onDelete }: Props) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10, width: 300 }}>
      <img src={post.thumbnail} alt={post.title} width="100%" />
      <h3>{post.title}</h3>
      <p><b>Tác giả:</b> {post.author}</p>
      <p>{post.content.slice(0, 100)}...</p>
      <div>
        <Link to={`/posts/${post.id}`}>Đọc thêm</Link>
        <button onClick={() => onDelete(post.id)} style={{ marginLeft: 10 }}>Xóa</button>
      </div>
    </div>
  );
}

export default PostCard;