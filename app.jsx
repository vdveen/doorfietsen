// app.jsx — root App component

function App() {
  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', '#009de0');
  }, []);

  return (
    <>
      <Nav />
      <Hero />
      <Explainer />
      <MapSection />
      <RouteIndex />
      <FAQ />
      <SiteFooter />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
