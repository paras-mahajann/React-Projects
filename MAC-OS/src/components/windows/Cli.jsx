import React from 'react'
import MacWindows from './MacWindows'
import Terminal from 'react-console-emulator'
import '/cli.scss'

const Cli = ({windowName,setWindowState}) => {

  const projectDetails = {
    attendance: 'Advanced Attendance System using Face Recognition (OpenCV + ML). Separate subject-wise records and daily validation.',
    pentest: 'Pentesting Toolkit in Python with network scanning, web security testing, MITM, Android pentesting, and GUI support.',
    material: 'AI Material Detection & Measurement System (Salt, Sugar, Turmeric) using CNN with volume & weight estimation.',
    bolt: 'Project Bolt - E-commerce Web App built with React, TypeScript, Vite, and Tailwind CSS.',
    drone: 'Drone Surveillance System with AI-powered monitoring and threat detection concept.',
    stock: 'AI Stock Market Analysis & Trading Application for prediction and profit evaluation.'
  }

  const commands = {
    banner: {
      description: 'Show banner.',
      usage: 'banner',
      fn: () => `
██████╗  █████╗ ██████╗  █████╗ ███████╗
██╔══██╗██╔══██╗██╔══██╗██╔══██╗██╔════╝
██████╔╝███████║██████╔╝███████║███████╗
██╔═══╝ ██╔══██║██╔══██╗██╔══██║╚════██║
██║     ██║  ██║██║  ██║██║  ██║███████║

Paras Mahajan Portfolio CLI
`
    },

    about: {
      description: 'Portfolio introduction.',
      usage: 'about',
      fn: () =>
        'Hi, I am Paras Mahajan, a Computer Science student and developer focused on AI, Web Development, and System-level projects like C++ networking and cybersecurity tools.'
    },

    skills: {
      description: 'List technical skills.',
      usage: 'skills',
      fn: () =>
        'C++, Python, React, JavaScript, TypeScript, HTML, CSS/SCSS, Flask, OpenCV, TensorFlow, MySQL, Git, Linux, Networking, Cybersecurity, Machine Learning'
    },

    projects: {
      description: 'List best projects.',
      usage: 'projects | projects --detail <name>',
      fn: (...args) => {
        if (args[0] === '--detail') {
          return projectDetails[args[1]] || 'Project not found. Use: attendance | pentest | material | bolt | drone | stock'
        }

        return [
          'Best Projects:',
          '1) attendance  - Advanced Attendance System',
          '2) pentest     - Pentesting Toolkit',
          '3) material    - AI Material Detection System',
          '4) bolt        - Project Bolt (E-commerce)',
          '5) drone       - Drone Surveillance System',
          '6) stock       - AI Stock Market Trading App',
          '',
          'Tip: projects --detail <projectName>'
        ].join('\n')
      }
    },

    experience: {
      description: 'Experience summary.',
      usage: 'experience',
      fn: () =>
        'Built multiple academic and self-driven projects in AI, cybersecurity, and full-stack web development with real-world problem focus.'
    },

    education: {
      description: 'Education details.',
      usage: 'education',
      fn: () =>
        'B.Tech in Computer Science (2nd Year) - R.C. Patel Institute of Technology'
    },

    ctf: {
      description: 'CTF & ethical hacking focus.',
      usage: 'ctf',
      fn: () =>
        'Currently learning Capture The Flag (CTF), ethical hacking, networking, web security, and exploit development.'
    },

    contact: {
      description: 'Contact info.',
      usage: 'contact',
      fn: () =>
        'Location: India | Open to internships, projects, and full-time roles'
    },

    resume: {
      description: 'Resume status.',
      usage: 'resume',
      fn: () =>
        'Resume: Available (can be shared on request)'
    },

    whoami: {
      description: 'User identity.',
      usage: 'whoami',
      fn: () => 'parasmahajan'
    },

    date: {
      description: 'Show current date & time.',
      usage: 'date',
      fn: () => new Date().toString()
    },
    echo: {
      description: 'Echo input.',
      usage: 'echo <text>',
      fn: (...args) => args.join(' ')
    },
    // aliases
    me: {
      fn: () => commands.about.fn()
    },
    ls: {
      fn: () => commands.projects.fn()
    },
    cls: {
      fn: () => commands.clear.fn()
    }
  }

  const welcomeMessage = [
    'Welcome to Paras Mahajan Portfolio CLI.',
    'Type "banner" to view intro.',
    'Type "help" to see all commands.'
  ].join('\n')

  return (
    <MacWindows windowName={windowName} setWindowState={setWindowState}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={welcomeMessage}
          promptLabel={'parasmahajan:~$'}
          promptLabelStyle={{ color: '#59f52de5' }}
        />
      </div>
    </MacWindows>
  )
}

export default Cli