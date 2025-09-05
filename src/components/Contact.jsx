import React from 'react'
import { toast } from 'react-toastify';
import { motion } from "framer-motion"

const Contact = () => {

  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");

    const formData = new FormData(event.target);

    //  Get raw phone value
    let phone = formData.get("Phone");

    //  Remove starting 0 if user enters "0987654321"
    if (phone.startsWith("0")) {
      phone = phone.substring(1);
    }

    //  Replace with +91 prefixed phone
    formData.set("Phone", `+91${phone}`);

    formData.append("access_key", "d4e8521d-b9fb-43c3-ba00-881383f400b1");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Submitted Successfully")
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message)
      setResult("");
    }
  };

  return (
    <motion.div 
      initial={{opacity: 0, x:-200}}
      transition={{duration: 1}}
      whileInView={{opacity:1, x:0}}
      viewport={{once: true}}
      className='text-center p-6 py-20 lg:px-20 w-full overflow-hidden' 
      id="contact"
    >
      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>
        Contact <span className='underline underline-offset-4 decoration-1 under font-light'>With us</span>
      </h1>
      <p className='text-center text-gray-500 mb-12 max-w-80 mx-auto'>
        Ready to make a Move? Let's Build Your Future together
      </p>

      <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8'>
        <div className='flex flex-wrap'>
          <div className='w-full md:w-1/2 text-left'>
            Your Name
            <input 
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2' 
              type='text' 
              name='Name' 
              placeholder='Your Name' 
              required
            />
          </div>  
          <div className='w-full md:w-1/2 text-left md:pl-4'>
            Your Email
            <input 
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2' 
              type='email' 
              name='Email' 
              placeholder='Your Email (optional)' 
            />
          </div>
        </div>

        {/* ✅ Mobile Number Field */}
        <div className='my-6 text-left'>
          Mobile Number
          <div className="flex mt-2">
            <span className="inline-flex items-center px-3 rounded-l border border-gray-300 bg-gray-100 text-gray-700 text-sm">
              +91
            </span>
            <input
              className="w-full border border-gray-300 rounded-r py-3 px-4 focus:outline-none"
              type="tel"
              name="Phone"
              id="phone"
              placeholder="Enter 10 digit mobile no."
              pattern="[6-9]{1}[0-9]{9}"
              maxLength="10"
              required
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">Enter a valid 10 digit Indian mobile number</p>
        </div>

        <div className='my-6 text-left'>
          Message
          <textarea 
            className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-40 resize-none' 
            name='Message' 
            placeholder='Your Message' 
            required
          ></textarea>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button className='bg-blue-600 text-white py-2 px-12 rounded'>
            { result ? result : "Send Message" }
          </button>

          {/* ✅ WhatsApp Direct Chat Button */}
          <a 
            href="https://wa.me/919211313566" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-green-500 text-white py-2 px-8 rounded"
          >
            Chat on WhatsApp
          </a>
        </div>
      </form>
    </motion.div>
  )
}

export default Contact
