import React,{useEffect} from 'react'
import './index.css'
import contactUs from '../../assets/contactUs.png'
import contact1 from '../../assets/contact1.svg'
import contact2 from '../../assets/contact2.svg'
import contact3 from '../../assets/contact3.svg'
import ContactForm from './form'

function ContactUs() {
    useEffect(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
  return (
    <div className=''>
    <div className='flex flex-row justify-between topLevel1 gap-4'>

        <div className='contactUsImageWeb' style={{width:"100%"}}><img src={contactUs}/></div>
        <div className='flex flex-col justify-center getInTouch'>
          <div className='welcomePhoenixText font-inter'><span style={{color:"#020065"}}>Get in Touch</span> <span style={{color:"#009945"}}>with Us</span></div>
          <div className='text-start font-inter revolTransText'>Unlock Seamless, Secure Transactions—Our Escrow Experts Are Ready to Assist You
          </div>
          
        </div>
        <div className='contactUsImage' style={{width:"50%"}}><img src={contactUs}/></div>
    </div>

    <div className='formSection flex flex-row justify-between'>
        <div className='contactFormCont'><ContactForm/></div>
        <div className='flex flex-col contactUsTextCont'>
            <div className='contactUsText'>Contact Us</div>
            <div className='contactDescText '>We’re always here to assist you with any questions or concerns. Whether you’re looking for more information about our services or need help with your transaction, feel free to reach out via email or give us a call.
            </div>

            <div className='contactDescText  mt-4'>For any technical support, you can directly contact our dedicated team at <span style={{color:"#3749A6"}}>support@letsphoenix.com</span>, and we’ll be happy to assist you with any technical issues.
            </div>


            <div className='flex flex-row gap-2 mt-[30px]'>
            <div className='flex flex-col justify-center mt-1' style={{width:"34px",height:"24px"}}><img src={contact1}/></div>
            <div className=' flex flex-col headPaddingContactUs'>
                <div className='headOfcText'>Head Office</div>
                <div className='ofcDescText'>Bhive premium, Sector 6, HSR Layout, Bengaluru, Karnataka 560102</div>
            </div>
            </div>



            <div className='flex flex-row gap-2 marginHeadOffice'>
            <div className='flex flex-col justify-center mt-1' style={{width:"24px",height:"24px"}}><img src={contact3}/></div>
            <div className=' flex flex-col gap-2'>
                <div className='headOfcText'>Contact Us</div>
                <div className='ofcDescText'>+91 8884263854</div>
            </div>
            </div>


        </div>
    </div>
     
    </div>
  )
}

export default ContactUs
