// assets.js

// all your imports and exports


import logo from './logo.svg'
import abdb_logo from './abdb_logo.png'
import abdb_building from './abdb_building.webp'
import logo_dark from './logo_dark.svg'
import cross_icon from './cross_icon.svg'
import menu_icon from './menu_icon.svg'
import star_icon from './star_icon.svg'
import left_arrow from './left_arrow.svg'
import right_arrow from './right_arrow.svg'
import header_img from './header_img.png'
import brand_img from './brand_img.png'
import project_img_1 from './project_img_1.jpg'
import project_img_2 from './project_img_2.jpg'
import project_img_3 from './project_img_3.jpg'
import project_img_4 from './project_img_4.jpg'
import project_img_5 from './project_img_5.jpg'
import project_img_6 from './project_img_6.jpg'
import profile_img_1 from './profile_img_1.png'
import profile_img_2 from './profile_img_2.png'
import profile_img_3 from './profile_img_3.png'
import profile_img_4 from './profile_img_4.png'
import profile_img_5 from './profile_img_5.png'
import profile_img_6 from './profile_img_6.png'
import logo3 from './logo3.png'
import dholera_1 from './dholera_1.png'
import dholera_2 from './dholera_2.png'
import dholera_3 from './dholera_3.png'
import dholera_4 from './dholera_4.png'
import dholera_5 from './dholera_5.png'
import dholera_6 from './dholera_6.png'
import dholera_7 from './dholera_7.png'
import dholera_9 from './dholera_9.JPG'
import dholera_10 from './dholera_10.JPG'
import dholera_11 from './dholera_11.JPG'
import dholera_12 from './dholera_12.JPG'
import dholera_13 from './dholera_13.JPG'
import dholera_14 from './dholera_14.JPG'
import cyprus_image_1 from './cyprus_image_1.jpg'
import cyprus_image_2 from './cyprus_image_2.webp'
import cyprus_image_3 from './cyprus_image_3.webp'
import cyprus_image_4 from './cyprus_image_4.webp'
import cyprus_image_5 from './cyprus_image_5.webp'
import cyprus_image_6 from './cyprus_image_6.webp'
import Sanctuary_home_1 from './Sanctuary_home_1.png';
import Sanctuary_home_2 from './Sanctuary_home_2.png';
import Sanctuary_home_3 from './Sanctuary_home_3.png';
import Sanctuary_home_4 from './Sanctuary_home_4.png';
import Sir_area_1 from './Sir_area_1.jpg'
import Sir_area_2 from './Sir_area_2.jpg'
import Sir_area_3 from './Sir_area_3.jpg'





// import dholera_brochure from './dholera_brochure.pdf'
// import abdb_pearl_video1 from './abdb_pearl_video1.mp4'
// import abdb_pearl_video2 from './abdb_pearl_video2.mp4'


export const assets = {
    logo,
    abdb_logo,
    abdb_building,
    logo_dark,
    cross_icon,
    menu_icon,
    star_icon,
    header_img,
    brand_img,
    project_img_1,
    project_img_2,
    project_img_3,
    project_img_4,
    project_img_5,
    project_img_6,
    left_arrow,
    right_arrow,
    logo3,
    dholera_1,
    dholera_2,
    dholera_3,
    dholera_4,
    dholera_5,
    dholera_6,
    dholera_7,
    dholera_9,
    dholera_10,
    dholera_11,
    dholera_12,
    dholera_13,
    dholera_14,
    cyprus_image_1,
    cyprus_image_2,
    cyprus_image_3,
    cyprus_image_4,
    cyprus_image_5,
    cyprus_image_6,
    Sanctuary_home_1,
    Sanctuary_home_2,
    Sanctuary_home_3,
    Sanctuary_home_4,
    Sir_area_1,
    Sir_area_2,
    Sir_area_3,
    // dholera_brochure,
    // abdb_pearl_video1,
    // abdb_pearl_video2

}

