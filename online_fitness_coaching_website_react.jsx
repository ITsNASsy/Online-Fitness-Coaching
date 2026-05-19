export default function FitnessCoachingWebsite() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-b from-black to-gray-900">
        <h1 className="text-5xl md:text-7xl font-bold max-w-4xl leading-tight">
          Transform Your Body. Build Confidence. Change Your Life.
        </h1>
        <p className="mt-6 text-lg md:text-2xl text-gray-300 max-w-2xl">
          Personalized online fitness coaching designed to help you lose fat,
          build muscle, and create sustainable habits.
        </p>
        <div className="mt-8 flex gap-4 flex-wrap justify-center">
          <button className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition-transform">
            Apply for Coaching
          </button>
          <button className="border border-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-black transition-all">
            Learn More
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 py-20 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6">About Your Coach</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-4">
            I help busy individuals achieve real fitness results through custom
            workout plans, nutrition coaching, and accountability. My mission
            is to make fitness simple, sustainable, and empowering.
          </p>
          <p className="text-gray-400 leading-relaxed">
            Whether your goal is weight loss, muscle building, or improving
            confidence, I provide step-by-step support tailored to your
            lifestyle.
          </p>
        </div>

        <div className="bg-gray-900 rounded-3xl p-10 shadow-2xl border border-gray-800">
          <h3 className="text-3xl font-bold mb-6 text-center">Why Choose This Coaching?</h3>
          <div className="space-y-5 text-gray-300 text-lg">
            <div className="flex items-start gap-3">
              <span>🔥</span>
              <p>Personalized workout plans tailored to your goals and fitness level.</p>
            </div>
            <div className="flex items-start gap-3">
              <span>🥗</span>
              <p>Simple nutrition guidance that fits your lifestyle — no crash diets.</p>
            </div>
            <div className="flex items-start gap-3">
              <span>📱</span>
              <p>Direct communication and accountability to keep you motivated.</p>
            </div>
            <div className="flex items-start gap-3">
              <span>💪</span>
              <p>Programs designed to build confidence, strength, and healthy habits.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-950 px-6 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Coaching Programs</h2>
          <p className="text-gray-400 mb-14 text-lg">
            Choose the program that fits your goals and lifestyle.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-black border border-gray-800 rounded-3xl p-8 hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-4">Starter Plan</h3>
              <p className="text-gray-400 mb-6">
                Perfect for beginners starting their fitness journey.
              </p>
              <p className="text-4xl font-bold mb-6">$49/mo</p>
              <ul className="space-y-3 text-gray-300 mb-8">
                <li>Custom Workouts</li>
                <li>Nutrition Guidance</li>
                <li>Weekly Check-ins</li>
              </ul>
              <button className="w-full bg-white text-black py-3 rounded-2xl font-semibold">
                Get Started
              </button>
            </div>

            <div className="bg-white text-black rounded-3xl p-8 scale-105 shadow-2xl">
              <h3 className="text-2xl font-bold mb-4">Elite Coaching</h3>
              <p className="text-gray-700 mb-6">
                Full transformation coaching with direct support.
              </p>
              <p className="text-4xl font-bold mb-6">$129/mo</p>
              <ul className="space-y-3 mb-8">
                <li>1:1 Coaching</li>
                <li>Custom Nutrition Plan</li>
                <li>Unlimited Messaging</li>
                <li>Progress Tracking</li>
              </ul>
              <button className="w-full bg-black text-white py-3 rounded-2xl font-semibold">
                Apply Now
              </button>
            </div>

            <div className="bg-black border border-gray-800 rounded-3xl p-8 hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-4">Transformation</h3>
              <p className="text-gray-400 mb-6">
                Intensive 12-week body transformation program.
              </p>
              <p className="text-4xl font-bold mb-6">$249</p>
              <ul className="space-y-3 text-gray-300 mb-8">
                <li>12-Week Program</li>
                <li>Meal Planning</li>
                <li>Habit Coaching</li>
              </ul>
              <button className="w-full bg-white text-black py-3 rounded-2xl font-semibold">
                Join Program
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Lifestyle Section */}
      <section className="px-6 py-20 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-10 border border-gray-800 shadow-2xl">
          <h2 className="text-4xl font-bold mb-6">Your Fitness Journey Starts Here</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            This coaching is built to help real people achieve real results without extreme restrictions or impossible routines.
          </p>
          <ul className="space-y-4 text-gray-300 text-lg">
            <li>✔ Flexible workout schedules</li>
            <li>✔ Beginner-friendly guidance</li>
            <li>✔ Sustainable fat loss and muscle building</li>
            <li>✔ Motivation and accountability every step of the way</li>
          </ul>
        </div>

        <div className="grid gap-6">
          <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800">
            <h3 className="text-2xl font-bold mb-3">Custom Plans</h3>
            <p className="text-gray-400">
              Every client receives a fitness approach tailored specifically to their goals, schedule, and experience level.
            </p>
          </div>

          <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800">
            <h3 className="text-2xl font-bold mb-3">Healthy Lifestyle Focus</h3>
            <p className="text-gray-400">
              Learn habits that help you maintain long-term success instead of temporary results.
            </p>
          </div>

          <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800">
            <h3 className="text-2xl font-bold mb-3">Built Around You</h3>
            <p className="text-gray-400">
              Whether you train at home or in the gym, your plan is designed to fit your lifestyle.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white text-black px-6 py-24 text-center">
        <h2 className="text-5xl font-bold mb-6">
          Ready to Start Your Transformation?
        </h2>
        <p className="text-xl max-w-2xl mx-auto mb-8">
          Apply today and take the first step toward becoming the strongest,
          healthiest version of yourself.
        </p>
        <div className="flex flex-col items-center gap-4">
          <button className="bg-black text-white px-10 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition-transform">
            Apply for Coaching
          </button>
          <p className="text-sm text-gray-700 max-w-xl">
            Not completely satisfied? We offer a 50% refund within the first 14 days of coaching services.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-10 text-center text-gray-500">
        <p>© 2026 Elite Fitness Coaching. All rights reserved.</p>
      </footer>
    </div>
  );
}
