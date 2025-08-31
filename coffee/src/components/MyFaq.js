// pages/FAQ.js
import React from 'react';
import Nav from '../components/Nav';
import Footer from './Footer';
import { motion } from 'framer-motion';

export default function MyFaq() {
  const faqs = [
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'نقبل الدفع عن طريق فيزا، ماستركارد، والمحافظ الإلكترونية.',
    },
    {
      question: 'هل يمكن إرجاع المنتجات؟',
      answer: 'نعم، يمكنك إرجاع المنتجات خلال 14 يوم من تاريخ الشراء مع الإيصال.',
    },
    {
      question: 'هل تقومون بالشحن لجميع المحافظات؟',
      answer: 'نعم، يتم الشحن لجميع المحافظات خلال 2-5 أيام عمل.',
    },
    {
      question: 'كيف يمكنني تتبع طلبي؟',
      answer: 'سوف تصلك رسالة نصية برقم التتبع بعد تأكيد الطلب.',
    },
  ];

  return (
    <div className="bg-amber-950 min-h-screen text-white">
      <div className="max-w-4xl mx-auto px-4 py-16" dir="rtl">
        <h1 className="text-4xl text-amber-100 font-bold text-center mb-12 border-b-4 border-amber-100 inline-block p-2">
          الأسئلة الشائعة
        </h1>

        {faqs.map((faq, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="mb-8 border-b border-amber-100 pb-4"
          >
            <h3 className="text-2xl text-amber-100 font-semibold mb-2">
              {faq.question}
            </h3>
            <p className="text-lg text-white">{faq.answer}</p>
          </motion.div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
