import Link from 'next/link';

const Hero = () => {
  return (
    <section className='bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 lg:py-28'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='lg:grid lg:grid-cols-12 lg:gap-8 items-center'>
          <div className='lg:col-span-6'>
            <div className='text-center lg:text-left'>
              <h1 className='text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl'>
                <span className='block'>Workflow automation</span>
                <span className='block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
                  made simple
                </span>
              </h1>
              <p className='mt-6 text-lg text-gray-600 max-w-3xl mx-auto lg:mx-0'>
                Connect your apps and automate workflows with n8n, the powerful
                open-source workflow automation platform. Build complex
                automations with ease using our visual interface.
              </p>
              <div className='mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start'>
                <Link
                  href='/signup'
                  className='bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 rounded-lg text-lg font-medium transition-colors shadow-lg hover:shadow-xl'
                >
                  Start Building
                </Link>
                <Link
                  href='/demo'
                  className='border border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 rounded-lg text-lg font-medium transition-colors'
                >
                  Watch Demo
                </Link>
              </div>
              <div className='mt-8 flex items-center justify-center lg:justify-start space-x-8 text-sm text-gray-500'>
                <div className='flex items-center'>
                  <svg
                    className='h-5 w-5 text-green-500 mr-2'
                    fill='none'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path d='M5 13l4 4L19 7'></path>
                  </svg>
                  Free & Open Source
                </div>
                <div className='flex items-center'>
                  <svg
                    className='h-5 w-5 text-green-500 mr-2'
                    fill='none'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path d='M5 13l4 4L19 7'></path>
                  </svg>
                  400+ Integrations
                </div>
                <div className='flex items-center'>
                  <svg
                    className='h-5 w-5 text-green-500 mr-2'
                    fill='none'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                    stroke='currentColor'
                  >
                    <path d='M5 13l4 4L19 7'></path>
                  </svg>
                  Self-hosted
                </div>
              </div>
            </div>
          </div>
          <div className='mt-12 lg:mt-0 lg:col-span-6'>
            <div className='relative'>
              <div className='absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-3xl transform rotate-3 opacity-20'></div>
              <div className='relative bg-white rounded-3xl shadow-2xl p-8'>
                <div className='space-y-4'>
                  <div className='flex items-center space-x-4 p-4 bg-gray-50 rounded-lg'>
                    <div className='w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center'>
                      <svg
                        className='h-6 w-6 text-white'
                        fill='none'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth='2'
                        viewBox='0 0 24 24'
                        stroke='currentColor'
                      >
                        <path d='M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'></path>
                      </svg>
                    </div>
                    <div>
                      <h3 className='font-semibold text-gray-900'>Email</h3>
                      <p className='text-sm text-gray-600'>
                        When new email arrives
                      </p>
                    </div>
                  </div>
                  <div className='flex justify-center'>
                    <div className='w-px h-8 bg-gray-300'></div>
                  </div>
                  <div className='flex items-center space-x-4 p-4 bg-gray-50 rounded-lg'>
                    <div className='w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center'>
                      <svg
                        className='h-6 w-6 text-white'
                        fill='none'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth='2'
                        viewBox='0 0 24 24'
                        stroke='currentColor'
                      >
                        <path d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'></path>
                      </svg>
                    </div>
                    <div>
                      <h3 className='font-semibold text-gray-900'>Slack</h3>
                      <p className='text-sm text-gray-600'>Send notification</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
