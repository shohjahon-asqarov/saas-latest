import { Star } from 'lucide-react'

const testimonials = [
  {
    body: 'Whitepace has completely transformed how our team manages projects. The intuitive interface and powerful collaboration features have increased our productivity by 40%.',
    author: {
      name: 'Sarah Chen',
      handle: 'sarahchen',
      role: 'Product Manager',
      company: 'TechCorp',
      imageUrl: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    },
  },
  {
    body: 'The best project management tool we\'ve ever used. Clean design, powerful features, and excellent customer support. Highly recommended for any growing team.',
    author: {
      name: 'Michael Rodriguez',
      handle: 'mrodriguez',
      role: 'Engineering Lead',
      company: 'StartupXYZ',
      imageUrl: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    },
  },
  {
    body: 'Whitepace made it easy to transition our entire organization to a more efficient workflow. The learning curve was minimal and the results were immediate.',
    author: {
      name: 'Emily Johnson',
      handle: 'emilyjohnson',
      role: 'Operations Director',
      company: 'Global Solutions',
      imageUrl: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    },
  },
]

export function Testimonials() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-lg font-semibold leading-8 tracking-tight text-blue-600">
            Testimonials
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            See what our trusted users say
          </p>
        </div>
        
        <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, testimonialIdx) => (
              <div
                key={testimonialIdx}
                className="rounded-2xl bg-gray-50 p-8 hover:bg-gray-100 transition-colors group"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <blockquote className="text-gray-900">
                  <p className="text-sm leading-6">"{testimonial.body}"</p>
                </blockquote>
                
                <figcaption className="mt-6 flex items-center gap-x-4">
                  <img
                    className="h-10 w-10 rounded-full bg-gray-50 object-cover"
                    src={testimonial.author.imageUrl}
                    alt={testimonial.author.name}
                  />
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.author.name}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {testimonial.author.role}, {testimonial.author.company}
                    </div>
                  </div>
                </figcaption>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}