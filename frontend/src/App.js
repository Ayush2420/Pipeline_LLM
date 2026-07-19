import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import './App.css';

function App() {
  return (
      <div className="app">
          <PipelineToolbar />

          <div className="canvas-container">
              <PipelineUI />
          </div>

          <div className="submit-container">
              <SubmitButton />
          </div>
      </div>
  );
}

export default App;
