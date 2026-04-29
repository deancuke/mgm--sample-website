/* global React, ReactDOM, Header, Footer, HomePage, CommercialPage, ResidentialPage, ProjectsPage, InsightsPage, ContactPage */
const { useState, useEffect } = React;

function useHashRoute() {
  const [route, setRoute] = useState(() => (window.location.hash || "#/").replace(/^#/, ""));
  useEffect(() => {
    const onChange = () => {
      setRoute((window.location.hash || "#/").replace(/^#/, ""));
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

function App() {
  const route = useHashRoute();
  let page;
  if (route === "/" || route === "") page = <HomePage />;
  else if (route === "/commercial") page = <CommercialPage />;
  else if (route === "/residential") page = <ResidentialPage />;
  else if (route === "/projects") page = <ProjectsPage />;
  else if (route === "/insights") page = <InsightsPage />;
  else if (route.startsWith("/insights/")) page = <ArticlePage id={route.slice("/insights/".length)} />;
  else if (route === "/contact") page = <ContactPage />;
  else page = <HomePage />;

  return (
    <React.Fragment>
      <Header route={route} />
      {page}
      <Footer />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
