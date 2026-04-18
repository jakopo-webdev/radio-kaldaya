import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AudioProvider } from './contexts/AudioContext';
import { Layout } from './components/Layout';
import { AudioPlayer } from './components/AudioPlayer';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { Storia } from './pages/Storia';
import { Archivio } from './pages/Archivio';
import { Eventi } from './pages/Eventi';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AudioProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/storia" element={<Storia />} />
            <Route path="/archivio" element={<Archivio />} />
            <Route path="/eventi" element={<Eventi />} />
          </Routes>
        </Layout>
        <AudioPlayer />
      </AudioProvider>
    </BrowserRouter>
  );
}

export default App;
