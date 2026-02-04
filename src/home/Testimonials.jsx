'use client';

import { TestimonialsColumn } from '@/src/home/components/TestimonialColumn';
import { motion } from 'framer-motion';

const Testimonialicon = '/assets/Testimonialicon.svg';

// Helper function to get image URL for local testimonials
const getTestimonialImageUrl = (name) => {
  const fileName = name.replace(/\s/g, '') + '.webp'; // Remove spaces and add .webp
  return `/assets/testimonials/${fileName}`;
};

const testimonials = [
  {
    quote:
      'We have had an excellent experience working on our pitchdeck, with Nikhil & his whole team. They were prompt, responsive and very professional, which helped us to put together the first draft of our pitch deck in a record time of 11 days. I am sure we will have a rewarding association with them, going forward upto the investment.',
    name: 'Gauri Kumar',
    position: 'Founder of Scholar Planet',
    image: getTestimonialImageUrl('Gauri Kumar'),
    // companyLogo: ScholarPlanet
  },
  {
    quote:
      'We worked with Mr. Nikhil and his great team to design and make our pitch deck. It was a great thorough experience, they bring a lot of experience and professionalism. The design they have created is very neat and smart and I have really liked it. Would recommend it to anyone who is looking to get their pitch deck made but is new to the fundraising world.',
    name: 'Vedansh Goyal',
    position: 'Founder of 1.5 Degree',
    image: getTestimonialImageUrl('Vedansh Goyal'),
    // companyLogo: Degree1
  },
  {
    quote:
      'Working with this team has been game-changing for our startup. Their pitch deck design and strategic guidance helped us secure investment from our top-choice VCs.',
    name: 'Mayank Jani',
    position: 'Founder of Nanta Tech',
    image: getTestimonialImageUrl('Mayank Jani'),
    // companyLogo: NantaTech
  },
  {
    quote:
      'I was having a hard time telling the entire story, Nikhil & Binita helped me get conceptualize and give more context, the same is visible through a pitch deck. They were very helpful and cooperative during this process and ultimately this will lead to more investor meetings! Cheers!!',
    name: 'Digvijay Pandey',
    position: 'Founder of Cartz Fresh',
    image: getTestimonialImageUrl('Digvijay Pandey'),
    // companyLogo: CartzFresh
  },
  {
    quote:
      'Got my pitch deck & financial model made by Impactful Pitch. The team has excellent patience and it lived up to the expectations. Also, the team has immense knowledge regarding the fundraising process in the ecosystem. Highly recommendable and we will work again for our future projects.',
    name: 'Sanjay Singha',
    position: 'Founder of Getout',
    image: getTestimonialImageUrl('Sanjay Singha'),
    // companyLogo: Getout
  },
  {
    quote:
      "AlgoBulls' pitch was nothing sort of masterful. It was a testament to Nikhil & his team's ability to translate abstract ideas into tangible, compelling visuals. The combination of vivid imagery and detailed PDFs brought to life the founders' vision in a way that resonated deeply. Their presentation crafting was inspiring, leaving a lasting impression on everyone who witnessed it.  This level of creative execution is a clear indication of their talent and dedication and it bodes well for the future success of Nikhil & his team.",
    name: 'Suraj Bathija',
    position: 'Co-Founder of AlgoBulls',
    image: getTestimonialImageUrl('Suraj Bathija'),
    // companyLogo: AlgoBulls
  },
  {
    quote:
      'Exceptional Investment Deck Preparation Service: I recently engaged with Nikhil and his team to prepare my investment deck and I must say, I am thoroughly impressed with the quality of their service. From start to finish, they exhibited professionalism, expertise and a deep understanding of what investors look for.',
    name: 'Shashank Rai',
    position: 'Founder of Fledge Health',
    image: getTestimonialImageUrl('Shashank Rai'),
    // companyLogo: FledgeHealth
  },
  {
    quote:
      "Impactful Pitch has been the real game changer in the Startup Pitch Presentation of GWellth Foods & UpScaling our startup with their expert knowledge on the subject. We are truly moved by the young & energetic team's proactive implementation & financial presentation knowledge & wish to continue this journey to unravel the true potential of Startup Pitch Presentation of Impactful Pitch Services.",
    name: 'Preetam Lingwal',
    position: 'Founder of Gwellth',
    image: getTestimonialImageUrl('Preetam Lingwal'),
    // companyLogo: Gwellth
  },
  {
    quote:
      "I had a great experience working with Impactful Pitch to create my investment deck. Nikhil and his team were professional, attentive and truly understood what investors look for. They took the time to learn about my business and crafted a deck that was both visually impressive and easy to understand. The design was clean, the content was sharp and the entire process was smooth. I'd highly recommend them to any founder looking to build a standout pitch deck.",
    name: 'Avinish Jain',
    position: 'Founder of Evora Greens',
    image: getTestimonialImageUrl('Avinish Jain'),
    // companyLogo: EvoraGreens
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const Testimonials = () => {
  return (
    <section className='py-8 relative bg-white'>
      <div className='container z-10 mx-auto'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className='flex flex-col items-center justify-center max-w-[540px] mx-auto'
        >
          <div className='inline-flex items-center justify-center px-3 sm:px-4 py-1 mb-2 sm:mb-4 rounded-full bg-gray-800 backdrop-blur-sm text-white text-xs sm:text-sm transform transition-transform duration-500 hover:scale-105'>
            {/* <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg> */}
            <img
              src={Testimonialicon}
              alt='Testimonial Icon'
              className='h-4 w-4 mr-2 scale-115'
              fill='#1e2939'
            />
            <span className='font-medium text-blue-300'>Testimonials</span>
          </div>

          {/* <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tighter mt-5">
            What our Founders say
          </h2>
          <p className="text-center mt-5 opacity-75">
            See what our customers have to say about us.
          </p> */}
        </motion.div>

        <div className='flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[740px] overflow-hidden'>
          <TestimonialsColumn testimonials={firstColumn} duration={12} />
          <TestimonialsColumn
            testimonials={secondColumn}
            className='hidden md:block'
            duration={11}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className='hidden lg:block'
            duration={13}
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
