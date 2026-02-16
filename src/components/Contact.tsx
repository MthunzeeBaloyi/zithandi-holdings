export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h3 className="text-3xl font-semibold mb-8">
          Contact Us
        </h3>

        <p className="text-neutral-400 mb-10">
          For partnerships, investment discussions, or general enquiries,
          please reach out using the details below.
        </p>

        <div className="space-y-4 text-lg">
          <p>
            <span className="font-medium">Email:</span>{" "}
            info@zithandiholdings.co.za
          </p>

          <p>
            <span className="font-medium">Location:</span>{" "}
            South Africa
          </p>

          <p>
            <span className="font-medium">Founder & CEO:</span>{" "}
            Solomon Mthunzi Baloyi
          </p>
        </div>
      </div>
    </section>
  );
}