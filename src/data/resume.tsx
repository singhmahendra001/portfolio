import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Mahendra Singh",
  initials: "MS",
  url: " https://mahendrasingh.vercel.app",
  location: "Lucknow, Uttar Pradesh, India",
  locationLink: "https://maps.app.goo.gl/dFLbinrTMVHjkjcHA",
  description:
    "Software Developer with 1 years of experience building scalable, production-ready Android and IOS applications using Dart & Flutter Framework.",
  summary:
    "Software Developer building scalable  applications and sharing my learning journey on [YouTube](https://www.youtube.com/channel/UCAHuQt0idElWoQ35KOqO15A), [Instagram](https://www.instagram.com/pv_code421/+), and [X](https://x.com/pv_code421).",
  avatarUrl: "/myphoto2.jpg",
  skills: [
  "Dart",
  "Python",
  "javaScript",
  "Android Development",
  "Flutter SDK",
  "UI/UX Design",
  "SqLite",
  "Firebase",
  "JWT Authentication",
  "API Integration",
  "Payment Gateway Integration",
  "Push Notifications",
  "Google Maps Integration",
  "Goolgle Api",
  "Third_party Integrations",
  "Shared Preferences",
  "JSON",
  "MySQL",
  "State Management",
  "Riverpod",
  "GetX",
  "Provider",
  "BloC",
  "OOPs",
   "CI/CD",
  "Git",
  "GitHub",
  "Postman",
  "DSA"
],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "themahendra001@gmail.com",
    tel: "+91 9415419267",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/singhmahendra001",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/mahendra-singh-488115224?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "#",
        icon: Icons.x,

        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "#",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "themahendra001@gmail.com",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

 work: [
 
  {
    company: "Sahind Technologies Pvt.Ltd.",
    href: "https://sahindtech.com/",
    badges: ["Full-time"],
    location: "Lucknow, India (Hybrid)",
    title: "Jr. Flutter Developer",
    logoUrl: "/sahind.png",
    start: "Sep 2025",
    end: "Present",
    description:
      " Working on  UI/UX Design , API Integration , State Management RiverPod ,Shared Preferences , SQLite & FireBase, Rest API .  Responsible to make responsive apps both IOS & Android   Developed Shikshart LMS App and Chayan Karo App  ",
  },
  {
    company: "SWA Softech Pvt Ltd",
    href: "https://swasoftech.com/",
    badges: ["Internship"],
    location: "Lucknow, India (Hybrid)",
    title: "Flutter Developer Intern",
    logoUrl: "/swaftech.png",
    start: "Feb 2025",
    end: "Aug 2025",
    description:
      "Working on  UI/UX Design , API Integration , State Management(Set State, Provider, GetX, RiverPod) Local Storage(Shared Preferences , SQLite) & FireBase, Rest API . Responsible to make responsive apps both IOS & Android  Developed  a Shopping App, mkccslpayouts , Mandi Mall Sto",
  },
  {
    company: "Andromobi Technologies Pvt. Ltd.",
    href: "https://andromobi.com/",
    badges: ["Full-time"],
    location: "Noida, India",
    title: "Jr. Python Developer",
    logoUrl: "/andromobi.png",
    start: "Sep 2022",
    end: "March 2024",
    description:
      "Working on Simulation, Responsible to make user of apps (Android, IOS) with Python2.7.18, which work is robust performance of apps. ",
  },
],

  education: [
  {
    school: "SR Institute of Management and Technology, Lucknow",
    href: "https://srimt.co.in/",
    degree: "Bachelor of Technology in Computer Science & Engineering",
    logoUrl: "/srimt.png",
    start: "2018",
    end: "2022",
    grade: "CGPA: 7.4/10.0",
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Web Technologies",
      "Software Engineering",
      "Computer Networks",
      "Object-Oriented Programming",
      "Operating Systems",
      "Artificial Intelligence",
      "Natural Language Processing",
    ]
  },
  {
    school: "Acharya Shri Chandra dev inter College , Fatehpur",
    href: "https://www.ascdic.com/",
    degree: "Intermediate (12th) - Science (PCM)",
    logoUrl: "/acharyaschool.png",
    start: "2016",
    end: "2018",
    grade: "Percentage: 78%"
  },
  {
    school: "Acharya Shri Chandra dev inter College , Fatehpur",
    href: "https://www.ascdic.com/",
    degree: "High School (10th)",
    logoUrl: "/acharyaschool.png",
    start: "2014",
    end: "2016",
    grade: "Percentage: 76%"
  }
],
 projects: [
  {
    title: "Shikshart Application | Learning Management System (LMS)",
    href: "https://drive.google.com/file/d/16TmsOjJkFl4EM1-Pm-g5Dj5qyABp7rqX/view",
    dates: "Sep 2025 - Present",
    active: true,
    description:
      "An all-in-one Learning Management System (LMS) mobile application designed to facilitate online education and skill development. Features include course browsing, video lectures, quizzes, progress tracking, and interactive discussions.",
    technologies: [
      "Dart",
      "Flutter SDK",
      "SqLite",
      "Firebase",
      "JWT Authentication",
      "RiverPod",
      "Node.js",
      "Json",
      "REST API",
    ],
    links: [
      {
        type: "Live Demo",
        href: "https://drive.google.com/file/d/16TmsOjJkFl4EM1-Pm-g5Dj5qyABp7rqX/view",
        icon: <Icons.globe className="size-3" />,
      },
      {
        type: "GitHub",
        href: "https://github.com/singhmahendra001/mahendrapp",
        icon: <Icons.github className="size-3" />,
      }
    ],
    image: "/projects/shikshartimage.jpeg",
    video: "/videos/shikshart.mp4",
  },
   {
    title: "Chayan Karo Application | Female Care",
    href: "https://play.google.com/store/apps/details?id=com.chayankaroindia.app",
    dates: "Sep 2025 - Nov 2025",
    active: true,
    description:
      "Developed a comprehensive female health and wellness mobile application offering skin care routines , tips for hair care , female Spa Service booking, female Salon Service booking, hair and Make up cleaning services.",
    technologies: [
      "Dart",
      "Firebase",
      "JWT Authentication",
      "Google Maps Integration",
      "Rozarpay Payment Gateway",
      "Flutter SDK",
      "GetX",
      "Node.js",
      "Json",
      "REST API",
    ],
    links: [
      {
        type: "Live App",
        href: "https://play.google.com/store/apps/details?id=com.chayankaroindia.app",
        icon: <Icons.globe className="size-3" />,
      },
      {
        type: "GitHub",
        href: "https://github.com/singhmahendra001/ChayanKaroApp",
        icon: <Icons.github className="size-3" />,
      }
    ],
    image: "/projects/chayankaroimage.jpeg",
    video: "/videos/chayankaro.mp4",
  },
  {
    title: "Mandi Mall -Shopping Application",
    href: "https://play.google.com/store/apps/details?id=com.mandimall.store",
    dates: "May 2025 -Aug 2025",
    active: true,
    description:
      "Deveoped a platform that seamlessly connects customers with their favourite products while providing a delightful and secure shopping environment.",
    technologies: [
    "Dart",
      "Firebase",
     " Payment Gateway",
      "Flutter SDK",
      "GetX",
      "Php laravel",
      "SQL",
      "REST API",
    ],
    links: [
      {
        type: "Live Demo",
        href: "https://play.google.com/store/apps/details?id=com.mandimall.store",
        icon: <Icons.globe className="size-3" />,
      },
      {
        type: "GitHub",
        href: "https://github.com/singhmahendra001/MandiMallApp",
        icon: <Icons.github className="size-3" />,
      }
    ],
    image: "/projects/Mandimall.jpeg",
    video: "/videos/MandiMall.mp4",
  },
 
  {
    title: "ECOME - Shopping Application",
    href: "https://github.com/singhmahendra001/Ecome-Shopping-App",
    dates: "Feb 2025 - Apr 2025",
    active: true,
    description:
      "Developed this application which brings you the thrill of discovery with a treasure trove of products—mobiles, fashion, electronics, home appliances, groceries, and more. It's your one-stop shop with amazing discounts, SuperCoins on every purchase, and fun rewards! ",
    technologies: [
         "Dart",
      "Firebase",
     " Payment Gateway",
      "Flutter SDK",
      "GetX",
      "Php laravel",
      "SQL",
      "REST API",
    ],
    links: [
      {
        type: "Demo",
        href: "https://drive.google.com/file/d/1JMUIqKOoKP2xXvRXl7MOsf1xIN1z2eza/view",
        icon: <Icons.globe className="size-3" />,
      },
      {
        type: "GitHub",
        href: "https://github.com/singhmahendra001/Ecome-Shopping-App",
        icon: <Icons.github className="size-3" />,
      }
    ],
    image: "/projects/ecomeimage.jpeg",
    video: "/videos/ecome.mp4",
    // video: "/videos/ecome.mp4",
  },

  // {
  //   title: "Real-time Chat Application",
  //   href: "https://chat-app-demo-pv.vercel.app",
  //   dates: "Apr 2024 - May 2024",
  //   active: true,
  //   description:
  //     "A real-time chat application with user authentication, online status, typing indicators, and file sharing. Supports group chats, private messaging, and message history with a clean, responsive UI.",
  //   technologies: [
  //     "React.js",
  //     "Socket.io",
  //     "Node.js",
  //     "MongoDB",
  //     "JWT",
  //     "Tailwind CSS",
  //     "Cloudinary"
  //   ],
  //   links: [
  //     {
  //       type: "Demo",
  //       href: "https://chat-app-demo-pv.vercel.app",
  //       icon: <Icons.globe className="size-3" />,
  //     },
  //     {
  //       type: "GitHub",
  //       href: "https://github.com/pankaj912978/chat-application",
  //       icon: <Icons.github className="size-3" />,
  //     }
  //   ],
  //   image: "/projects/chat-app.png",
  //   video: "",
  // }
],
  certifications: [
  {
    title: "Full Stack Web Development 2.0",
    issuer: "Physics Wallah (PW Skills)",
    date: "August 2024",
    credentialId: "25e3858b-4824-4093-8f6e-063c4fe5b517",
    url: "https://drive.google.com/file/d/1cI--xq4WYC2Z7oSkOxLMk19bMcd7AVIa/view?usp=sharing",
    description: "Successfully completed comprehensive full-stack web development program covering modern web technologies including MERN stack, REST APIs, authentication, and deployment strategies.",
    skills: [
      "React.js", "Node.js", "Express.js", "MongoDB", "REST APIs",
      "JWT Authentication", "Redux", "Tailwind CSS", "Git & GitHub",
      "Deployment", "CI/CD Concepts"
    ],
    status: "completed",
    type: "professional",
    duration: "3+ months",
    verified: true,
    badgeColor: "bg-blue-500/10 border-blue-500/20"
  },


  {
    title: "C, C++ & Data Structures and Algorithms",
    issuer: "iNeuron Intelligence Pvt. Ltd.",
    date: "2022",
    credentialId: "DSA-iN-2022",
    url: "#",
    description: "Comprehensive program covering programming fundamentals, advanced data structures, algorithms, and competitive programming concepts.",
    skills: [
      "C Programming", "C++", "Data Structures", "Algorithms",
      "Time Complexity", "Space Complexity", "Problem Solving",
      "Competitive Programming"
    ],
    status: "completed",
    type: "professional",
    duration: "4+ months",
    verified: true,
    badgeColor: "bg-orange-500/10 border-orange-500/20"
  },
  {
    title: "Data Science Fundamentals",
    issuer: "PW Skills",
    date: "2024",
    credentialId: "DS-PW-2024",
    url: "#",
    description: "Currently learning data science fundamentals including statistics, data analysis, machine learning concepts, and Python programming for data applications.",
    skills: [
      "Python", "Statistics", "Data Analysis", "Machine Learning",
      "Pandas", "NumPy", "Data Visualization", "EDA"
    ],
    status: "ongoing",
    type: "professional",
    duration: "Ongoing",
    progress: 60,
    verified: false,
    badgeColor: "bg-yellow-500/10 border-yellow-500/20"
  },
    {
    title: "Full Stack Development Webinar",
    issuer: "Shri Balaji Infotech",
    date: "January 2023",
    credentialId: "WS/5022/45",
    url: "https://drive.google.com/file/d/1vNzkzF4tby5ixDrfRpkg-UUyildg7Bq-/view?usp=sharing",
    description: "Participated in industry webinar exploring full-stack development trends, tools, and career opportunities in web development.",
    skills: [
      "Industry Trends", "Development Tools", "Career Guidance",
      "Technology Stack Overview"
    ],
    status: "completed",
    type: "webinar",
    duration: "1 day",
    verified: true,
    badgeColor: "bg-purple-500/10 border-purple-500/20"
  },
    {
    title: "Java Software Development Workshop",
    issuer: "Analyze Infotech",
    date: "December 2022",
    credentialId: "WS-Java-Dec2022",
    url: "https://drive.google.com/file/d/1WrQAxxx6piENkv6qz9ZVc1qGLJX5ZrZ9/view?usp=sharing",
    description: "Completed 5-day intensive hands-on workshop focused on Java programming fundamentals, object-oriented concepts, and practical software development exercises.",
    skills: [
      "Java", "Object-Oriented Programming", "Software Development Lifecycle",
      "Debugging", "Problem Solving", "Basic Algorithms"
    ],
    status: "completed",
    type: "workshop",
    duration: "5 days",
    verified: true,
    badgeColor: "bg-green-500/10 border-green-500/20"
  },
],
} as const;
