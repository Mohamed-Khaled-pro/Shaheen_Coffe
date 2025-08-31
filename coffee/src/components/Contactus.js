import React from 'react'

export default function Contactus() {
  return (
    <div>
      <div className="bg-amber-950 py-20 px-6 md:px-20" id="contact" dir="rtl">
      <h2 className="text-4xl font-bold text-center text-amber-100 mb-10  px-4 pb-2">
        تواصل معنا
      </h2>

      <form className="max-w-3xl mx-auto space-y-6">
        {/* الاسم */}
        <div>
          <label className="block mb-2 text-white text-lg">الاسم الكامل</label>
          <input
            type="text"
            className="w-full px-4 py-3 rounded-lg bg-amber-100 text-amber-900 focus:outline-none focus:ring-2 focus:ring-white"
            placeholder="اكتب اسمك هنا"
          />
        </div>

        {/* البريد */}
        <div>
          <label className="block mb-2 text-white text-lg">البريد الإلكتروني</label>
          <input
            type="email"
            className="w-full px-4 py-3 rounded-lg bg-amber-100 text-amber-900 focus:outline-none focus:ring-2 focus:ring-white"
            placeholder="you@example.com"
          />
        </div>

        {/* الرسالة */}
        <div>
          <label className="block mb-2 text-white text-lg">رسالتك</label>
          <textarea
            rows="5"
            className="w-full px-4 py-3 rounded-lg bg-amber-100 text-amber-900 focus:outline-none focus:ring-2 focus:ring-white"
            placeholder="اكتب رسالتك هنا"
          ></textarea>
        </div>

        {/* زر الإرسال */}
        <div className="text-center">
          <button
            type="submit"
            className="bg-amber-100 text-amber-900 font-bold py-3 px-8 rounded-full hover:bg-amber-950 hover:text-amber-100 transition duration-300 shadow"
          >
            إرسال
          </button>
        </div>
      </form>
    </div>
    </div>
  )
}
