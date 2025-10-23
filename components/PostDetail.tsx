import { useParams, useNavigate, Link } from "react-router-dom";
import { Post } from "../types";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

function PostDetail({ posts, onDelete }: Props) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết!</p>;

  return (
    <div>
      <h2>{post.title}</h2>
      <img src={post.thumbnail} alt={post.title} width="300" />
      <p><b>Tác giả:</b> {post.author}</p>
      <p><b>Ngày đăng:</b> {post.date}</p>
      <p><b>Thể loại:</b> {post.category}</p>
      <p>{post.content}</p>
      <button onClick={() => navigate("/")}>Quay lại</button>
      <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
      <button onClick={() => { onDelete(post.id); alert("Đã xóa bài viết!"); navigate("/"); }}>Xóa</button>
    </div>
  );
}

export default PostDetail;