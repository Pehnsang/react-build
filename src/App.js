
import './App.css';

function App() {
  const items = [
    {name: "Banana", price: 1.5},
    {name: "Apple", price: 1},
    {name: "Coffee", price: 2}
  ];

  const total = items.reduce((sum, items) => sum + items.price, 0);



  return (
    <div>
      <h1>
        Receipt
      </h1>

    {items.map((item, index) => (
      <div key={index}>
        {item.name} - {item.price}
      </div>
    ))}

    <div>Total: {total}</div>
    </div>
  );
}

export default App;
