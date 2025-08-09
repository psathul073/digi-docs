import { RecaptchaVerifier, signInWithPhoneNumber, signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../config/firebase'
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

  // Google sign up.
  const handleGoogleSignUp = async () => {

    setLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);

      const user = result.user;
      if (!user) return;

      setLoading(false);
      navigate('/');

    } catch (err) {
      console.error("Popup sign-up error:", err);
    }
  };



  return (
    <section className={'h-screen w-screen relative flex flex-row justify-evenly items-center gap-5 bg-slate-950 text-slate-50 font-poppins z-0 '} >

      {/* OTP Image */}
      <div className=" max-sm:hidden w-[410px] h-full content-center text-center ">
        <img src="/otp.webp" alt="otp image" className="" />
        <q className="text-slate-500 text-xl">No compromise for security.</q>
      </div>

      <div className=" relative max-sm:hidden h-full border-2 border-dashed border-orange-200/10
      after:content-[''] after:absolute after:h-full after:border-2 after:border-dashed after:border-orange-200/10 after:rotate-90 after:-z-10
      "></div>

      <div className=" relative w-[310px] bg-slate-900/50 text-slate-50 flex flex-col items-center gap-5 p-4 border border-slate-500/50 shadow rounded-xl">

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

            {/* Google login button */}
            <div className="flex flex-col justify-center items-center gap-5 my-2">
              <p>or</p>
              <button disabled={loading} onClick={() => handleGoogleSignUp()} className="flex flex-row justify-center items-center gap-2 px-3 py-2.5 rounded-full font-medium border border-slate-500/50 hover:bg-slate-900 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width='1em' height='1em'><path fill="#fff" d="M44.59 4.21a63.28 63.28 0 0 0 4.33 120.9a67.6 67.6 0 0 0 32.36.35a57.13 57.13 0 0 0 25.9-13.46a57.44 57.44 0 0 0 16-26.26a74.3 74.3 0 0 0 1.61-33.58H65.27v24.69h34.47a29.72 29.72 0 0 1-12.66 19.52a36.2 36.2 0 0 1-13.93 5.5a41.3 41.3 0 0 1-15.1 0A37.2 37.2 0 0 1 44 95.74a39.3 39.3 0 0 1-14.5-19.42a38.3 38.3 0 0 1 0-24.63a39.25 39.25 0 0 1 9.18-14.91A37.17 37.17 0 0 1 76.13 27a34.3 34.3 0 0 1 13.64 8q5.83-5.8 11.64-11.63c2-2.09 4.18-4.08 6.15-6.22A61.2 61.2 0 0 0 87.2 4.59a64 64 0 0 0-42.61-.38" /><path fill="#e33629" d="M44.59 4.21a64 64 0 0 1 42.61.37a61.2 61.2 0 0 1 20.35 12.62c-2 2.14-4.11 4.14-6.15 6.22Q95.58 29.23 89.77 35a34.3 34.3 0 0 0-13.64-8a37.17 37.17 0 0 0-37.46 9.74a39.25 39.25 0 0 0-9.18 14.91L8.76 35.6A63.53 63.53 0 0 1 44.59 4.21" /><path fill="#f8bd00" d="M3.26 51.5a63 63 0 0 1 5.5-15.9l20.73 16.09a38.3 38.3 0 0 0 0 24.63q-10.36 8-20.73 16.08a63.33 63.33 0 0 1-5.5-40.9" /><path fill="#587dbd" d="M65.27 52.15h59.52a74.3 74.3 0 0 1-1.61 33.58a57.44 57.44 0 0 1-16 26.26c-6.69-5.22-13.41-10.4-20.1-15.62a29.72 29.72 0 0 0 12.66-19.54H65.27c-.01-8.22 0-16.45 0-24.68" /><path fill="#319f43" d="M8.75 92.4q10.37-8 20.73-16.08A39.3 39.3 0 0 0 44 95.74a37.2 37.2 0 0 0 14.08 6.08a41.3 41.3 0 0 0 15.1 0a36.2 36.2 0 0 0 13.93-5.5c6.69 5.22 13.41 10.4 20.1 15.62a57.13 57.13 0 0 1-25.9 13.47a67.6 67.6 0 0 1-32.36-.35a63 63 0 0 1-23-11.59A63.7 63.7 0 0 1 8.75 92.4" /></svg>
                <p>Sign up with Google</p>
              </button>
            </div>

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