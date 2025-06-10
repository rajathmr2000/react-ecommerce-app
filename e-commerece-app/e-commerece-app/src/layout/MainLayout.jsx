import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RelatedSection from '../components/RelatedSection/RelatedSection';

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen  2xl:w-full bg-blue-50">
      <Header />
      <Navbar />
        <main className="flex-grow container mx-auto px-16 py-6">
            {children}
        </main>
      <RelatedSection />
      <Footer />
    </div>
  );
};

export default MainLayout;
