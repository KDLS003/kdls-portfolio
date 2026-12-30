// Everything on the page that is likely to change lives in this file.

export const site = {
  url: 'https://kdls-portfolio.vercel.app',
  email: 'kennethsantos003@gmail.com',
  resume: '/resume/Kenneth-David-L-Santos-Resume.pdf',
  github: 'https://github.com/KDLS003',
  linkedin: 'https://linkedin.com/in/kenneth-santos-26727a211/',
  credly: 'https://www.credly.com/users/kenneth-david-santos',
}

// The projects shown in large type. The rest are named in a sentence in page.tsx.
export const leadProjects = [
  {
    name: 'Device activity monitoring',
    summary:
      'The largest system I’ve built. It lets an organization monitor its Windows computers through an installed agent and a web dashboard, and it is now in a small pilot. The monitoring is visible to the people using the computers, not hidden.',
  },
  {
    name: 'USB forensic tool',
    summary:
      'A USB tool I built for authorized security investigations. It collects forensic evidence from Windows computers. I’ve trained people to use it, and it has been tested with government stakeholders.',
  },
  {
    name: 'Candidate research platform',
    summary: 'Built to organize public information for background research in hiring.',
  },
]

export type Tool = {
  name: string
  summary: string
  href: string
  image: string
  width: number
  height: number
  alt: string
}

export const tools: Tool[] = [
  {
    name: 'WiFi Sentinel',
    summary: 'Tests wireless security in authorized labs.',
    href: 'https://github.com/KDLS003/Wifi_Sentinel',
    image: '/images/wifi-sentinel.webp',
    width: 962,
    height: 614,
    alt: 'WiFi Sentinel main menu in a terminal',
  },
  {
    name: 'cryptoToolkit',
    summary:
      'Encryption, digital signatures and a password manager, with a mode that teaches each step.',
    href: 'https://github.com/KDLS003/cryptoToolkit',
    image: '/images/crypto-toolkit.webp',
    width: 748,
    height: 520,
    alt: 'cryptoToolkit main menu listing its encryption features',
  },
  {
    name: 'ByteBurrow',
    summary: 'Shows how files can be encrypted and hidden inside images and PDFs.',
    href: 'https://github.com/KDLS003/ByteBurrow',
    image: '/images/byteburrow.webp',
    width: 1082,
    height: 458,
    alt: 'ByteBurrow main menu with an educational use notice',
  },
]

export type Milestone = {
  name: string
  when: string
  /** YYYY-MM-DD */
  start: string
  /** Leave out for certificates. Use 'present' for current work. */
  end?: string
  badge?: string
}

// Keep these in date order.
export const milestones: Milestone[] = [
  {
    name: 'CompTIA IT Fundamentals+',
    when: 'May 2023',
    start: '2023-05-30',
    badge: '36adc4b9-65c8-4355-9998-b9ef00f8219a',
  },
  {
    name: 'Officer, Cyber Security Intelligence Alliance',
    when: 'Jun 2024 to Mar 2025',
    start: '2024-06-01',
    end: '2025-04-01',
  },
  {
    name: 'Cisco CCNA: Enterprise Networking course',
    when: 'Aug 2025',
    start: '2025-08-12',
    badge: 'c3abddc5-2676-415a-9869-03068e42a2e6',
  },
  {
    name: 'Cisco Certificate in Ethical Hacking',
    when: 'Aug 2025',
    start: '2025-08-22',
    badge: '0d215f80-e5e7-456a-b72b-c09fc9be56a9',
  },
  {
    name: 'AWS Academy Cloud Security Builder course',
    when: 'Oct 2025',
    start: '2025-10-24',
    badge: '3fb22e79-610f-4231-916d-3f895efcb327',
  },
  {
    name: 'IT Infrastructure Intern, Adventus',
    when: 'Dec 2025 to Mar 2026',
    start: '2025-12-01',
    end: '2026-04-01',
  },
  {
    name: 'Fortinet Certified Fundamentals Cybersecurity',
    when: 'Feb 2026',
    start: '2026-02-27',
    badge: '24e3ffaf-25d9-46c4-b91e-1bf4c71c7ebf',
  },
  {
    name: 'Cybersecurity Researcher, contract',
    when: 'Mar 2026 to present',
    start: '2026-03-01',
    end: 'present',
  },
  {
    name: 'Fortinet Certified Associate Cybersecurity',
    when: 'Mar 2026',
    start: '2026-03-12',
    badge: '488dbcdd-4d7c-4112-b77f-b38027c6c297',
  },
  {
    name: 'Graduated, BS in Cyber Security',
    when: 'Apr 2026',
    start: '2026-04-15',
    end: '2026-04-28',
  },
]

export const details = [
  {
    title: 'Cybersecurity research, contract',
    text: 'I build and demonstrate forensic collection tools and train the people who use them, for a private client under NDA.',
  },
  {
    title: 'Adventus IT Services, Makati',
    text: 'As an infrastructure intern I prepared Action1 and KnowBe4 reports, helped plan and test a small VLAN lab, and observed a CrowdStrike Falcon rollout.',
  },
  {
    title: 'Cyber Security Intelligence Alliance',
    text: 'As an officer I coordinated workshops for students and designed Capture the Flag challenges.',
  },
  {
    title: 'Tools I’ve worked with',
    text: 'Wireshark, Nmap, Nessus, Burp Suite, Metasploit, FortiGate, PowerShell, C#, Python, TypeScript, Linux and Git.',
  },
]
