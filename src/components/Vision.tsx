export default function Vision() {
  return (
    <section id="vision" className="py-24 bg-neutral-900">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-semibold mb-10 text-gold">
          Vision & Impact
        </h3>

        <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
          Our long-term vision is to build one of the most respected
          diversified holding groups in South Africa and globally,
          with aspirations toward public market participation.
        </p>

        <div className="grid md:grid-cols-2 gap-8 text-left">
          <div className="border border-neutral-800 p-6 rounded-lg">
            <h4 className="font-semibold mb-3">Community Development</h4>
            <p className="text-neutral-400 text-sm">
              Creating employment, supporting enterprise development,
              and contributing to sustainable economic participation.
            </p>
          </div>

          <div className="border border-neutral-800 p-6 rounded-lg">
            <h4 className="font-semibold mb-3">Strategic Growth</h4>
            <p className="text-neutral-400 text-sm">
              Expanding across technology, property, logistics, finance
              and agriculture through disciplined execution.
            </p>
          </div>

          <div className="border border-neutral-800 p-6 rounded-lg">
            <h4 className="font-semibold mb-3">Ethical Governance</h4>
            <p className="text-neutral-400 text-sm">
              Operating with integrity, transparency and compliance
              with South African corporate standards.
            </p>
          </div>

          <div className="border border-neutral-800 p-6 rounded-lg">
            <h4 className="font-semibold mb-3">Generational Legacy</h4>
            <p className="text-neutral-400 text-sm">
              Building enterprises designed to outlive founders and
              create lasting structural impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}