'use client';
import Image from 'next/image';
import { useFormik } from 'formik';
import * as Yup from 'yup';

const ContactForm = () => {
  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Name must be  required'),
      email: Yup.string()
        .email('Invalid email')
        .required('Email must be required'),
      phone: Yup.string().required('Phone must be required'),
      message: Yup.string().required('Message must be required'),
    }),
    onSubmit: (values) => {
      console.log(values);
    },
  });
  return (
    <section className="w-full text-primary-text mt-[50px] md:my-20">
      <div className="wraper px-6 xl:px-16 2xl:px-[114.5px] flex flex-col lg:flex-row gap-3.5 items-start">
        {/* Form */}
        <form
          onSubmit={formik.handleSubmit}
          className=" w-full xl:w-[598px] -mt-1"
        >
          <label
            htmlFor="name"
            className=" text-[14px] font-normal leading-[120%]"
          >
            Name
          </label>
          <input
            type="text"
            name="name"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.name}
            className="w-full  border border-contact-border mt-[1px] mb-[10px] p-4.5 rounded focus:outline-none"
          />
          {formik.touched.name && formik.errors.name && (
            <p className="text-red text-sm">{formik.errors.name}</p>
          )}
          <label
            htmlFor="email"
            className="text-[14px] font-normal leading-[120%]"
          >
            Email Address
          </label>
          <input
            type="email"
            name="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            className="w-full  border border-contact-border p-4.5 rounded focus:outline-none  mb-[10px]"
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-red text-sm">{formik.errors.email}</p>
          )}
          <label
            htmlFor="phone"
            className="text-[14px] font-normal leading-[120%]"
          >
            Phone
          </label>
          <input
            type="text"
            name="phone"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.phone}
            className="w-full  border border-contact-border p-4.5 rounded focus:outline-none  mb-[10px]"
          />
          {formik.touched.phone && formik.errors.phone && (
            <p className="text-red text-sm">{formik.errors.phone}</p>
          )}
          <label
            htmlFor="name"
            className="text-[14px] font-normal leading-[120%]"
          >
            Message
          </label>
          <textarea
            name="message"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.message}
            rows={8}
            className="w-full  border border-contact-border p-7 rounded focus:outline-none"
          />
          {formik.touched.message && formik.errors.message && (
            <p className="text-red-500 text-sm">{formik.errors.message}</p>
          )}

          <button
            type="submit"
            className="w-full md:w-[187px] h-[49px] flex justify-center items-center 
             bg-banner-btn-bg text-white rounded mt-8.5 
             transition-transform duration-300 ease-in-out
             hover:scale-105 hover:shadow-lg hover:brightness-110"
          >
            Send Message
          </button>
        </form>

        {/* Map Image */}
        <div className="w-full xl:w-[598px] h-full relative">
          <Image
            src="/maps.png"
            alt="Map"
            height={560}
            width={800}
            className="object-cover rounded"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
