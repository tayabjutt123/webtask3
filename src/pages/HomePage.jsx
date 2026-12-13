import Hero from '../views/home/Hero';
import Featured from '../views/home/Featured';
import Faq from '../views/home/Faq';
import Testimonials from '../views/home/Testimonials';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Featured />
      <Faq />
      <Testimonials />
    </>
  );
}
