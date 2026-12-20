import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './Pages/HomePage';
import { Courses } from './Pages/Courses';
import { NotFoundPage } from './components/NotFoundPage/NotFoundPage';
import { Careers } from './Pages/Careers';
import { Blog } from './Pages/Blog';
import { About } from './Pages/About';
import { CloseWindow } from './StoreOpen/OpenWindowLogin';
import { CloseWindowRegistr } from './StoreOpen/OpenWindowRegistation';
import { RequireAuth } from './components/RequireAuth';
import CreateClassPage from './Pages/CreateClassPage';
import ClassPage from './Pages/ClassPage';
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/courses' element={<Courses />} />
          <Route path='/careers' element={<Careers />} />
          <Route path='/blog' element={<Blog />} />
          <Route path='/about' element={<About />} />
          <Route path='*' element={<NotFoundPage />} />
          <Route
            path='/classes/new'
            element={
              <RequireAuth>
                <CreateClassPage />
              </RequireAuth>
            }
          />
          <Route
            path='/classes/:id'
            element={
              <RequireAuth>
                <ClassPage />
              </RequireAuth>
            }
          ></Route>
        </Routes>
        <CloseWindow />
        <CloseWindowRegistr />
      </BrowserRouter>
    </>
  );
}

export default App;
