"use client";

import { Nav, Footer, Cursor, MeshBackground } from "@/components/layout";
import {
  Hero,
  NumbersBand,
  Manifesto,
  Services,
  Works,
  Numbers,
  Process,
  Digital,
  Contact,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <MeshBackground />
      <div className="grid-global" />
      <Cursor />
      <Nav />
      <Hero />
      <NumbersBand />
      <Manifesto />
      <Services />
      <Works />
      <Numbers />
      <Process />
      <Digital />
      <Contact />
      <Footer />
    </>
  );
}
