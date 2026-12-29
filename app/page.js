export default function Home() {
  return (
    <main className="min-h-screen bg-amber-50">
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
          Help for your parents, without the stress
        </h1>
        <p className="text-lg text-amber-800 mb-8">
          Connect with trusted local helpers for shopping, companionship, and daily tasks. Built for Romanian families facing the care gap.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#need" className="bg-amber-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-amber-800">
            I need help
          </a>
          <a href="#offer" className="border border-amber-300 px-6 py-3 rounded-lg font-medium hover:bg-amber-100">
            I can help
          </a>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-8">
        <div id="need" className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Request assistance</h2>
          <form className="space-y-3">
            <input type="text" placeholder="City / Area" className="w-full border p-3 rounded" />
            <select className="w-full border p-3 rounded">
              <option>Companionship</option>
              <option>Shopping & errands</option>
              <option>Light household</option>
              <option>Transport to appointments</option>
            </select>
            <input type="text" placeholder="Hours per week" className="w-full border p-3 rounded" />
            <button className="bg-amber-700 text-white px-6 py-3 rounded-lg w-full">Send request (demo)</button>
          </form>
        </div>

        <div id="offer" className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Offer your help</h2>
          <form className="space-y-3">
            <input type="text" placeholder="Your name" className="w-full border p-3 rounded" />
            <input type="text" placeholder="City" className="w-full border p-3 rounded" />
            <textarea placeholder="What can you help with?" className="w-full border p-3 rounded" rows={3}></textarea>
            <button className="bg-amber-700 text-white px-6 py-3 rounded-lg w-full">Join as helper (demo)</button>
          </form>
        </div>
      </section>

      <p className="text-center text-sm text-amber-700 py-8">Start manually. Talk to real families. Build trust first.</p>
    </main>
  );
}