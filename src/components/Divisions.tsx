import Link from "next/link";
import { divisions } from "@/data/divisions";

export default function Divisions() {
  return (
    <section id="divisions" className="py-24 bg-neutral-900">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-3xl font-semibold mb-12 text-center text-gold">
          Our Divisions
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {divisions.map((item) => (
            <div
              key={item.slug}
              className="border border-neutral-800 p-6 rounded-lg hover:border-gold transition duration-300"
            >
              <Link 
                href={`/divisions/${item.slug}`}
                className="border border-neutral-800 p-6 rounded-lg hover:border-gold transition duration-300 block"
              >
                <h4 className="text-xl font-semibold mb-3 hover:text-gold transition">
                  {item.title}
                </h4>
                <p className="text-neutral-400 text-sm">{item.desc}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}