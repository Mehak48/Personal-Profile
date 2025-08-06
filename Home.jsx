import React from "react";
 function Home() {
  return (
    <div className="p-6 space-y-8 max-w-4xl mx-auto">
      <section>
        <h1 className="text-4xl font-bold">Hi, I’m Mehak 👋</h1>
        <p className="mt-2 text-lg">
          A passionate and purpose-driven tech enthusiast with a focus on futuristic innovation. From AI to Web development and blockchain, I aim to create intelligent solutions that transform lives and solve real-world challenges. My ambition is to become a leading innovator in emerging technologies.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">🎓 Background</h2>
        <ul className="list-disc ml-6 mt-2">
          <li>Bachelor of Science in Information Technology – Rawalpindi Women University (2023–2027), CGPA: 3.69</li>
          <li>FSC Pre-Engineering – Govt College for Women, Chakwal (2020–2022)</li>
          <li>Matriculation – Islamia Public Higher Secondary School, Chakwal</li>
        </ul>
        <p className="mt-4 font-semibold">Key Certifications:</p>
        <ul className="list-disc ml-6">
          <li>Google Cybersecurity Certificate (In Progress)</li>
          <li>Python (University/YouTube)</li>
          <li>Web Development (NAVTTC)</li>
          <li>Blockchain Developer Certification (NAVTTC)</li>
          <li>AI (University Course)</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">💡 Projects</h2>
        <div className="mt-2 space-y-4">
          <div>
            <h3 className="text-xl font-bold">Crowdfunding DApp with Admin Controls</h3>
            <p><strong>Role:</strong> Smart Contract Developer</p>
            <p><strong>Tech:</strong> Solidity, Web3.js, React</p>
            <p><strong>Outcome:</strong> A secure decentralized app for campaign creation, donation management, and administrative oversight.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold">User Registration + Loyalty System (IoT Integrated)</h3>
            <p><strong>Role:</strong> Full-Stack Developer</p>
            <p><strong>Tech:</strong> HTML/CSS, JavaScript, Solidity, Mongoose</p>
            <p><strong>Outcome:</strong> Blockchain-powered identity management with point-based loyalty rewards.</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">🛠 Skills</h2>
        <div className="grid grid-cols-2 gap-4 mt-2">
          <div>
            <h4 className="font-bold">Technical</h4>
            <ul className="list-disc ml-5">
              <li>C++, Python, Solidity, JavaScript, HTML/CSS, C#</li>
              <li>React.js, MongoDB, SQL, Node.js</li>
              <li>OpenCV, DeepFace, NumPy, Pandas</li>
              <li>Ethereum, Web3.js, Smart Contracts</li>
              <li>Visual Studio</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold">Soft Skills</h4>
            <ul className="list-disc ml-5">
              <li>Strategic Thinking</li>
              <li>Problem Solving</li>
              <li>Team Leadership</li>
              <li>Communication</li>
              <li>Time Management</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">💼 Experience</h2>
        <div className="mt-2">
          <h3 className="text-xl font-bold">Mifra Enterprises (Family Business)</h3>
          <p><strong>Role:</strong> Full-time Tech Consultant & Developer</p>
          <p><strong>Duration:</strong> 2023 – Present</p>
          <ul className="list-disc ml-6">
            <li>Handled software-based solutions for service digitization</li>
            <li>Developed presentations and documentation for UNGM/UNICEF registration</li>
            <li>Guided adoption of digital business processes and automation tools</li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">📬 Contact</h2>
        <p>Email: <a href="mailto:mehakjutt9mb@gmail.com" className="text-blue-600">mehakjutt9mb@gmail.com</a></p>
        <p>Phone: +92-3005410248</p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/mehak-mehak-3667a2358" target="_blank" className="text-blue-600">linkedin.com/in/mehak-mehak-3667a2358</a></p>
        <p>GitHub: <a href="https://github.com/Mehak48" target="_blank" className="text-blue-600">github.com/Mehak48</a></p>
      </section>
    </div>
  );
}
export default Home;