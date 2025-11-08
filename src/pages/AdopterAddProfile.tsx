/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useMemo } from 'react';
import {
  Layout,
  Modal,
  Button,
  Form,
  Input,
  Upload,
  Select,
  Slider,
  InputNumber,
  Steps,
  message
} from 'antd';
import {
  HomeOutlined,
  UserOutlined,
  MessageOutlined,
  FileTextOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import TopNav from '../components/TopNav';
import TextArea from 'antd/es/input/TextArea';

const { Content } = Layout;
const { Dragger } = Upload;
const { Step } = Steps;

type ProfileFormValues = {
  name: string;
  age: number;
  location: string;
  occupation: string;
  workingHours: string;
  familyMembers: string;
  homeType: string;
  outdoorSpace: string;
  petType: string[];
  traits: string[];
  petAgeRange: [number, number];
  radiusKm: number;
  petSizePreference: string;
  breedPreference?: string;
  ownedPetsBefore: string;
  expensePreparedness: string;
  relocationPlan: string;
  petStayWork: string;
  neuterSpayPlan: string;
  homeVisitConsent: string;
  adoptionReason: string;
  otherPets: string;
  petCareKnowledge: string;
  vaccinationWillingness: string;
  emergencyContact: string;
  petCaretakerAbsence: string;
};

const AddAdopterProfile: React.FC = () => {
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [photoFileList, setPhotoFileList] = useState<any[]>([]);
  const [videoFileList, setVideoFileList] = useState<any[]>([]);
  const [form] = Form.useForm<ProfileFormValues>();
  const [currentStep, setCurrentStep] = useState(0);

  const petTraitsOptions = useMemo(
    () =>
      [
        'Playful',
        'Calm',
        'Friendly',
        'Guard',
        'Good with kids',
        'Active',
        'Low shedding',
        'Hypoallergenic',
      ].map((t) => ({ label: t, value: t })),
    []
  );

  const petType = useMemo(
    () => ['Cat', 'Dog'].map((t) => ({ label: t, value: t })),
    []
  );

  const steps = [
    'Basic Info',
    'Home & Family',
    'Pet Preferences',
    'Lifestyle',
    'Motivation',
    'Uploads',
    'Review & Submit',
  ];

  const onFinish = async (values: ProfileFormValues) => {
    if (videoFileList.length < 1) {
      message.error('Please upload at least one house video.');
      return;
    }
    setSubmitting(true);
    console.log('Form Values:', values);
    console.log('Photos:', photoFileList);
    console.log('Videos:', videoFileList);
    setSubmitting(false);
    message.success('Profile saved successfully!');
  };

  const next = () => setCurrentStep((prev) => prev + 1);
  const prev = () => setCurrentStep((prev) => prev - 1);

  return (
    <Layout className="max-h-screen font-poppins bg-[#eaded2]">
      <TopNav />
      <Content className="pt-20 px-4 pb-20 md:pb-6">
        <Modal
          open={showCreateModal}
          centered
          footer={null}
          closable={false}
          onCancel={() => setShowCreateModal(false)}
        >
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-4">Create your profile</h2>
            <p className="text-gray-600 mb-6">
              Tell us about yourself to get the best pet matches.
            </p>
            <Button
              type="primary"
              size="large"
              className="!bg-gradient-to-r !from-[#f695a4] !to-[#FF69B4] !border-none hover:!from-[#f695a4] hover:!to-[#FF69B4]"
              onClick={() => setShowCreateModal(false)}
            >
              Create Profile
            </Button>
          </div>
        </Modal>

        {!showCreateModal && (
          <div className="w-full max-w-full mx-auto bg-white/70 rounded-xl shadow-sm p-6 md:p-10 backdrop-blur-sm">
            <h1 className="text-2xl text-pink-700 font-bold mb-8 text-center">
              Adopter Profile
            </h1>

            {/* Steps Indicator */}
            <div
              className="
                w-full mb-10 overflow-x-auto whitespace-nowrap
                [-ms-overflow-style:none] [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >
              <div className="min-w-[760px]">
                <Steps 
                current={currentStep} 
                direction='horizontal'
                responsive={false}
                size="small"
                labelPlacement="vertical" 
                >
                  {steps.map((title, index) => (
                    <Step key={index} title={title} />
                  ))}
                </Steps>
              </div>
            </div>
            

            <Form<ProfileFormValues>
              layout="vertical"
              form={form}
              initialValues={{ petAgeRange: [0, 20], radiusKm: [0, 1] }}
              onFinish={onFinish}
              className="mt-8"
            >
              {/* Step Contents */}
              {currentStep === 0 && (
                <>
                  <Form.Item label="Name" name="name" rules={[{ required: true }]}>
                    <Input size="large" placeholder="Your full name" />
                  </Form.Item>
                  <Form.Item label="Age" name="age" rules={[{ required: true }]}>
                    <InputNumber size="large" min={18} placeholder='Your age' className="!w-full" />
                  </Form.Item>
                  <Form.Item label="Your Location" name="location" rules={[{ required: true }]}>
                    <Input size="large" placeholder="Your address" />
                  </Form.Item>
                  <Form.Item label="Occupation" name="occupation">
                    <Input size="large" placeholder="Your occupation" />
                  </Form.Item>
                  <Form.Item label="Working Hours" name="workingHours">
                    <Input size="large" placeholder="e.g., 9 AM - 6 PM" />
                  </Form.Item>
                </>
              )}

              {currentStep === 1 && (
                <>
                  <Form.Item label="Family Members" name="family">
                    <TextArea rows={2} placeholder="Family details, allergies, etc." />
                  </Form.Item>
                  <Form.Item label="Home Type" name="homeType">
                    <Select
                      options={[
                        { label: 'Apartment', value: 'apartment' },
                        { label: 'House', value: 'house' },
                        { label: 'Farmhouse', value: 'farmhouse' },
                      ]}
                      placeholder="Select home type"
                      size="large"
                    />
                  </Form.Item>
                  <Form.Item label="Outdoor Space" name="outdoorSpace">
                    <Select
                      options={[
                        { label: 'Balcony', value: 'balcony' },
                        { label: 'Terrace', value: 'terrace' },
                        { label: 'Backyard', value: 'backyard' },
                        { label: 'No', value: 'no' },
                      ]}
                      mode='multiple'
                      placeholder="Select outdoor space"
                      size="large"
                    />
                  </Form.Item>
                  <Form.Item label="Other pets at home?" name="otherPets">
                    <TextArea rows={2} placeholder="Details of current pets" />
                  </Form.Item>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <Form.Item label="Type of pet" name="petType">
                    <Select mode="tags" options={petType} placeholder="Select type of pet(s)" />
                  </Form.Item>
                  <Form.Item label="Pet characteristics / traits" name="traits">
                    <Select
                      mode="tags"
                      options={petTraitsOptions}
                      placeholder="Select or type traits"
                    />
                  </Form.Item>
                  <div className="md:flex md:gap-4">
                    <Form.Item className="flex-1" label="Pet age filter (months)" name="petAgeRange">
                      <Slider range min={0} max={240} />
                    </Form.Item>
                    <Form.Item className="flex-1" label="Location radius (km)" name="radiusKm">
                      <Slider range min={0} max={50} />
                    </Form.Item>
                  </div>
                  <Form.Item label="Pet Size Preference" name="petSizePreference">
                    <Select
                      options={[
                        { label: 'Small', value: 'small' },
                        { label: 'Medium', value: 'medium' },
                        { label: 'Large', value: 'large' },
                      ]}
                    />
                  </Form.Item>
                  <Form.Item label="Breed preference (optional)" name="breedPreference">
                    <Input size="large" placeholder="Specific breeds if any" />
                  </Form.Item>
                </>
              )}

              {currentStep === 3 && (
                <>
                  <Form.Item label="Have you owned pets before?" name="ownedPetsBefore">
                    <Select
                      options={[{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }]}
                    />
                  </Form.Item>
                  <Form.Item label="Preparedness for pet expenses" name="expensePreparedness">
                    <Input size="large" placeholder="Food, grooming, medical" />
                  </Form.Item>
                  <Form.Item label="What will you do if you need to relocate?" name="relocationPlan">
                    <TextArea rows={2} />
                  </Form.Item>
                  <Form.Item label="Where will the pet stay when you are at work?" name="petStayWork">
                    <TextArea rows={2} />
                  </Form.Item>
                  <Form.Item label="Do you plan to neuter/spay your pet?" name="neuterSpayPlan">
                    <Select options={[{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }]} />
                  </Form.Item>
                  <Form.Item label="Do you agree to home visits?" name="homeVisitAgreement">
                    <Select options={[{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }]} />
                  </Form.Item>
                </>
              )}

              {currentStep === 4 && (
                <>
                  <Form.Item label="Why do you want to adopt?" name="adoptionReason">
                    <TextArea rows={2} />
                  </Form.Item>
                  <Form.Item label="Knowledge of pet care & costs" name="petCareKnowledge">
                    <Input size="large" />
                  </Form.Item>
                  <Form.Item label="Vaccination willingness" name="vaccinationWillingness">
                    <Select options={[{ label: 'Yes', value: 'yes' }, { label: 'No', value: 'no' }]} />
                  </Form.Item>
                  <Form.Item label="Emergency Contact Person" name="emergencyContact">
                    <Input size="large" />
                  </Form.Item>
                  <Form.Item label="Who will take care of pet in your absence?" name="caregiverWhenAway">
                    <Input size="large" />
                  </Form.Item>
                </>
              )}

              {currentStep === 5 && (
                <>
                  <Form.Item label="Upload photos" name="photos">
                    <Upload
                      multiple
                      listType="picture-card"
                      fileList={photoFileList}
                      beforeUpload={() => false}
                      onChange={({ fileList }) => setPhotoFileList(fileList)}
                    >
                      {photoFileList.length >= 8 ? null : <UploadOutlined />}
                    </Upload>
                  </Form.Item>
                  <Form.Item label="Upload at least 1 video" name="videos">
                    <Dragger
                      accept="video/*"
                      multiple
                      beforeUpload={() => false}
                      fileList={videoFileList}
                      onChange={({ fileList }) => setVideoFileList(fileList)}
                    >
                      <p className="ant-upload-drag-icon">
                        <UploadOutlined />
                      </p>
                      <p className="ant-upload-text">Click or drag video files here to upload</p>
                    </Dragger>
                  </Form.Item>
                </>
              )}

              {currentStep === 6 && (
                <div className="text-center max-h-full">
                  <h2 className="text-xl font-bold mb-8">Review Your Profile</h2>
                  <p className="text-gray-600 mb-8">You can now save your profile.</p>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    loading={submitting}
                    className="w-full !bg-gradient-to-r !from-[#7CB9E8] !to-[#4F94CD]"
                  >
                    Save Profile
                  </Button>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                {currentStep > 0 && currentStep <= 6 && (
                  <Button onClick={prev} size="large">
                    Previous
                  </Button>
                )}
                {currentStep < 6 && (
                  <Button type="primary" onClick={next} size="large">
                    Next
                  </Button>
                )}
              </div>
            </Form>
          </div>
        )}
      </Content>

      {/* Bottom Nav (mobile only) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-inner border-t flex items-center justify-around h-16 md:hidden">
        <button
          className="flex flex-col items-center text-gray-600 hover:text-black"
          onClick={() => navigate('/')}
        >
          <HomeOutlined className="text-xl" />
          <span className="text-xs">Home</span>
        </button>
        <button
          className="flex flex-col items-center text-gray-600 hover:text-black"
          onClick={() => navigate('/adopter/profile')}
        >
          <UserOutlined className="text-xl" />
          <span className="text-xs">Profile</span>
        </button>
        <button
          className="flex flex-col items-center text-gray-600 hover:text-black"
          onClick={() => navigate('/chat')}
        >
          <MessageOutlined className="text-xl" />
          <span className="text-xs">Chat</span>
        </button>
        <button
          className="flex flex-col items-center text-gray-600 hover:text-black"
          onClick={() => navigate('/documents')}
        >
          <FileTextOutlined className="text-xl" />
          <span className="text-xs">Docs</span>
        </button>
      </div>
    </Layout>
  );
};

export default AddAdopterProfile;
