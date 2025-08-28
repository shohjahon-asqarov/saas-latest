import { Check } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const tiers = [
  {
    name: 'Free',
    id: 'tier-free',
    href: '#',
    priceMonthly: '$0',
    description: 'Perfect for getting started with basic project management.',
    features: [
      'Up to 5 projects',
      '10 team members',
      'Basic collaboration tools',
      'Mobile app access',
      'Email support',
    ],
    featured: false,
  },
  {
    name: 'Professional',
    id: 'tier-professional',
    href: '#',
    priceMonthly: '$12',
    description: 'Advanced features for growing teams and complex projects.',
    features: [
      'Unlimited projects',
      'Unlimited team members',
      'Advanced collaboration tools',
      'Time tracking & reporting',
      'Priority support',
      'Custom integrations',
      'Advanced analytics',
    ],
    featured: true,
  },
  {
    name: 'Enterprise',
    id: 'tier-enterprise',
    href: '#',
    priceMonthly: '$49',
    description: 'Enterprise-grade security and advanced administration.',
    features: [
      'Everything in Professional',
      'Advanced security controls',
      'Single sign-on (SSO)',
      'Dedicated account manager',
      'Custom onboarding',
      'SLA guarantee',
      'Advanced compliance',
    ],
    featured: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="bg-gray-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Choose Your Plan
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Whether you want to get organized, keep your personal life on track, 
            or boost workplace productivity, we have the right plan for you.
          </p>
        </div>
        
        <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8 xl:gap-x-12">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-3xl p-8 ring-1 ${
                tier.featured
                  ? 'bg-blue-600 ring-blue-600 relative lg:scale-110 lg:z-10'
                  : 'bg-white ring-gray-200'
              }`}
            >
              <h3
                className={`text-lg font-semibold leading-8 ${
                  tier.featured ? 'text-white' : 'text-gray-900'
                }`}
              >
                {tier.name}
              </h3>
              <p className={`mt-4 text-sm leading-6 ${
                tier.featured ? 'text-blue-100' : 'text-gray-600'
              }`}>
                {tier.description}
              </p>
              <p className="mt-6 flex items-baseline gap-x-1">
                <span
                  className={`text-4xl font-bold tracking-tight ${
                    tier.featured ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {tier.priceMonthly}
                </span>
                <span
                  className={`text-sm font-semibold leading-6 ${
                    tier.featured ? 'text-blue-100' : 'text-gray-600'
                  }`}
                >
                  /month
                </span>
              </p>
              
              <Button
                className={`mt-6 w-full ${
                  tier.featured
                    ? 'bg-white text-blue-600 hover:bg-gray-50'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
                variant={tier.featured ? 'secondary' : 'default'}
              >
                Get started
              </Button>
              
              <ul
                role="list"
                className={`mt-8 space-y-3 text-sm leading-6 ${
                  tier.featured ? 'text-blue-100' : 'text-gray-600'
                }`}
              >
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <Check
                      className={`h-6 w-5 flex-none ${
                        tier.featured ? 'text-white' : 'text-blue-600'
                      }`}
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}