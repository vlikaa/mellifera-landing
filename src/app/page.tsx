import Blog from "@/components/sections/blog";
import Contact from "@/components/sections/contact";
import Hero from "@/components/sections/hero";
import Pages from "@/components/sections/pages";
import Portfolio from "@/components/sections/portfolio";
import Products from "@/components/sections/products";

export default function Home() {
  return (
    <main>
      <Hero />
      <Pages />
      <Products />
      <Blog />
      <Portfolio />
      <Contact /> 
    </main>
  );
}
