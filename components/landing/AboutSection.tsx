import Image from "next/image";
import { SectionTitle } from "@/components/landing/SectionTitle";

export function AboutSection() {
  return (
    <section id="quien-soy" className="scroll-mt-16 bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 md:grid-cols-[320px_1fr] md:items-center md:gap-14 md:px-8">
        <Image
          src="/landing/leonardo.webp"
          alt="Leonardo González"
          width={960}
          height={1134}
          sizes="(max-width: 767px) 70vw, 320px"
          className="h-auto w-[70%] max-w-[320px] rounded-2xl md:w-full"
        />
        <SectionTitle
          intro={
            <>
              Armo webs de reservas directas para dueños de cabañas y
              alojamientos de Argentina. Cuando escribís a Zentt, te respondo
              yo: preparo tu muestra, armo la web y te enseño a usarla.
            </>
          }
        >
          Soy Leonardo, de Tucumán
        </SectionTitle>
      </div>
    </section>
  );
}
