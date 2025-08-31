import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

export default function ProfileForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [image, setImage] = useState('');
  const [savedData, setSavedData] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('userProfile');
    if (saved) {
      setSavedData(JSON.parse(saved));
    }
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (name && phone && address) {
      const userData = { name, phone, address, image };
      localStorage.setItem('userProfile', JSON.stringify(userData));
      setSavedData(userData);
      toast.success('تم حفظ البيانات بنجاح ✅');
    } else {
      toast.error('يرجى ملء جميع البيانات');
    }
  };

  return (
    <div className="bg-amber-950 min-h-screen text-white">
      <div className="max-w-2xl mx-auto py-10 px-4" dir="rtl">
        <h1 className="text-3xl text-amber-100 font-bold text-center mb-8 border-b-4 border-amber-100 inline-block p-2">
          {savedData ? ' بيانات حسابك' : '📝 تسجيل البيانات'}
        </h1>

        {!savedData ? (
          <div className="flex flex-col space-y-8 bg-amber-950 p-8 rounded-xl shadow-lg">
            <input
              className="p-3 rounded bg-amber-100 text-amber-950 font-semibold"
              type="text"
              placeholder="الاسم"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="p-3 rounded bg-amber-100 text-amber-950 font-semibold"
              type="text"
              placeholder="رقم الهاتف"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <input
              className="p-3 rounded bg-amber-100 text-amber-950 font-semibold"
              type="text"
              placeholder="العنوان"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <label className="text-amber-100 font-semibold">صورة البروفايل</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="text-amber-100"
              
            />
            <button
              onClick={handleSave}
              className="bg-amber-100 text-amber-950 font-bold p-3 rounded hover:bg-amber-900 hover:text-amber-100 transition"
            >
              حفظ البيانات
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, type: 'spring' }}
            className="bg-amber-100 backdrop-blur-md rounded-3xl shadow-2xl p-10 border border-amber-100 text-center space-y-5"
          >
            <div className="flex flex-col items-center gap-5">
              {savedData.image ? (
                <img
                  src={savedData.image}
                  alt="User"
                  className="w-32 h-32 sm:w-36 sm:h-36 rounded-full border-4 border-amber-100 object-cover shadow-md"
                />
              ) : (
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-amber-200 flex items-center justify-center text-4xl border-4 border-amber-100 shadow-md">
                  <i className="fa-solid fa-user text-amber-100"></i>
                </div>
              )}

              <h2 className="text-2xl sm:text-3xl font-bold text-amber-900">{savedData.name}</h2>

              <div className="flex flex-col sm:flex-row justify-center gap-5 text-amber-900 text-lg sm:text-xl">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📞</span>
                  <span className="font-bold">{savedData.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📍</span>
                  <span className="font-bold">{savedData.address}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
