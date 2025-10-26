
import Card from './components/Card'



const App = () => {
  const portfolioProfiles = [
  {
    profilePicture: "https://randomuser.me/api/portraits/men/1.jpg",
    name: "Arjun Mehta",
    jobRole: "Data Analyst",
    description: "Passionate about transforming raw data into meaningful insights using Python and Power BI.",
    projects: 18,
    following: 240,
    followers: 560
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/2.jpg",
    name: "Priya Sharma",
    jobRole: "Web Designer",
    description: "Creative designer focusing on user-centric web interfaces and smooth UI/UX experiences.",
    projects: 25,
    following: 310,
    followers: 980
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/3.jpg",
    name: "Rahul Verma",
    jobRole: "Full Stack Developer",
    description: "Building scalable web apps using React, Node.js, and MongoDB with clean and maintainable code.",
    projects: 30,
    following: 420,
    followers: 1250
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/4.jpg",
    name: "Neha Desai",
    jobRole: "UI/UX Designer",
    description: "Designing intuitive digital experiences with a strong focus on accessibility and usability.",
    projects: 15,
    following: 190,
    followers: 730
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/5.jpg",
    name: "Vikram Patel",
    jobRole: "DevOps Engineer",
    description: "Automating deployments and optimizing system performance with CI/CD pipelines and cloud tools.",
    projects: 22,
    following: 270,
    followers: 610
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/6.jpg",
    name: "Aditi Nair",
    jobRole: "Data Scientist",
    description: "Using machine learning and predictive modeling to drive actionable business decisions.",
    projects: 28,
    following: 340,
    followers: 890
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/7.jpg",
    name: "Rohit Kumar",
    jobRole: "Mobile App Developer",
    description: "Crafting seamless Android and iOS apps with Flutter and Kotlin for modern digital solutions.",
    projects: 20,
    following: 290,
    followers: 710
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/8.jpg",
    name: "Sneha Joshi",
    jobRole: "AI Engineer",
    description: "Developing AI-driven systems for automation, NLP, and computer vision applications.",
    projects: 19,
    following: 260,
    followers: 650
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/9.jpg",
    name: "Aman Gupta",
    jobRole: "Cybersecurity Analyst",
    description: "Protecting digital infrastructure by analyzing vulnerabilities and implementing secure systems.",
    projects: 16,
    following: 200,
    followers: 580
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/10.jpg",
    name: "Riya Kapoor",
    jobRole: "Cloud Architect",
    description: "Designing robust, scalable, and cost-effective cloud infrastructures on AWS and Azure.",
    projects: 24,
    following: 330,
    followers: 950
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/11.jpg",
    name: "Karan Singh",
    jobRole: "Backend Developer",
    description: "Specializes in API development and server-side logic using Node.js and Express.",
    projects: 21,
    following: 260,
    followers: 740
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/12.jpg",
    name: "Divya Iyer",
    jobRole: "Frontend Developer",
    description: "Loves crafting responsive and dynamic interfaces with React and Tailwind CSS.",
    projects: 27,
    following: 310,
    followers: 880
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/13.jpg",
    name: "Sahil Jain",
    jobRole: "Machine Learning Engineer",
    description: "Building AI models for predictive analytics and recommendation systems.",
    projects: 26,
    following: 280,
    followers: 760
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/14.jpg",
    name: "Meera Kulkarni",
    jobRole: "Graphic Designer",
    description: "Passionate about creating visual identities, branding, and digital illustrations.",
    projects: 32,
    following: 410,
    followers: 1020
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/15.jpg",
    name: "Nikhil Reddy",
    jobRole: "Systems Engineer",
    description: "Experienced in maintaining scalable systems and ensuring high availability.",
    projects: 19,
    following: 230,
    followers: 640
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/16.jpg",
    name: "Ananya Das",
    jobRole: "Digital Marketer",
    description: "Helping brands grow online with SEO, SEM, and data-driven strategies.",
    projects: 23,
    following: 350,
    followers: 910
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/17.jpg",
    name: "Tanishq Bhatia",
    jobRole: "Blockchain Developer",
    description: "Develops decentralized applications and smart contracts using Solidity and Web3.",
    projects: 17,
    following: 270,
    followers: 700
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/18.jpg",
    name: "Pooja Sinha",
    jobRole: "Product Manager",
    description: "Drives product vision and execution with cross-functional teams for SaaS solutions.",
    projects: 20,
    following: 290,
    followers: 820
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/19.jpg",
    name: "Abhishek Tiwari",
    jobRole: "Software Tester",
    description: "Ensures application reliability through automation and manual testing.",
    projects: 14,
    following: 210,
    followers: 560
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/20.jpg",
    name: "Kavya Rao",
    jobRole: "Content Strategist",
    description: "Creates content frameworks that align marketing with brand storytelling.",
    projects: 18,
    following: 330,
    followers: 760
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/21.jpg",
    name: "Manav Shah",
    jobRole: "Automation Engineer",
    description: "Builds smart automation systems using Python, Selenium, and CI/CD tools.",
    projects: 22,
    following: 260,
    followers: 640
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/22.jpg",
    name: "Isha Jain",
    jobRole: "Data Engineer",
    description: "Designs and manages ETL pipelines and data lakes for analytics workflows.",
    projects: 25,
    following: 310,
    followers: 870
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/23.jpg",
    name: "Dev Malhotra",
    jobRole: "Cloud Engineer",
    description: "Implements secure and scalable infrastructure using AWS and Kubernetes.",
    projects: 28,
    following: 320,
    followers: 950
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/24.jpg",
    name: "Nisha Kaur",
    jobRole: "Business Analyst",
    description: "Bridges business needs and technical teams through clear documentation and analysis.",
    projects: 16,
    following: 270,
    followers: 600
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/25.jpg",
    name: "Harsh Vardhan",
    jobRole: "Game Developer",
    description: "Creates immersive gaming experiences using Unity and Unreal Engine.",
    projects: 19,
    following: 250,
    followers: 710
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/26.jpg",
    name: "Ritika Agarwal",
    jobRole: "SEO Specialist",
    description: "Boosts website rankings through technical SEO and keyword optimization.",
    projects: 21,
    following: 300,
    followers: 780
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/27.jpg",
    name: "Yash Chauhan",
    jobRole: "Network Engineer",
    description: "Manages enterprise networks, ensuring connectivity and security uptime.",
    projects: 15,
    following: 230,
    followers: 590
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/28.jpg",
    name: "Sanya Kapoor",
    jobRole: "AI Researcher",
    description: "Exploring deep learning models and advanced natural language processing.",
    projects: 24,
    following: 280,
    followers: 880
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/men/29.jpg",
    name: "Rajat Pandey",
    jobRole: "Software Architect",
    description: "Designs software systems focusing on scalability and clean architecture.",
    projects: 31,
    following: 350,
    followers: 980
  },
  {
    profilePicture: "https://randomuser.me/api/portraits/women/30.jpg",
    name: "Tara Menon",
    jobRole: "Technical Writer",
    description: "Creates developer documentation and API guides for better product adoption.",
    projects: 13,
    following: 210,
    followers: 520
  }
];

 

  return (

    <div className='whole'>
      {portfolioProfiles.map(function(elem,idx){
        return <div key={idx}>
          <Card img={elem.profilePicture} nam={elem.name} role={elem.jobRole} desc={elem.description} pro={elem.projects}  fol={elem. following} foll={elem.followers}/>
        </div>
      })}

    </div>
  )
 
}

export default App