import HeroSection from '@/components/home/HeroSection';
import Industries from './industries/page';
import Products from './products/page';
import Blog from './blog/page';
import ContactUs from './contactUs/page';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <Industries/>
      <Products/>
      <Blog/>
      <ContactUs/>
    </main>
  );
}
