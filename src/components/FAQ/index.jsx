import React, { useState, useEffect } from 'react'
import faqMark from '../../assets/faqMark.svg'
import searhCont from '../../assets/searchCont.svg'
import callFAQ from '../../assets/callFAQ.svg'
import mailFAQ from '../../assets/mailFAQ.svg'
import questionMarkMob from '../../assets/questionMarkMob.svg'

const faqData = [
  {
    question: "What is escrow?",
  },
  {
    question: "How does escrow work?",
  },
  {
    question: "Why should I use escrow?",
  },
  {
    question: "What are the prerequisite documents required to get started with escrow?",
  },
  {
    question: "Is there a limit to the amount I can put into escrow?",
  },
  {
    question: "Are my funds safe in escrow?",
  },
  {
    question: "What happens if one party doesn't fulfill their part of the agreement?",
  },
  {
    question: "Can I cancel a transaction once I've put my money into escrow?",
  },
  {
    question: "What use cases does 'One Escrow' by Phoenix support?",
  },
  {
    question: "What is an example of escrow?",
  },
  {
    question: "Who owns the money in an escrow account?",
  },
  {
    question: "What is the advantage of an escrow account?",
  },
  {
    question: "What is escrow as a service?",
  },
  {
    question: "Is escrow payment safe?",
  },
  {
    question: "Why is an escrow account used?",
  },
  {
    question: "What is the escrow agreement?",
  },
  {
    question: "Who is an escrow agent in India?",
  }
];

function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredFAQs, setFilteredFAQs] = useState(faqData);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const debounce = setTimeout(() => {
      if (searchQuery.trim() === "") {
        setFilteredFAQs(faqData);
      } else {
        setFilteredFAQs(
          faqData.filter((faq) =>
            faq.question.toLowerCase().includes(searchQuery.toLowerCase())
          )
        );
      }
    }, 300);

    return () => clearTimeout(debounce);
  }, [searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
  };

  return (
    <div>
      {/* Top Layer */}
      <div className='flex flex-col px-[5%] pt-[7%] pb-[5%] bg-[#F0F6ED]'>
        <div className='flex flex-row justify-center'>
          <div className='hidden md:block text-[60px] font-bold leading-[72.61px] text-center font-inter'>
            <span className='text-[#009945]'>Frequently Asked</span>
            <span className='text-[#020064]'> Questions</span>
          </div>
          
          <div className='block md:hidden mt-14 text-[36px] font-bold leading-[43.57px] text-center font-inter'>
            <span className='text-[#009945]'>FAQs</span>
          </div>
          
          <div className='hidden md:block'>
            <img src={faqMark} alt="FAQ Mark" />
          </div>
          
          <div className='block md:hidden ml-2 mt-12'>
            <img src={questionMarkMob} alt="Question Mark" />
          </div>
        </div>

        <div className='mt-4 text-[16px] font-normal leading-[27px] text-center md:text-center text-left text-[#565656] font-inter'>
          At Phoenix Escrow, we understand that the escrow process can seem complex and unfamiliar. To help you better navigate through it, we've compiled answers to some of the most common questions our clients ask. We've got you covered with clear, concise answers.
          Explore the FAQs below to gain insights into how our escrow services work, the steps involved, and how we ensure your transactions are secure and seamless.
        </div>
      </div>

      {/* Search Container */}
      <div className='flex flex-row justify-center px-[3%] md:px-[25%] mt-[60px] md:mt-[60px] max-md:mt-[30px]'>
        <div className='flex flex-row gap-2 p-2 w-full border border-[#CCCCCC] rounded-lg'>
          <div className='flex flex-col justify-center'>
            <img src={searhCont} alt="Search Icon" />
          </div>
          <form onSubmit={handleSearch} className='w-full flex flex-col justify-center'>
            <input
              type="text"
              placeholder="Search FAQs for quick answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className='w-full outline-none bg-transparent font-inter'
            />
          </form>
        </div>
      </div>

      {/* FAQ List - Only Questions */}
      <div className="flex flex-col px-[5%] md:px-[5%] max-md:px-[3%] mt-[29px] gap-5">
        {filteredFAQs.length > 0 ? (
          filteredFAQs.map((faq, index) => (
            <div
              key={index}
              className='flex flex-col gap-2 pt-4 px-[26px] pb-4 rounded-lg bg-[#F9F9FE]'
            >
              <div className="flex flex-row justify-between">
                <div className="text-[16px] font-medium leading-[24px] text-left text-[#100A5C] font-inter">
                  {faq.question}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center p-4 text-gray-500">No results found.</div>
        )}
      </div>

      {/* Help Section */}
      <div className='flex flex-col md:flex-row justify-between px-[5%] md:px-[5%] max-md:px-[3%] mt-[80px] md:mt-[80px] max-md:mt-[30px]'>
        <div className='flex flex-col w-full md:w-[30%]'>
          <div className='text-[18px] md:text-[36px] font-bold leading-[21.78px] md:leading-[63.98px] text-center md:text-left font-inter'>
            <span className='text-[#100A5C]'>Still Need</span>
            <span className='text-[#009945]'> Help?</span>
          </div>
          <div className='text-[16px] font-normal leading-[27px] text-center md:text-left text-[#666666] w-full md:w-[80%] font-inter'>
            Our support team is here to guide you. Whether you have questions or need assistance, don't hesitate to reach out to us.
          </div>
        </div>

        <div className='flex flex-col md:flex-row gap-[10px] md:gap-[100px] mt-[40px] md:mt-0'>
          <div className='flex flex-row gap-2 pl-[10px] md:pl-0'>
            <div className='flex flex-col justify-center w-9 h-9'>
              <img src={callFAQ} alt="Call Icon" />
            </div>
            <div className='flex flex-col justify-center'>
              <div className='text-[16px] font-normal leading-[27px] text-left text-black font-inter'>
                Phone Number
              </div>
              <div className='text-[16px] font-semibold leading-[24px] text-left text-black -mt-[1px] md:mt-0 font-inter'>
                +91 8884263854
              </div>
            </div>
          </div>

          <div className='flex flex-row gap-2 pl-[10px] md:pl-0'>
            <div className='flex flex-col justify-center w-9 h-9'>
              <img src={mailFAQ} alt="Mail Icon" />
            </div>
            <div className='flex flex-col justify-center'>
              <div className='text-[16px] font-normal leading-[27px] text-left text-black font-inter'>
                Email
              </div>
              <div className='text-[16px] font-semibold leading-[24px] text-left text-black -mt-[1px] md:mt-0 font-inter'>
                <a href="mailto:support@letsphoenix.com">support@letsphoenix.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FAQ