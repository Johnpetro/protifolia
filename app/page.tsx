import Image from "next/image";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Section1 from "./components/Section1";
import Section2 from "./components/Section2";
import Section3 from "./components/Section3";
import Section4 from "./components/Section4";
export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center mb-20 mx-auto min-h-screen  pb-20  sm:pt-15">
      
      {/* header  */}
      <Header />
      {/* section 1 */}
      <Section1 />
      {/* section 2 */}
      <Section2 />
 
      {/* section 3 */}
      <Section3 />

      {/* section 4*/}
      <Section4 />





      {/* footer */}
     <Footer />
      
    
     
    </div>
  );
}
