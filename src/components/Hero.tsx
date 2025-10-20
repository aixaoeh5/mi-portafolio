import Plasma from "./Plasma";
import BlurText from "./BlurText";
import ScrollReveal from "./ScrollReveal";

const Hero = () => {
  return (

    <main className="bg-black text-white relative">
      <Plasma
        color="#ffffff"
        speed={0.6}
        direction="forward"
        scale={1.3}
        opacity={0.5}
        className="fixed inset-0 z-0 pointer-events-none"
      />

      <div className="fixed inset-0 bg-black/40 z-10 pointer-events-none" />

      <section className="relative flex flex-col items-center justify-center h-screen text-center px-6 z-20">
        <BlurText
          text="Hola, soy Aixa,"
          delay={150}
          animateBy="words"
          direction="top"
          spacing={80}
          className="text-[2.5rem] sm:text-[5rem] md:text-[7rem] font-light text-white leading-[0.9] font-libertinus mb-1"
        />

        <BlurText
          text="Desarrolladora"
          delay={200}
          animateBy="words"
          direction="top"
          spacing={80}
          className="text-[2.5rem] sm:text-[5rem] md:text-[7rem] italic font-medium text-white leading-[0.9] font-libertinus mb-2"
        />

        <BlurText
          text="(Web, UX & Branding)"
          delay={250}
          animateBy="words"
          direction="top"
          spacing={60}
          className="text-[1.3rem] sm:text-[1.8rem] md:text-[2.2rem] font-light text-white opacity-90 font-libertinus leading-tight"
        />
      </section>

      <section className="relative w-full bg-black flex items-center justify-center px-6 py-32 z-20">
        <ScrollReveal baseOpacity={0} enableBlur blurStrength={10} yOffset={16}>
Soy Aixa, diseñadora UI/UX y desarrolladora web; creo páginas y aplicaciones con identidad visual clara y foco en usabilidad, performance y accesibilidad. Me especializo en diseño gráfico e interfaces y llevo el proceso de punta a punta, de la investigación y los prototipos al código en producción, para transformar ideas en experiencias digitales simples, hermosas y consistentes.
        </ScrollReveal>
      </section>
    </main>
  );
};

export default Hero;
