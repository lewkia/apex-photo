import sports1 from "@/assets/sports-1.jpg";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${sports1})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
      <div className="relative z-10 px-4 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
          Capturing the moment
        </p>
        <h1 className="font-display text-5xl font-bold uppercase leading-tight text-foreground sm:text-7xl md:text-8xl">
          Sports
          <br />
          Photography
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted-foreground">
          Premium prints of iconic athletic moments. Every frame tells a story of triumph.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