export const projectsData = [
  {
    id: 'dholera-green',
    title: 'ABDB PEARL',
    description: `India’s first greenfield smart city development... <br />
    Details for ABDB PEARL<br />

Total area of project  :- 29,000 sq. Yard<br />
Total Number of Plots - 165<br />
Number of available plots :-37 <br />
Club house area  :- no<br />
Internal Road size :- 40 ft<br />
Dholera airport distance :-12-13 km <br />
Abcd Building distance  :- 4km<br />
Railway station :- 5 Km<br />
Circle rate :- 2,000/-<br />
Village name :- Kasindra <br />
Connecting Road width  :- 60 ft<br />
Nearby hospital , market , school distance  :-4 to 5 km<br />

>>agar Pearl 1 me amenities  ki baat hai to hum isme <br />

1) Society boundary wall<br />
2) Plots demarcation <br />
3) security 24x7<br />
4) Electricity <br />
5) Metal roads <br />
6) Children play area ( gardens )<br />`,
    images: [
      dholera_1 ,dholera_9, dholera_10, dholera_11, dholera_12, dholera_13, dholera_14,
    ],
    videos: ["/videos/abdb_peral_video3.mp4"],  
    pdfs: [
      {
        name: 'Project Brochure',
        url: '/pdfs/dholera-brochure.pdf'
      }
    ],
    price: '₹9.57 lakh onwards',
    location: 'Dholera, Gujarat',
    contact: {
      name: 'Mr. Gopal Bhardwaj',
      phone: '+91-9211313566',
      email: 'Gopal@abdbrealtech.com'
    }
  },
  {
    id: 'vista-verde-3',
    title: "SIR Area Pocket-4B",
    description: [`📍 <strong>Plot Location:</strong> <a href="https://maps.app.goo.gl/jsL5xVJwiMdGT9KQ6?g_st=iw" target="_blank" class="text-blue-600 underline">View on Google Maps</a>`,
      `📐 <strong>Survey No:</strong> 25 F.P NO-777, T.P NO-4B2. AT :- BHANGADH, TA:- DHOLERA, DIST.: AHMEDABd`,
      `🏘️ <strong>Total Area:</strong> 12,852 sq. yard`,
      `🔢 <strong>Total Plots:</strong> 32`,
      `✅ <strong>Available Plots:</strong> 31`,
      `🌳 <strong>Park Area:</strong> 2`,
      `🛣️ <strong>Internal Road Size:</strong> 40 ft`,
      `✈️ <strong>Dholera Airport Distance:</strong> 8 KM`,
      `🚧 <strong>Distance from Activation Zone:</strong> 3 KM`,
      `🏭 <strong>Distance from Tata Semiconductor:</strong> 3 KM`,
      `🏢 <strong>Distance from ABCD Building:</strong> 6 KM`,
      `🛣️ <strong>Distance from Dholera Expressway:</strong> 3 KM`,
      `🏗️ <strong>Expected Surrounding Development:</strong> 2 Years`,
      `🚉 <strong>Nearest Railway Station:</strong> Dholera`,
      `💰 <strong>Circle Rate:</strong> ₹2,000/sq yard`,
      `🏠 <strong>Village Name:</strong> Bhangadh`,
      `🛣️ <strong>Connecting Road Width:</strong> 80 ft`,
      `🏥 <strong>Nearby:</strong> Hospital, Activation Area, Market (Dholera)`,
      `🏫 <strong>School Distance:</strong> 4-5 KM`,
      `<strong>Amenities:</strong> Society boundary wall, Plots demarcation, 24x7 security, Electricity, Metal roads, Children play area (gardens).`],
    images: [Sir_area_1, Sir_area_2,Sir_area_3],
    videos: ["/videos/abdb_pearl_video1.mp4"],
    pdfs: [{
      name: 'Project Brochure',
        url: '/pdfs/Sir_area_brochure.pdf'
    }],
    price: "₹8,990/- sq yard",
    location: "Bhangadh Village Dholera, Gujarat",
    contact: {
      name: 'Mr. Gopal Bhardwaj',
      phone: '+91-9211313566',
      email: 'Gopal@abdbrealtech.com'
    }
  },
  {
    
  id: 'sanctuary-home',
  title: 'SANCTUARY HOME',
  description: `🙏🏻💐 OM NAMAH SHIVAY 💐🙏🏻<br />

👉🏻 Project name: SANCTUARY HOME 🏡<br />

👉🏻 Launch Price: ₹3,500 per sq. yard <br />

👉🏻 Pre Launch Price: ₹2,500 per sq. yard (only for first 15 plots or till 15 August whichever comes first)<br />

👉🏻 Development charges: ₹990 per sq. yard (PDC cheque 24 months)<br />

👉🏻 Sizes: 473 - 605 sq. yard<br />

👉🏻 Booking Amount: 20% (Basic sale price)<br />`,

  images: [Sanctuary_home_1,Sanctuary_home_2,Sanctuary_home_3,Sanctuary_home_4],
  videos: ["/videos/Santuray_home.mp4"],
  pdfs: [],
  price: '₹2,500 per sq. yard (Pre-launch)',
  location: 'Dholera, Gujarat',
  contact: {
    name: 'Mr. Gopal Bhardwaj',
    phone: '+91-9211313566',
    email: 'Gopal@abdbrealtech.com'
  }

  },
  {
    id: 'cyprus-villa-1',
    title: "Adonis Beach Villas",
    description: `A luxurious villa in Cyprus with sea view and modern amenities.<br />Adonis Beach Villas is an exclusive beachfront development located on the pristine coastline of Cyprus, offering a collection of luxury villas with breathtaking sea views and direct access to the beach. Designed for sophisticated living, these villas combine contemporary architecture with elegant interiors, spacious layouts, and private pools. Residents enjoy unmatched privacy, beautifully landscaped gardens, and proximity to all modern amenities, making Adonis Beach Villas an ideal choice for an exquisite Mediterranean lifestyle.`,
    images: [ cyprus_image_1, cyprus_image_2, cyprus_image_3,
              cyprus_image_4, cyprus_image_5, cyprus_image_6],
    videos: ["/videos/cyprus_video_1.mp4", "/videos/cyprus_video_2.mp4", "/videos/cyprus_video_3.mp4",
            "/videos/cyprus_video_4.mp4",
    ],
    pdfs: [
       {
        name: 'Project Brochure',
        url: '/pdfs/adonis-brochure.pdf'
      }
    ],
    price: "₹30,000,000 onwards ",
    location: "Cyprus",
    contact: {
      name: 'Mr. Gopal Bhardwaj',
      phone: '+91-9211313566',
      email: 'Gopal@abdbrealtech.com'
    }
  },
  
  {
    id: 'vista-verde-4',
    title: "Vista Verde",
    description: 'Luxury urban living in San Francisco',
    images: [assets.project_img_5],
    videos: [],
    pdfs: [],
    price: "$2,50,000",
    location: "San Francisco",
    contact: {
      name: 'Mr. Gopal Bhardwaj',
      phone: '+91-9211313566',
      email: 'Gopal@abdbrealtech.com'
    }
  }
];


  export const testimonialsData = [
    {
        name: "Deepak Shah",
        type:"text",
        title: "Long-term Investor – Ahmedabad",
        image: profile_img_6,
        alt: "Portrait of Deepak Shah ",
        rating: 5,
        text: "Main kaafi time se Dholera Smart City me investment opportunities explore kar raha tha, lekin clear guidance aur trusted consultancy ki kami thi. Tabhi mera connect hua ABDB Realtech se. Inhone sirf project details hi nahi bataye, balki mujhe Dholera ke master plan, connectivity developments, aur expected ROI ke baare me deep insights diye. Inki research-backed suggestions ne mujhe confidence diya, aur main ne timely ek plot book kiya. Aaj jab main infrastructure developments dekh raha hoon, mujhe lagta hai ki maine right decision liya – aur isme ABDB Realtech ka major role hai." ,
        
      },
    {
        name: "Meenal Arora",
        type:"text",
        title: "Software Professional – Noida Expressway",
        image: profile_img_5,
        alt: "Portrait of Meenal Arora",
        rating: 4,
        text: "Career ke kaaran mujhe Delhi NCR shift hona pada aur ek short timeline me ghar lena tha. ABDB Realtech ke consultants ne meri urgency samjhi aur 3 din ke andar hi multiple site visits arrange kiye. Inki professionalism, clarity aur speed of execution ne mujhe impress kiya. Main ek gated society me shift hua hoon jahan security aur amenities top-notch hain. Definitely planning to work with them again for future upgrades.",
       
      },
    {
        name: "Ankita Desa",
        type:"text",
        title: "First-time Buyer – Noida",
        image: profile_img_4,
        alt: "Portrait of Ankita Desa",
        rating: 5,
        text: "ABDB Realtech ke saath mera experience truly exceptional raha. Main apna pehla ghar kharid raha tha aur naturally thoda hesitant tha. Lekin inki team ne har step par mujhe guide kiya — site visits arrange kiye, legal formalities samjhaayi, aur mere budget ke andar best options dikhaye. Sabse badi baat ye thi ki unhone mujhe kabhi pressure nahi dala decision lene ke liye. Jo professionalism aur patience maine inme dekhi, wo aaj ke zamane me rare hai. Aaj main apne sapno ke ghar me hoon, aur iska credit sirf ABDB Realtech ko jaata hai."
    },
    {
    type: "video",
    video: "/videos/ABDB_Clint_Testimonial.mp4"
  },
];