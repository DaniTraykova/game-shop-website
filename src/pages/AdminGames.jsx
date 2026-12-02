import React, {useState, useContext} from "react"
import "./admin.css"
import { AppContext } from "../App"
import { supabase } from "../supabaseClient"
import filterListData from "../data/filterListData"

const categories = filterListData.filter(f => f.name !== "All").map(f => f.name);

const emptyForm = {
  title: "", description: "", level: "Entry", category: categories[0],
  rating: 3, discount: 0, price: 0, img: "./assets/games/", trailer: "",
  download_windows: "", download_mac: "", game_link: "",
};

function AdminGames({reference}) {
  const {games, reloadData, setError} = useContext(AppContext);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

  // CREATE (нова игра) или UPDATE (ако редактираме съществуваща)
  const handleSubmit = async e => {
    e.preventDefault();
    const payload = {
      ...form,
      // празните връзки се записват като NULL -> бутонът не се показва в библиотеката
      download_windows: form.download_windows.trim() || null,
      download_mac: form.download_mac.trim() || null,
      game_link: form.game_link.trim() || null,
      rating: Number(form.rating),
      discount: Number(form.discount),
      price: Number(form.price),
    };
    const { error } = editingId
      ? await supabase.from("games").update(payload).eq("id", editingId)
      : await supabase.from("games").insert(payload);

    if (error) return setError(error.message);
    setForm(emptyForm);
    setEditingId(null);
    reloadData();
  };

  const handleEdit = (e, game) => {
    e.preventDefault();
    setEditingId(game.id);
    setForm({
      title: game.title, description: game.description ?? "", level: game.level ?? "Entry",
      category: game.category ?? categories[0], rating: game.rating, discount: game.discount,
      price: game.price, img: game.img ?? "", trailer: game.trailer ?? "",
      download_windows: game.download_windows ?? "", download_mac: game.download_mac ?? "", game_link: game.game_link ?? "",
    });
  };

  // DELETE
  const handleDelete = async (e, game) => {
    e.preventDefault();
    if (!window.confirm(`Delete "${game.title}"?`)) return;
    const { error } = await supabase.from("games").delete().eq("id", game.id);
    if (error) return setError(error.message);
    reloadData();
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  return (
    <section id="admin" className="admin" ref={reference}>
      <div className="container-fluid">
        <div className="row mb-3">
          <h1>Manage Games</h1>
        </div>

        <form onSubmit={handleSubmit} className="row g-2 mb-4">
          <div className="col-md-4">
            <input name="title" className="form-control adminInput" placeholder="Title"
                   value={form.title} onChange={handleChange} required />
          </div>
          <div className="col-md-2">
            <select name="category" className="form-select adminInput" value={form.category} onChange={handleChange}>
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-md-2">
            <select name="level" className="form-select adminInput" value={form.level} onChange={handleChange}>
              <option>Entry</option><option>Median</option><option>High</option>
            </select>
          </div>
          <div className="col-md-1">
            <input name="rating" type="number" min="1" max="5" className="form-control adminInput"
                   placeholder="Rating" value={form.rating} onChange={handleChange} required />
          </div>
          <div className="col-md-1">
            <input name="discount" type="number" step="0.01" min="0" max="1" className="form-control adminInput"
                   placeholder="Disc." value={form.discount} onChange={handleChange} required />
          </div>
          <div className="col-md-2">
            <input name="price" type="number" step="0.01" min="0" className="form-control adminInput"
                   placeholder="Price" value={form.price} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <input name="img" className="form-control adminInput" placeholder="Image path"
                   value={form.img} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <input name="trailer" className="form-control adminInput" placeholder="YouTube embed URL"
                   value={form.trailer} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <input name="download_windows" className="form-control adminInput" placeholder="Windows download URL (optional)"
                   value={form.download_windows} onChange={handleChange} />
          </div>
          <div className="col-md-6">
            <input name="download_mac" className="form-control adminInput" placeholder="Mac download URL (optional)"
                   value={form.download_mac} onChange={handleChange} />
          </div>
          <div className="col-md-12">
            <input name="game_link" className="form-control adminInput" placeholder="Game link (itch.io) - shown in My Library after purchase"
                   value={form.game_link} onChange={handleChange} />
          </div>
          <div className="col-12">
            <textarea name="description" rows="2" className="form-control adminInput" placeholder="Description"
                      value={form.description} onChange={handleChange} />
          </div>
          <div className="col-12 d-flex gap-2">
            <button type="submit" className="adminBtn">{editingId ? "Save changes" : "Add game"}</button>
            {editingId && <button type="button" className="adminBtn secondary" onClick={handleCancel}>Cancel</button>}
          </div>
        </form>

        <div className="table-responsive">
          <table className="shopBagTable table table-borderless align-middle">
            <thead>
              <tr>
                <th>ID</th><th>Title</th><th>Category</th><th>Price</th><th>Discount</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {games.map(game => (
                <tr key={game.id}>
                  <td>{game.id}</td>
                  <td>{game.title}</td>
                  <td>{game.category}</td>
                  <td>${game.price.toFixed(2)}</td>
                  <td>{Math.round(game.discount * 100)}%</td>
                  <td className="adminActions">
                    <a href="#" onClick={e => handleEdit(e, game)}><i className="bi bi-pencil"></i></a>
                    <a href="#" onClick={e => handleDelete(e, game)}><i className="bi bi-trash"></i></a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default AdminGames
