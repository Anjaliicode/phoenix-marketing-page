import React,{useEffect} from 'react'
import './index.css'
import aboutFirst from '../../assets/aboutFirst.png'
import aboutSec from '../../assets/aboutSec.svg'
import aboutThird from '../../assets/aboutThird.svg'
import aboutFourth from '../../assets/aboutFourth.svg'
import value1 from '../../assets/value1.svg'
import value2 from '../../assets/value2.svg'
import value3 from '../../assets/value3.svg'
import value4 from '../../assets/value4.svg'
import whyChoose1 from '../../assets/whyChoose1.svg'
import whyChoose2 from '../../assets/whyChoose2.svg'
import whyChoose3 from '../../assets/whyChoose3.svg'
import whyChoose4 from '../../assets/whyChoose4.svg'
import aboutSecMobile from '../../assets/aboutSec.png'
import aboutThirdMobile from '../../assets/aboutThird.png'
import aboutFourthMobile from '../../assets/aboutFourth.png'

function AboutUs() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className='' style={{width:"100%"}}>
      <div className='flex flex-row justify-between topLevel gap-4'>
         <div className='contactUsImageWeb flex flex-row justify-center' style={{width:"100%"}}><img style={{width:"216px"}} src={aboutFirst}/></div>
        <div className=' flex flex-col justify-center widthTopLayer'>
          <div className='welcomePhoenixText font-inter'><span style={{color:"#020065"}}>Welcome to</span> <span style={{color:"#009945"}}>Phoenix Escrow</span></div>
          <div className='text-start font-inter revolTransText'>Where we revolutionize transaction security and management. Our advanced technology and deep industry expertise deliver a seamless escrow experience, designed to meet the needs of businesses of all sizes. We ensure that every transaction is executed with the highest level of precision and transparency, providing you with confidence and peace of mind. </div>
        </div>
        <div className='contactUsImage' style={{width:"50%"}}><img src={aboutFirst}/></div>
      </div>

      <div className=' flex flex-row justify-between levelTwo gap-4'>
{window.innerWidth > 800 ? (
  <img src={aboutSec} alt="About Section" />
) : (
  <img className='aboutSecMargin' src={aboutSecMobile} alt="About Section" />
)}

   

        <div className='flex flex-col justify-center gap-2 widthTopLayer marginHelperImageTwo'>
          <div className='aboutUsText font-inter'>About Us</div>
          <div className='aboutTextDesc font-inter'>At Phoenix Escrow, we go beyond just offering a service we build lasting partnerships by delivering tailored solutions that fit your unique requirements. Discover how our innovative approach can enhance your business operations and set a new standard in escrow management.  </div>
        </div>
      </div>



      <div className=' flex flex-row justify-between levelThree gap-4'>
      <div className='flex flex-col justify-center gap-2 widthTopLayer' >
        <div className='visionText font-inter'>Our Vision</div>
        <div className='visionTextDesc hideInMobAb font-inter'>To build the future of escrow and create a fraud-free financial ecosystem by 2030, through innovative solutions that eliminate anxiety, uncertainty, and risk, enabling businesses and individuals to operate with confidence and focus on what truly matters. </div>
      </div>
      <div className='widthTopLayer flex flex-row justify-center'>

      {window.innerWidth > 800 ? (
        <img src={aboutThird} alt="About Section" />
      ) : (
        <img className='aboutThirdMargin'  src={aboutThirdMobile} alt="About Section" />
      )}
        
      </div>
      <div className='visionTextNew font-inter flex flex-row justify-center'>Our Vision</div>
      <div className='visionTextDesc font-inter hideInWebAb flex flex-row justify-center'>To build the future of escrow and create a fraud-free financial ecosystem by 2030, through innovative solutions that eliminate anxiety, uncertainty, and risk, enabling businesses and individuals to operate with confidence and focus on what truly matters. </div>
      
      </div>



      <div className=' flex flex-row justify-between levelFour gap-4'>
      <div className='widthTopLayer flex flex-row justify-center'>
      {window.innerWidth > 800 ? (
        <img src={aboutFourth} alt="About Section" />
      ) : (
        <img className='aboutFourthMargin' src={aboutFourthMobile} alt="About Section" />
      )}
      </div>
        <div className='flex flex-col justify-center gap-2 widthTopLayer'>
          <div className='aboutUsMissionText font-inter'>Our Mission</div>
          <div className='aboutTextDesc font-inter'>We are committed to driving economic growth by delivering a secure, streamlined payment solution engineered for speed, convenience, and scalability.   </div>
        </div>
      </div>

      <div className='levelFive  flex flex-col'>
        <div className=' valuesText text-white'>Our Values</div>
        <div className='marginVal'>

          <div className='flex flex-col gap-2 text-white widthImageCont'>
            <div className='flex flex-row' style={{width:"100%"}}>
            <div className=' imageContValues'><img src={value1}/></div>
              <div className=' intText flex flex-row' style={{width:"70%"}}>
                <div className='flex flex-col justify-center ml-4 intText'>Integrity</div>
              </div>
            </div>
            <div className='text-start descValText'>Upholding the highest standards of honesty and transparency in every transaction. </div>
          </div>

          <div className='flex flex-col gap-2 text-white widthImageCont'>
          <div className='flex flex-row' style={{width:"100%"}}>
            <div className=' imageContValues'><img src={value2}/></div>
            <div className=' intText flex flex-row' style={{width:"70%"}}>
              <div className='flex flex-col justify-center ml-4 intText'>Innovation</div>
            </div>
          </div>
          <div className='text-start descValText'>Continuously enhancing our technology to meet the evolving needs of our clients. </div>
          </div>

          <div className='flex flex-col gap-2 text-white widthImageCont'>
          <div className='flex flex-row' style={{width:"100%"}}>
          <div className=' imageContValues'><img src={value3}/></div>
            <div className=' intText flex flex-row' style={{width:"70%"}}>
              <div className='flex flex-col justify-center ml-4 intText'>Customer Focus</div>
            </div>
          </div>
          <div className='text-start descValText'>Prioritizing the needs and satisfaction of our clients to deliver exceptional service.  </div>
          </div>

         
          <div className='flex flex-col gap-2 text-white widthImageCont'>
          <div className='flex flex-row' style={{width:"100%"}}>
          <div className=' imageContValues'><img src={value4}/></div>
            <div className=' intText flex flex-row' style={{width:"70%"}}>
              <div className='flex flex-col justify-center ml-4 intText'>Security</div>
            </div>
          </div>
          <div className='text-start descValText'>Ensuring the utmost protection and confidentiality of all transactions.  </div>
          </div>

        </div>
      </div>



      <div className=' levelSix flex flex-col'>
        <div className='chooseText'>Why Choose us?</div>
        <div className='belowChooseText flex flex-col'>

          <div className='flex flex-row justify-between chooseRows '>
            <div className='flex flex-row gap-4 chooseOutCont1'>
              <div className=' picChooseCont1 flex flex-col justify-center '><img className='whyChooImg' style={{height:"60px"}} src={whyChoose1}/></div>
              <div className=' flex flex-col gap-2'>
                <div className='chooseHeadText1'>Advanced Technology</div>
                <div className='chooseDescText1'>Leveraging state-of-the-art technology for secure and efficient transactions.</div>
              </div>
            </div>

            <div className='flex flex-row gap-4 chooseOutCont2'>
            <div className=' picChooseCont2 flex flex-col justify-center'><img className='whyChooImg' src={whyChoose2}/></div>
            <div className=' flex flex-col gap-2'>
              <div className='chooseHeadText2'>Tailored Solutions</div>
              <div className='chooseDescText2'>Customization escrow services to fit diverse business needs and sectors.  </div>
            </div>
          </div>
            
          </div>

          <div className='flex flex-row justify-between chooseRows '>
            <div className='flex flex-row gap-4 chooseOutCont3'>
              <div className='picChooseCont3 flex flex-col justify-center'><img className='whyChooImg' src={whyChoose3}/></div>
              <div className=' flex flex-col gap-2'>
                <div className='chooseHeadText3'>Expert Support</div>
                <div className='chooseDescText3'>Dedicated customer support to assist you throughout the escrow process.</div>
              </div>
            </div>

            <div className='flex flex-row gap-4 chooseOutCont4'>
              <div className='picChooseCont4 flex flex-col justify-center'><img className='whyChooImg' src={whyChoose4}/></div>
              <div className=' flex flex-col gap-2'>
                <div className='chooseHeadText4'>Global Reach</div>
                <div className='chooseDescText4'>Serving businesses worldwide with salable solutions.</div>
              </div>
            </div>          
        </div>
         
        </div>
      </div>


      <div className='levelSeven approachText'>Our Approach</div>
      <div className='levelEight approachDesc'>We blend technology with expertise to deliver a streamlined escrow process that minimizes risk and maximizes efficiency. Our team is committed to providing tailored solutions that address the unique challenges faced by businesses in various industries. </div>


    </div>
  )
}

export default AboutUs
