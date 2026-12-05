// bottstrap for icons
import "bootstrap-icons/font/bootstrap-icons.css";

import React, { useState, useEffect, useCallback } from "react";
import "./App.css";
import Main from "./pages/Main";
import Login from "./pages/Login";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { supabase } from "./supabaseClient";

export const AppContext = React.createContext();

function Shop() {
  const { user, loading } = useAuth();
  const userId = user?.id;

  const [games, setGames] = useState([]);
  const [wishlist, setWishlist] = useState([]); // любими (сърцето)
  const [bag, setBag] = useState([]);           // количка
  const [library, setLibrary] = useState([]);   // КУПЕНИ игри
  const [error, setError] = useState("");
  const [notice, setNotice] = useState(""); // съобщение за успех

  // ---------- READ: зареждане от Supabase ----------
  const reloadData = useCallback(async () => {
    if (!userId) return;
    const [g, w, lib, bg] = await Promise.all([
      supabase.from("games").select("*").order("id"),
      supabase.from("wishlist").select("games(*)").eq("user_id", userId),
      // за библиотеката ни трябват и цената, и датата на покупката
      supabase
        .from("library")
        .select("price_paid, purchased_at, games(*)")
        .eq("user_id", userId)
        .order("purchased_at", { ascending: false }),
      supabase.from("bag").select("games(*)").eq("user_id", userId),
    ]);
    const err = g.error || w.error || lib.error || bg.error;
    if (err) {
      setError(err.message);
      return;
    }
    setGames(g.data);
    setWishlist(w.data.map(row => row.games));
    setLibrary(
      lib.data.map(row => ({
        ...row.games,
        price_paid: row.price_paid,
        purchased_at: row.purchased_at,
      }))
    );
    setBag(bg.data.map(row => row.games));
  }, [userId]);

  useEffect(() => {
    if (userId) {
      reloadData();
    } else {
      setGames([]);
      setWishlist([]);
      setLibrary([]);
      setBag([]);
    }
  }, [userId, reloadData]);

  // ---------- CREATE / DELETE за wishlist и bag ----------
  const makeAdd = (table, list, setList) => async game => {
    if (list.some(g => g.id === game.id)) return;
    const { error } = await supabase.from(table).insert({ user_id: userId, game_id: game.id });
    if (error) return setError(error.message);
    setList(prev => [...prev, game]);
  };

  const makeRemove = (table, setList) => async game => {
    const { error } = await supabase
      .from(table)
      .delete()
      .eq("user_id", userId)
      .eq("game_id", game.id);
    if (error) return setError(error.message);
    setList(prev => prev.filter(g => g.id !== game.id));
  };

  // Съобщението за успех изчезва след 4 секунди
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  // ---------- CHECK OUT: количка -> библиотека ----------
  // Цялата работа е във функцията checkout() в базата
  const checkout = async () => {
    const { data, error } = await supabase.rpc("checkout");
    if (error) {
      setError(error.message);
      return;
    }
    await reloadData(); // количката се изпразва, библиотеката се пълни
    setNotice(`Purchase complete! ${data} ${data === 1 ? "game was" : "games were"} added to My Library.`);
  };

  if (loading) return null;
  if (!user) return <Login />;

  return (
    <AppContext.Provider
      value={{
        games,
        wishlist,
        bag,
        library,
        reloadData,
        setError,
        addToWishlist: makeAdd("wishlist", wishlist, setWishlist),
        removeFromWishlist: makeRemove("wishlist", setWishlist),
        addToBag: makeAdd("bag", bag, setBag),
        removeFromBag: makeRemove("bag", setBag),
        checkout,
        // library се пълни само при плащане (Check out), затова тук няма add/remove
      }}
    >
      <Main />
      {notice && (
        <div
          className="alert alert-success"
          style={{ position: "fixed", bottom: 20, right: 20, zIndex: 5000, cursor: "pointer" }}
          onClick={() => setNotice("")}
        >
          {notice}
        </div>
      )}
      {error && (
        <div
          className="alert alert-danger"
          style={{ position: "fixed", bottom: 20, right: 20, zIndex: 5000, cursor: "pointer" }}
          onClick={() => setError("")}
        >
          {error}
        </div>
      )}
    </AppContext.Provider>
  );
}

function App() {
  return (
    <AuthProvider>
      <Shop />
    </AuthProvider>
  );
}

export default App;
