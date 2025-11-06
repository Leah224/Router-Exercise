import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import ContentPage from "./pages/ContentPage";
import { celestialObjects } from "./data/celestialData"

export default function App() {
  // Unique categories
  const categories = [...new Set(celestialObjects.map((obj) => obj.category))];

  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />

        {categories.map((category) => (
          <Route
            key={category}
            path={`/${category}`}
            element={
              <div className="category-page">
                <h2>{category.charAt(0).toUpperCase() + category.slice(1)}</h2>
                <ul>
                  {celestialObjects
                    .filter((obj) => obj.category === category)
                    .map((obj) => (
                      <li key={obj.id}>
                        <Link to={`/${category}/${obj.id}`}>{obj.title}</Link>
                      </li>
                    ))}
                </ul>
              </div>
            }
          />
        ))}

        <Route path="/:category/:id" element={<ContentPage />} />
      </Routes>
    </Router>
  );
}
