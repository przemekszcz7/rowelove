/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Offer } from "./components/Offer";
import { Gallery } from "./components/Gallery";
import { Locations } from "./components/Locations";
import { Reviews } from "./components/Reviews";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden selection:bg-yellow selection:text-text">
      <Navbar />
      <main>
        <Hero />
        <Offer />
        <Gallery />
        <Locations />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}
