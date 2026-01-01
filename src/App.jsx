import "./App.css";
import Card from "./components/Card";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      <Navbar />

      <div className="container">
        <Card name="virat" description="cricketer" image="https://media.gettyimages.com/id/1458782106/photo/scenic-aerial-view-of-the-mountain-landscape-with-a-forest-and-the-crystal-blue-river-in.jpg?s=1024x1024&w=gi&k=20&c=sQTXpKd9zOHIVOxbdjg10FHFNrG6oFJKmbYa-v4gmhM=" />
        <Card name="rohit" description="batsman"  />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
        <Card />
      </div>
    </div>
  );
}

export default App;
