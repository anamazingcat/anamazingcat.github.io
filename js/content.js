// ALL portfolio text lives here. Edit this file; both the game and the classic pages use it.
// - text/description can be one string, or a list of strings: in the game every entry becomes its own "* line".
// - video is an optional YouTube link; the project image on the classic Projects page opens it.
const CONTENT = {
  name: "Mirrahim Mirvalishli",
  tagline: "Currently student at ADA University",
  github: "https://github.com/anamazingcat/anamazingcat.github.io",
  photo: "assets/profile.jpeg",
  intro: [
    "Im Mirrahim, a first-year Computer Science student at ADA University.",
    "I spent 3 years in competitive programming and won a few medals along the way (RFO silver, bronze, silver).",
  ],
  about: [
    "Howdy",
    "Im Mirrahim",
    "I have nearly 3 years of experience in competitive programming",
    "Currently trying to learn new things and improve myself"
  ],
  education: [
    { label: "147 THL", text: "From 2019 to 2026, graduated with 4.6/5 GPA (and without a kneecap)" },
    { label: "ADA University", text: "Computer Science, First year student(2026)" },
    { label: "Achievements", text: ["RFO 2024 Silver", "RFO 2025 Bronze", "RFO 2026 Silver", "ICPC 1/4 honorable"] }
  ],
  skills: [
    { label: "Languages", text: "Golang, Java, Python, C/CPP, Javascript/Typescript, Bash" },
    { label: "Tools", text: "Linux(fedora), Git, Docker/Podman, Nginx, Github actions" }
  ],
  projects: [
    { title: "Project 1: Logic Gates", description: "We, team 67, constructed AND, OR, XOR and NAND logic gates using transistors", image: "assets/project1.png", video: "https://youtu.be/oM-l50DjiqM" },
    { title: "Project 2: Hour of Code", description: "We run Hour of Ai(previously known as Hour of Code) with a community that needed our support", image: "assets/project2.png", video: "https://www.youtube.com/watch?v=7chQTFIW7uo" },
    { title: "Project 3: Robotics", description: "We constructed a line follower robot to solve both a simple rectangular and a complex path", image: "assets/project3.png", video: "https://youtu.be/6qbm_fv7yvg" }
  ]
};