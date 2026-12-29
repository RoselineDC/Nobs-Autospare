
export default function SectionHeading({
  id,
  title,
  text,
}: {
  id: string;
  title: string;
  text: string;
}) {
  return (
    <header className="mx-auto mb-10 max-w-7xl bg-[#EAF5FC] px-4 py-6 text-center md:mb-14">
      <div className="flex items-center justify-center gap-4">

        <span className="hidden h-[3px] w-16 rounded-full bg-[#8B263F] sm:block md:w-24" />

        <h2
          id={id}
          className="text-3xl font-extrabold uppercase
            tracking-tight text-navy md:text-4xl"
        >
          {title}
        </h2>

        <span className="hidden h-[3px] w-16 rounded-full bg-[#8B263F] sm:block md:w-24" />

      </div>

      <p className="mt-2 leading-7 text-steel md:text-lg">
        {text}
      </p>

    </header>
  );
}
