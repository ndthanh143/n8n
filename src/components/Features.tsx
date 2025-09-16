const Features = () => {
  const message = 'This is a feature component';
  console.log(message);

  const features = [
    {
      icon: (
        <svg
          className='h-8 w-8 text-blue-600'
          fill='none'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path d='M13 10V3L4 14h7v7l9-11h-7z'></path>
        </svg>
      ),
      title: 'No-Code Automation',
      description:
        'Build powerful workflows with a visual interface. No coding required.',
    },
    {
      icon: (
        <svg
          className='h-8 w-8 text-blue-600'
          fill='none'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path d='M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4'></path>
        </svg>
      ),
      title: 'Flexible Integrations',
      description:
        'Connect 400+ apps and services with pre-built nodes and custom webhooks.',
    },
    {
      icon: (
        <svg
          className='h-8 w-8 text-blue-600'
          fill='none'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'></path>
        </svg>
      ),
      title: 'Self-Hosted Security',
      description:
        'Keep your data secure with full control over your automation environment.',
    },
    {
      icon: (
        <svg
          className='h-8 w-8 text-blue-600'
          fill='none'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path d='M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'></path>
        </svg>
      ),
      title: 'Open Source',
      description:
        'Free to use, modify, and distribute. Join our thriving community.',
    },
    {
      icon: (
        <svg
          className='h-8 w-8 text-blue-600'
          fill='none'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path d='M13 7h8m0 0v8m0-8l-8 8-4-4-6 6'></path>
        </svg>
      ),
      title: 'Scalable Performance',
      description:
        'Handle simple tasks to complex enterprise workflows with ease.',
    },
    {
      icon: (
        <svg
          className='h-8 w-8 text-blue-600'
          fill='none'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'></path>
          <path d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'></path>
        </svg>
      ),
      title: 'Advanced Logic',
      description:
        'Implement complex conditional logic, loops, and data transformations.',
    },
  ];

  return (
    <section className='py-20 bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-3xl lg:text-4xl font-bold text-gray-900 mb-4'>
            Why Choose n8n?
          </h2>
          <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
            Build powerful automations with the flexibility and control you need
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {features.map((feature, index) => (
            <div
              key={index}
              className='p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group'
            >
              <div className='flex items-center justify-center w-16 h-16 bg-blue-100 rounded-lg mb-4 group-hover:bg-blue-200 transition-colors'>
                {feature.icon}
              </div>
              <h3 className='text-xl font-semibold text-gray-900 mb-2'>
                {feature.title}
              </h3>
              <p className='text-gray-600'>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
