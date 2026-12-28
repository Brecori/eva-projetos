import { Header } from "@/components/organisms/header";
import { About } from "@/components/organisms/about";
import { Approvals } from "@/components/organisms/approvals";
import { Navbar } from "@/components/organisms/navbar";
import { Services } from "@/components/organisms/services";
import { OnlineService } from "@/components/organisms/online-service";
import { Projects } from "@/components/organisms/projects";
import { Process } from "@/components/organisms/process";
import { Faq } from "@/components/organisms/faq";
import { Contact } from "@/components/organisms/contact";
import { ReactNode } from "react";

export const HomeTemplate = (): ReactNode => {
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Header />
        <About />
        <Services />
        <OnlineService />
        <Projects />
        <Approvals />
        <Process />
        <Faq />
      </main>
      <Contact />
    </>
  );
};
