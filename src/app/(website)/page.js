import Banner from "@/app/(website)/Components for pages/Banner";
import Productdeals from "@/app/(website)/Components for pages/Productdeals";
import Categoryproducts from "@/app/(website)/Components for pages/Categoryproducts";
import Sellingproducts from "@/app/(website)/Components for pages/Sellingproducts";
import Hero from "@/app/(website)/Components for pages/Hero";
import Exploringproducts from "@/app/(website)/Components for pages/Exploringproducts";
import Arrival from "@/app/(website)/Components for pages/Arrival";
import Engagement from "@/app/(website)/Components for pages/Engagement";

const Home = () => {
  return (
    <main>
      <Banner />
      <Productdeals />
      <Categoryproducts />
      <Sellingproducts />
      <Hero />
      <Exploringproducts />
      <Arrival />
      <Engagement />
    </main>
  );
};

export default Home;
