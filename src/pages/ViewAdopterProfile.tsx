import React from 'react';
import { Carousel, Card, Divider, Button } from 'antd';
import { sampleAdopterData } from '../types/sampleAdopter';
import '../index.css';
import TopNav from '../components/TopNav';
import getIconByLabel from "../getIconByLabel";
import { SvgIcon } from "@mui/material";
import { EditOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const ViewAdopterProfile: React.FC = () => {
  const data = sampleAdopterData;
  const navigate = useNavigate();
  
  const isMobile = window.innerWidth < 768;

  const groupedData = [
    [
      {
        label: 'Occupation',
        value: `${data.occupation} (${data.workingHours})`,
      },
      {

        label: 'Family',
        value: data.family,
      },
      {
        label: 'Current Home',
        value: data.homeType,
      },
      {
        label: 'Outdoor Space',
        value: data.outdoorSpace,
      },
    ],
    [
      {
        label: 'Pet Preference',
        value: data.petType
      },
      {
        label: 'Owned Before',
        value: data.ownedPets,
      },
      {
        label: 'Expenses Preparedness',
        value: data.expensesPreparedness,
      },
      {
        label: 'Size Preference',
        value: data.petSizePreference,
      },
      {
        label: 'Breed Preference',
        value: data.breedPreference,
      },
    ],
    [
      {
        label: 'Relocation Plan',
        value: data.relocationPlan,
      },
      {
        label: 'Stay During Work',
        value: data.petStayDuringWork,
      },
      {
        label: 'Neuter/Spay',
        value: data.neuterPlan,
      },
      {
        label: 'House Visits',
        value: data.homeVisitAgreement,
      },
    ],
    [
      {
        label: 'Reason to Adopt',
        value: data.reasonToAdopt,
      },
      {
        label: 'Other Pets',
        value: data.otherPets,
      },
      {
        label: 'Knowledge of PetCare',
        value: data.petCareKnowledge,
      },
      {
        label: 'Vaccination Willingness',
        value: data.vaccinationWillingness,
      },
    ],
    [
      {
        label: 'Emergency Contact',
        value: data.emergencyContact,
      },
      {
        label: 'Alternate Caretaker',
        value: data.caregiverWhenAway,
      },
    ],
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4">
       <TopNav />
      {/* Left Section - Carousel */}
      <div className="w-full pt-20 lg:w-1/3">
        <Card className="shadow-xl">
          <Carousel autoplay>
            {data.photos.map((photo, index) => (
              <div className="relative" key={index}>
                <img
                  src={photo}
                  alt={`adopter-${index}`}
                  className="w-full h-100 object-cover rounded-md"
                />
                <div className="absolute bottom-4 left-4 text-white text-lg font-bold bg-opacity-50 px-2 py-1 rounded-md">
                  <p>{data.name}</p>
                  <p className="text-sm">{data.location}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </Card>
        {
          !isMobile && (
            <div className='py-3 items-end'>
              <Button 
               icon={<EditOutlined/>} 
               className='!bg-gradient-to-r !from-[#f695a4] !to-[#FF69B4]  !text-white 
                hover:!from-[#f695a4] hover:!to-[#FF69B4] !border-none'
               onClick={() => navigate('/adopter-create-profile')}
              >
                Edit
              </Button>
            </div>
          )
        }
        
      </div>

      {/* Right Section - Info Cards */}
      <div className="w-full md:pt-20 lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
        {groupedData.map((group, groupIndex) => (
          
          <Card key={groupIndex} className="shadow-md">
            {group.map((item, idx) => {
              const IconComponent = getIconByLabel(item.label);
                return (
                  <>
                    <p key={idx} className="mb-0">
                      {/* <FontAwesomeIcon icon={item.icon} className="text-pink-500 mr-2" /> */}
                      {IconComponent && (
                        <SvgIcon component={IconComponent} className="text-pink-500 mx-2" />
                      )}
                      <span className="font-semibold">{item.label}:</span> {item.value}
                    </p>
                    { idx !== group.length - 1 && <Divider size='small'/> }
                  </>
                )
            })}
          </Card>
        ))}

        {/* Video Section */}
        {data.video && (
          <Card className="shadow-md col-span-1 md:col-span-2">
            <p className="font-semibold mb-2">House Video:</p>
            <video src={data.video} controls className="w-full rounded-md" />
          </Card>
        )}
      </div>
    </div>
  );
};

export default ViewAdopterProfile;
