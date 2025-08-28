import { CheckCircle, Users, Shield, Zap, Globe, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const features = [
  {
    name: 'Project Management',
    description: 'Organize your projects with powerful tools for planning, tracking, and collaboration.',
    icon: BarChart3,
  },
  {
    name: 'Team Collaboration',
    description: 'Work together seamlessly with real-time collaboration and communication features.',
    icon: Users,
  },
  {
    name: 'Security First',
    description: 'Enterprise-grade security with end-to-end encryption and data protection.',
    icon: Shield,
  },
  {
    name: 'Lightning Fast',
    description: 'Optimized performance ensures your team stays productive without delays.',
    icon: Zap,
  },
  {
    name: 'Global Access',
    description: 'Access your work from anywhere with cloud synchronization across all devices.',
    icon: Globe,
  },
  {
    name: 'Smart Analytics',
    description: 'Gain insights into your team\'s productivity with advanced analytics and reporting.',
    icon: CheckCircle,
  },
]

export function Features() {
  return (
    <section className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything you need to manage projects
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Powerful features designed to streamline your workflow and boost team productivity.
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col group">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-blue-600 group-hover:bg-blue-700 transition-colors">
                    <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{feature.description}</p>
                  <p className="mt-6">
                    <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-700">
                      Learn more <span aria-hidden="true">→</span>
                    </Button>
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}