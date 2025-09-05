import React from 'react';

const teamMembers = [
  {
    name: "Gopal Sharma",
    role: "Founder & CEO",
    experience: "20+ years Experience in real estate development",
    image: "/images/team1.png",
  },
  {
    name: "Aditya Anand",
    role: "Director",
    experience: "20+ years experience in sales and marketing",
    image: "/images/team5.png",
  },

  {
    name: "Swati Gupta",
    role: "Consultant",
    experience: "Advocate Sr. Legal Consultant",
     image: "/images/team3.png",
  },
  {
    name: "Vishal Gupta",
    role: "Social media manager",
    experience: "IT and Marketing Head",
     image: "/images/team4.png",
  },
    {
    name: "P.K Sharma",
    role: "Retired Govt. Officer & sr. Real Estate Consultant",
    experience: "25+ years Experience in real estate",
    image: "/images/team2.png",
  },
];

const TeamSection = () => {
  return (
    <section className="bg-gray-100 py-16" id="abdb-team">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800">Meet Our Team</h2>
        <p className="text-gray-600 mt-2">The people who make ABDB Realtech a success</p>
      </div>
      <div className="flex flex-wrap justify-center gap-10 px-4">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-6 w-72 text-center transition-transform hover:-translate-y-1 hover:shadow-xl"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-28 h-28 mx-auto rounded-full object-cover mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
            <p className="text-gray-500">{member.role}</p>
            <p className="text-sm text-gray-400 mt-2">{member.experience}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
