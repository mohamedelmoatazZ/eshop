import React from 'react'
import Navbar from './Component/Navbar/Navbar'
import Hero from './Component/Hero/Hero'
import { Category } from './Component/Category/Category'
import { Category2 } from './Component/Category/Category2'
import { Services } from './Component/Services/Services'
import { Banner } from './Component/Bnner/Banner'
import headphone from "../src/assets/hero/headphone.png"
import SmartWatch2 from "../src/assets/category/smartwatch2-removebg-preview.png"
import Product from './Component/Product/Product'
import Blogs from './Component/Blogs/Blogs'
import Partner from './Component/Partner/Partner'
import Footer from './Component/Footer/Footer'
import Popup from './Component/Popup/Popup'
import AOS from "aos"
import "aos/dist/aos.css"

const BannerData1 = {
  discount: "30% OFF",
  title: "Fine Smile",
  date: "10 Jan to 28 Jan",
  image: headphone,
  title2: "Air Solo Bass",
  title3: "Winter Sale",
  title4:
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit.Eaque reiciendis",
  bgColor: "#f42c37",
};

const BannerData2 = {
  discount: "30% OFF",
  title: "Happy Hours",
  date: "14 Jan to 28 Jan",
  image: SmartWatch2,
  title2: "Smart Solo",
  title3: "Winter Sale",
  title4:
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit.Eaque reiciendis",
  bgColor: "#2dcc6f",
};

const App = () => {

  const [orderPropup, setOrderPropup] = React.useState(false)
  const handleOrderPropup = () => {
    setOrderPropup(!orderPropup)
  }

  React.useEffect(() => {
    AOS.init(
      {
        duration: "800",
        easing: "ease-in-sine",
        delay: 100,
        offset: 100,
      }
    );
    AOS.refresh();
  }, [])
  return (
    <div className='bg-white dark:bg-gray-900 dark:text-white duration-200 overflow-hidden'>
      <Navbar handleOrderPropup={handleOrderPropup} />
      <Hero handleOrderPropup={handleOrderPropup} />
      <Category />
      <Category2 />
      <Services />
      <Banner data={BannerData1} />
      <Product />
      <Banner data={BannerData2} />
      <Blogs />
      <Partner />
      <Footer />
      <Popup orderPropup={orderPropup} handleOrderPropup={handleOrderPropup} />
    </div>
  )
}

export default App