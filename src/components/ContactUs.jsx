// import React from 'react'
// import Title from './Title'
// import assets from '../assets/assets'

// const ContactUs = () => {
//   return (
//     <div id="contact-us" className='flex flex-col items-center gap-7 px-4 sm:px-12
//     lg:px-24 xl:px-40 py-30 text-gray-700 dark:text-white'>
  
//       <Title title='Reach out to us' desc='From strategy to excuation, we craft digital solutions
//       that move your business forward.'/>
//       <form className=' grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full'>
       
//          <div>
//               <p className='mb-2 text-sm font-medium'>Your name</p>
//               <div className='flex pl-3 rounded-lg border border-gray-300 
//               dark:border-gray-600'>
//                 <img src={assets.person_icon} alt=''/>
//                 <input type='text' placeholder='Enter your name' className='w-full p-3 text-sm outline-none' required/>
//                 </div>
//          </div>
//          <div>
//               <p className='mb-2 text-sm font-medium'>Email id</p>
//               <div className='flex pl-3 rounded-lg border border-gray-300 
//               dark:border-gray-600'>
//                 <img src={assets.email_icon} alt=''/>
//                 <input type='text' placeholder='Enter your name' 
//                 className='w-full p-3 text-sm outline-none' required/>
//                 </div>
//          </div>
//          <div>
//             <p className='mb-2 text-sm font-medium'>Message</p>
//             <textarea rows={8} placeholder='Enter your message' className='w-full p-3 text-sm outline-none rounded-lg
//             border-gray-300 dark:border-gray-600'/>            
//          </div>
//         {/* <button type="submit" className="w-max flex gap-2 bg-primary text-white 
//         text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all">submit 
//         <img src={assets.arrow_icon} alt="" /></button> */}

//           <button
//   type="submit"
//   className="flex items-center gap-2 bg-primary text-white 
//   text-sm px-6 py-2 rounded-full cursor-pointer 
//   hover:scale-105 transition-all"
// >
//   submit
//   <img src={assets.arrow_icon} width={14} alt="" />
// </button>





//       </form>

//     </div>
//   )
// }

// export default ContactUs




import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

const ContactUs = () => {

   const onSubmit = async (event) => {
    event.preventDefault();
    //setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key","75b75120-7ea0-4cf5-a5bc-155aad4e626a");

     try {
        const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      //setResult("Form Submitted Successfully");
      toast.success('Thank you for your submission!')
      event.target.reset();
    } else {
      //console.log("Error", data);
      //setResult(data.message);
      toast.error(data.message)
    }
     } catch(error) {
       toast.error(error.message)  
     }
  };

  return (
    <motion.div
       initial="hidden"
       whileInView="visible"
       viewport={{once:true}}
      transition={{staggerChildren:0.2}}
      id="contact-us"
      className="flex flex-col items-center gap-7 px-4 sm:px-12
      lg:px-24 xl:px-40 py-30 text-gray-700 dark:text-white"
    >
      <Title
        title="Reach out to us"
        desc="From strategy to execution, we craft digital solutions
        that move your business forward."
      />

      <motion.form 
       initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.5, delay: 0.4 }} // ✅ index used here
                viewport={{ once: true }}
      
      onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full">
        {/* Name Field */}
        <div>
          <p className="mb-2 text-sm font-medium">Your name</p>
          <div
            className="flex pl-3 rounded-lg border border-gray-300 
            dark:border-gray-600"
          >
            <img src={assets.person_icon} alt="person icon" />
            <input name='name'
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 text-sm outline-none bg-transparent"
              required
            />
          </div>
        </div>

        {/* Email Field */}
        <div>
          <p className="mb-2 text-sm font-medium">Email id</p>
          <div
            className="flex pl-3 rounded-lg border border-gray-300 
            dark:border-gray-600"
          >
            <img src={assets.email_icon} alt="email icon" />
            <input  name='email'
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 text-sm outline-none bg-transparent"
              required
            />
          </div>
        </div>

        {/* Message Field */}
        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Message</p>
          <textarea name='message'
            rows={8}
            placeholder="Enter your message"
            className="w-full p-3 text-sm outline-none rounded-lg
            border border-gray-300 dark:border-gray-600 bg-transparent"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-34 flex items-center gap-2 bg-primary text-white 
          text-sm px-8 py-3 rounded-full cursor-pointer 
          hover:scale-105 transition-all"
        >
          submit
          <img src={assets.arrow_icon} width={14} alt="arrow icon" />
        </button>
      </motion.form>
    </motion.div>
  )
}

export default ContactUs
