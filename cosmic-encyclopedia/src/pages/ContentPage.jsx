import { useParams } from "react-router-dom";
import { celestialObjects } from "../data/celestialData";
import NavigateBackButton from "../components/NavigateBackButton";

export default function ContentPage() {
  const { id } = useParams();
  const object = celestialObjects.find((item) => item.id === id);

  if (!object) {
    return <h2>Object not found 🌠</h2>;
  }

  return (
    <div className="content-page">
      <h2>{object.title}</h2>
      <p>{object.content}</p>
      <NavigateBackButton />
    </div>
  );
}
