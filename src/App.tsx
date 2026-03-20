import { HomePage } from './components/HomePage/HomePage';
import { AccordionGallery } from './components/AccordionGallery/AccordionGallery';
import { MediaGallery } from './components/MediaGallery/MediaGallery';
import ClickSpark from './components/ClickSpark/ClickSpark';
import './index.css';

function App() {
  return (
    <ClickSpark sparkColor="#1976D2" sparkSize={12} sparkRadius={20} sparkCount={8} duration={500}>
      <HomePage />
      <AccordionGallery />
      <MediaGallery />
    </ClickSpark>
  );
}

export default App;
