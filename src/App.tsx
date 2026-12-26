import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css'
import Header from '@/components/my-header'
import { ThemeProvider, useTheme } from "@/components/theme-provider"
import { Gradient } from "@/components/ui/gradient"
// import Newpage from './newpage';
import Projects from './Projects';
import MainBody from './mainbody';

function App() {

  return (
    <>
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <Router>
          <MainContent />
        </Router>
      </ThemeProvider>
    </>
  )
}
function MainContent() {
  const { gradient } = useTheme()

  return (
    <>
      {gradient && (
        <Gradient
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          interactive={false}
        />
      )}
      <div className="relative z-10 min-h-screen">
        <div className="sticky top-0 z-50">
          <Header />
        </div>
        <Routes>
          {<Route path="/" element={<><MainBody /></>} />}
          {<Route path="/projects" element={<Projects />} />}
          {/* {<Route path="/newpage" element={<Newpage />} />} */}
        </Routes>
      </div>
    </>
  );
}
export default App
