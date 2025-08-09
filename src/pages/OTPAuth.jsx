import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth'
import { auth } from '../config/firebase'
import { useState } from 'react';
import { useNavigate } from 'react-router'

const OTPAuth = () => {

  const [phoneNum, setPhoneNum] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
        size: "invisible",
        callback: () => {
          console.log("Recaptcha solved!");
        }
      });
    }
  };

  const handleSendOtp = async () => {
    setLoading(true);
    if (!phoneNum.startsWith("+91")) {
      setMessage("Please enter a valid Indian number with +91");
      setLoading(false);
      return;
    }

    setupRecaptcha();
    try {
      const confirmationResult = await signInWithPhoneNumber(
        auth,
        phoneNum,
        window.recaptchaVerifier
      );
      setConfirmation(confirmationResult);
      setMessage("OTP sent successfully!");
      setLoading(false);
    } catch (error) {
      console.error(error);
      setMessage("Failed to send OTP: " + error.message);
    }
  };

  const handleVerifyOtp = async () => {

    try {
      setLoading(true);
      const result = await confirmation.confirm(otp);
      setMessage("Logged in as: " + result.user.phoneNumber);
      setLoading(false);
      navigate('/');
    } catch (error) {
      console.error(error);
      setMessage("Invalid OTP");
    }
  };


  return (
    <section className={'h-screen w-screen relative flex flex-row justify-evenly items-center gap-5 bg-slate-950 text-slate-50 font-poppins z-0 '} >

      {/* OTP Image */}
      <div className=" max-sm:hidden w-[410px] h-full content-center text-center ">
        <img src="/otp.webp" alt="otp image" className="" />
        <q className="text-blue-500 text-xl">No compromise for security.</q>
      </div>

      <div className=" max-sm:hidden h-full border-4 border-dashed border-orange-500/40"></div>

      <div className=" relative w-[310px] bg-white text-slate-950 flex flex-col items-center gap-5 p-4 border border-slate-500/50 shadow rounded-xl">

        {!confirmation ?
          <>
            {/* Phone number section */}

            <h1 className="text-xl my-2" >Enter a mobile number</h1>
            {message && <p className="text-orange-800">{message}</p>}
            <input
              value={phoneNum}
              onChange={(e) => setPhoneNum(e.target.value)}
              className="p-2 w-full my-2 border border-orange-500 outline-4 outline-orange-500/10 rounded-lg placeholder:text-slate-500/50"
              type="text"
              placeholder="+91XXXXXXXXXX"
            />
            <button onClick={handleSendOtp} className=" text-orange-950 bg-orange-500/80 p-2 rounded-full font-medium hover:bg-amber-600 cursor-pointer" >{loading ? <span className='loader'></span> : "Send OTP"}</button>

          </>
          :
          <>
            {/* OTP section */}
            <h1 className="text-xl my-2" >Enter OTP</h1>

            {message && <p className="text-orange-800">{message}</p>}

            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="p-2 w-full my-2 border border-orange-500 outline-4 outline-orange-500/10 rounded-lg placeholder:text-slate-500/50"
              type="text"
              placeholder="012345"
            />
            <button onClick={handleVerifyOtp} className=" text-orange-950 bg-orange-500/80 p-2 rounded-full font-medium hover:bg-amber-600 cursor-pointer" >Verify OTP</button>

          </>
        }

      </div>

      <div id="recaptcha-container" className="absolute bottom-10 right-10"></div>



    </section>
  )
}

export default OTPAuth