import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                BuildSpace
              </h1>
            </div>
            <div className="flex gap-4">
              <Link
                href="/auth/signin"
                className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Build Together,{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Grow Together
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            The unified platform for student developers to collaborate on projects,
            find teammates, and discover opportunities.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/auth/signup"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
            >
              Start Building
            </Link>
            <Link
              href="#features"
              className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 transition-colors text-lg font-semibold"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div id="features" className="mt-32 grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon="👥"
            title="Developer Profiles"
            description="Showcase your skills, tech stack, and projects in one unified profile"
          />
          <FeatureCard
            icon="🚀"
            title="Project Collaboration"
            description="Create projects, invite teammates, and build amazing things together"
          />
          <FeatureCard
            icon="💼"
            title="Opportunity Board"
            description="Discover jobs, hackathon teams, and collaboration opportunities"
          />
          <FeatureCard
            icon="💬"
            title="Real-Time Messaging"
            description="Connect with developers through direct and group messaging"
          />
          <FeatureCard
            icon="🎯"
            title="Smart Matching"
            description="Get personalized project recommendations based on your skills"
          />
          <FeatureCard
            icon="📊"
            title="Project Management"
            description="Organize tasks with built-in Kanban boards for your projects"
          />
        </div>

        {/* Stats Section */}
        <div className="mt-32 grid md:grid-cols-3 gap-8 text-center">
          <StatCard number="10K+" label="Active Developers" />
          <StatCard number="5K+" label="Projects Created" />
          <StatCard number="15K+" label="Collaborations" />
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
        {number}
      </div>
      <div className="text-gray-600">{label}</div>
    </div>
  );
}
