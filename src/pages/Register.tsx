import React, { useState } from 'react';
import { Button, Input, message, notification, Space } from 'antd';
import { useNavigate } from 'react-router-dom';

const Register: React.FC = () => {

  const navigate = useNavigate();

  const [mobile, setMobile] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [validating, setValidating] = useState(false);
  const [otp, setOtp] = useState('');

  const handleSendOtp = async () => {
    const isValid = /^\d{10}$/.test(mobile.trim());
    if (!isValid) {
      message.error('Please enter a valid 10-digit mobile number.');
      return;
    }

    try {
      setSending(true);
      // TODO: call your API to send OTP
      // await api.sendOtp(mobile);
      message.success('OTP sent successfully!');
      setOtpSent(true);
    } catch (err) {
      message.error('Failed to send OTP. Please try again.');
      console.error(err)
    } finally {
      setSending(false);
    }
  };

  const handleValidateOtp = async () => {
    if (otp.length !== 6) {
      message.error('Please enter the 6-digit OTP.');
      return;
    }

    try {
      setValidating(true);
      // TODO: call your API to validate OTP
      // const isValid = await api.validateOtp(mobile, otp);
      const isValid = true; 
      if (isValid) {
        notification.success({ message:'OTP verified!' });
        navigate('/home')
        // navigate('/next-step'); 
      } else {
        message.error('Invalid OTP, please try again.');
      }
    } catch (err) {
      message.error('Something went wrong. Please try again.');
      console.error(err)
    } finally {
      setValidating(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-between font-poppins bg-[#eaded2]">

      <div className="flex flex-col md:items-center md:justify-center flex-grow px-4 w-full">

        <div className="mb-8 mt-15 md:mt-2">
            <img
                src="/src/images/pickpawz.png"
                alt="PickPawz Logo"
                className="w-36 md:w-48 h-auto mx-auto"
            />
        </div>

        <div className="w-full max-w-md bg-white/70 rounded-xl shadow-sm p-6 backdrop-blur-sm">
            <>
              <label className="block mb-2 text-gray-800 font-semibold">
                Mobile Number
              </label>
              <Space direction="vertical" size="middle">
                <Space.Compact>
                    <Input className="!font-semibold" style={{ width: '15%' }} defaultValue="91 +" />
                    <Input
                        type="tel"
                        maxLength={10}
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                        placeholder="Enter 10-digit mobile number"
                        size="large"
                        className="!w-full !font-semibold"
                    />
                </Space.Compact>
              </Space>
              
            {
                !otpSent && (
                    <>
                     <Button
                        type="primary"
                        size="large"
                        loading={sending}
                        onClick={handleSendOtp}
                        className="mt-6 w-full !bg-gradient-to-r !from-[#f695a4] !to-[#FF69B4] !text-white 
                                hover:!from-[#f695a4] hover:!to-[#FF69B4] !border-none hover:scale-[1.01]
                                font-bold transition-all duration-300 ease-in-out rounded-lg"
                    >
                        Send OTP
                    </Button>
                    </>
                )
            }
              
            </>

          {/* OTP input + Validate button */}
          {otpSent && (
            <>
              <label className="block mt-5 mb-5 text-gray-800 font-semibold">
                Enter OTP
              </label>

              {/* AntD v5 */}
              <Input.OTP
                length={6}
                value={otp}
                onChange={(val) => setOtp(val)}
                size="large"
                className="!rounded-lg "
              />

              {/* AntD v4 fallback:
                <Input
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit OTP"
                  size="large"
                  className="!mt-2 !rounded-lg"
                />
              */}

              <Button
                type="primary"
                size="large"
                loading={validating}
                onClick={handleValidateOtp}
                className="!mt-4 w-full !bg-gradient-to-r !from-[#7CB9E8] !to-[#4F94CD] !text-white 
                           hover:!from-[#7CB9E8] hover:!to-[#4F94CD] !border-none hover:scale-[1.01]
                           font-bold transition-all duration-300 ease-in-out rounded-lg"
              >
                Validate OTP
              </Button>

              {/* (Optional) Resend */}
              {/* <Button type="link" className="mt-2" onClick={() => { setOtpSent(false); setOtp(''); }}>
                Resend OTP
              </Button> */}
            </>
          )}
        </div>

        {/* Small note */}
        <p className="text-center mt-10 text-gray-700 max-w-sm text-base md:text-md px-4">
          Secure your account with OTP verification.
        </p>
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-700 py-4 text-sm">
        © {new Date().getFullYear()} PickPawz. All rights reserved.
      </footer>
    </div>
  );

};

export default Register;
