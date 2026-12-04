import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Doctors } from '@/pages/Doctors';
import { Services } from '@/pages/Services';
import { Facilities } from '@/pages/Facilities';
import { Maternity } from '@/pages/Maternity';
import { Contact } from '@/pages/Contact';
import { useRoute } from '@/router';

const ROUTES: Record<string, () => React.ReactNode> = {
  '/': () => <Home />,
  '/about': () => <About />,
  '/doctors': () => <Doctors />,
  '/services': () => <Services />,
  '/facilities': () => <Facilities />,
  '/maternity': () => <Maternity />,
  '/contact': () => <Contact />,
};

function App() {
  const { path } = useRoute();
  const page = ROUTES[path];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main key={path}>{page ? page() : <NotFound />}</main>
      <Footer />
    </div>
  );
}

function NotFound() {
  return (
    <section className="page-hero flex min-h-[60vh] items-center">
      <div className="container-x text-center">
        <p className="eyebrow justify-center text-cyan">404</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-white sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-white/65">
          The page you are looking for does not exist. Use the menu to continue.
        </p>
        <a
          href="#/"
          className="btn-accent mt-8"
          onClick={(e) => {
            e.preventDefault();
            window.location.hash = '/';
          }}
        >
          Back to Home
        </a>
      </div>
    </section>
  );
}

export default App;
