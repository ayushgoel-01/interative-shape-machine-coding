import './App.css';
import InteractiveShape from './components/InteractiveShape';

function App() {

  return (
    <div className="App">
      <h1 className='heading'>Interactive Shape</h1>
      <InteractiveShape size={3}/>
    </div>
  );
}

export default App;
