import { useNavigate, useParams } from "react-router-dom";
import { Post } from "../types";
import { useState, useEffect } from "react";

interface Props {
  posts?: Post[];
  onSubmit: (post: Post) => void;
}

function PostForm({ posts = [], onSubmit }: Props) {
  const navigate = useNavigate();
  const { id } = useParams();
  const editingPost = posts.find(p => p.id === Number(id));

  const [form, setForm] = useState<Post>(
    editingPost || {
      id: Date.now(),
      title: "",
      author: "",
      thumbnail: "",
      content: "",
      category: "Khác",
      date: new Date().toISOString().split("T")[0],
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (form.title.length < 10) return alert("Tiêu đề ít nhất 10 ký tự!");
    if (form.author.length < 3) return alert("Tác giả ít nhất 3 ký tự!");
    if (form.content.length < 50) return alert("Nội dung ít nhất 50 ký tự!");
    onSubmit(form);
    alert(editingPost ? "Cập nhật thành công!" : "Đăng bài thành công!");
    navigate("/");
  };

  return (
    <div>
      <h2>{editingPost ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}</h2>
      <input name="title" placeholder="Tiêu đề" value={form.title} onChange={handleChange} />
      <input name="author" placeholder="Tác giả" value={form.author} onChange={handleChange} />
      <input name="thumbnail" placeholder="URL ảnh thumbnail" value={form.thumbnail} onChange={handleChange} />
      <textarea name="content" rows={10} placeholder="Nội dung..." value={form.content} onChange={handleChange} />
      <select name="category" value={form.category} onChange={handleChange}>
        <option>Công nghệ</option>
        <option>Du lịch</option>
        <option>Ẩm thực</option>
        <option>Đời sống</option>
        <option>Khác</option>
      </select>
      <br />
      <button onClick={handleSubmit}>{editingPost ? "Cập nhật" : "Đăng bài"}</button>
      <button onClick={() => navigate("/")}>Hủy</button>
    </div>
  );
}

export default PostForm;