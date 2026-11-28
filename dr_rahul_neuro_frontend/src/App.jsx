import React from 'react';
import MainRoute from './route/MainRoute';
import ScrollToTop from './component/ScrollToTop';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const App = () => {
  return (
    <div>
      <ScrollToTop />
      <MainRoute />
    </div>
  );
};

export default App;
