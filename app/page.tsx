import HeroCarousel from "@/components/HeroCarousel";
import Searchbar from "@/components/Searchbar";
import Image from "next/image";
import React from "react";

const Home = () => {
  return (
    <>
      <section className="px-6 md:px-20 py-24">
        <div className="flex max-xl:flex-col gap-16">
          <div className="flex flex-col justify-center">
            <p className="small-text">
              Smart Shopping Starts here:
              <Image
                src={"assets/icons/arrow-right.svg"}
                alt="Arrow right"
                height={16}
                width={16}
              />
            </p>
            <h1 className="head-text">
              Unleash the power of
              <span className="text-primary">AWPCT</span>
            </h1>
            <p className="mt-6">
              Powerful, self-serve product and growth analytics to help you
              convert, engage, and retain more.
            </p>
            <Searchbar />
          </div>
          <HeroCarousel />
        </div>
      </section>
      <section className="trending-section">
        <h2 className="section-text">Trending</h2>

        <div className="flex flex-wrap gap-x-8 gap-y-8">
          {["Laptop", "Backpack", "Water Bottle", "Headphones", "Sneakers"].map(
            (item) => (
              <div key={item}>{item}</div>
            )
          )}
        </div>
      </section>
    </>
  );
};

export default Home;
