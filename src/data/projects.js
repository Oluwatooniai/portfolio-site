export const founder = {
  name: 'Oluwatoni Odelola',
  role: 'Digital product entrepreneur, Shammah Integrated Services',
  bio: 'Based in Lagos, Nigeria. Oluwatoni is the founder of Shammah Integrated Services, holds a First-Class degree in Microbiology, and has over five years of experience as a digital product entrepreneur. He is currently a medical student, and also founded PEMI, an initiative on preventive and emergency healthcare in Nigeria.',
  tagline: 'I enjoy building technology that solves day-to-day problems and makes useful things more accessible. My work has ranged from AI study tools and tutoring platforms to safety solutions, and I\'m always open to building something new.',
}

export const projects = [
  {
    id: 'medlyt',
    name: 'Medlyt',
    accent: '#0e6b5c',
    category: 'AI study companion for medical students',
    pitch: 'Turns your medical school notes into summaries, flashcards, and exam style questions.',
    summary:
      'Medical students spend hours converting lecture notes into something they can actually study from, then more hours guessing what the exam will ask. Medlyt takes the notes you already have and turns them into structured summaries, flashcards, and practice questions written in the same style as USMLE and PLAB exams. It also lets you read your own PDFs and slides with on demand explanations and run simulated patient encounters, so you are studying the way exams are actually written, not just reviewing raw notes.',
    liveLink: 'https://medlyt-ai-medlyt.vercel.app',
    screens: [
      'Hero landing page',
      'Feature grid',
      'Closing CTA section',
      'Sign up screen',
      'Home dashboard',
      'Practice tab',
      'New assessment flow',
    ],
  },
  {
    id: 'cent',
    name: 'CENT',
    accent: '#b7791f',
    category: 'Platform connecting students, parents, and tutors across Nigeria',
    pitch: 'One platform for tutor discovery, booking, escrow payment, and messaging in Nigeria.',
    summary:
      'Parents and students in Nigeria juggle WhatsApp groups, cash payments, and word of mouth just to find a decent tutor, and tutors have no easy way to get discovered or get paid safely. CENT puts the whole booking journey, tutor discovery, verified credentials, scheduling, secure escrow payment, and messaging, into one platform, covering everything from primary school through postgraduate level, exam prep, languages, and tech skills.',
    liveLink: 'https://cent-cent-dun.vercel.app',
    screens: [
      'Login screen',
      'Tutor dashboard',
      'Job board screen',
      'Wallet/Earnings screen',
      'Get verified screen',
    ],
  },
  {
    id: 'p91',
    name: 'P91',
    accent: '#b23b3b',
    category: 'Personal safety app with SOS alerts and live location sharing',
    pitch: 'One tap SOS with live location sharing, journey tracking, and real time hospital finder.',
    summary:
      'When something goes wrong, people waste critical minutes figuring out who to call and where the nearest hospital even is. P91 lets you trigger an SOS with live location sharing to trusted contacts by pressing and holding for three seconds, tracks your journey so someone knows if you go off route, and shows real time hospital capacity nearby so you are not guessing where to go in an emergency.',
    liveLink: 'https://p91-shammah10.vercel.app',
    screens: ['Home screen', 'Nearest hospitals screen'],
  },
  {
    id: 'truescholar',
    name: 'TrueScholar',
    accent: '#42388f',
    category: 'Academic writing platform with a Socratic AI coach',
    pitch: 'A Socratic AI coach that helps students think through their argument, not write it for them.',
    summary:
      'Most AI writing tools just write the essay for the student, which defeats the point of the assignment and gets flagged for originality anyway. TrueScholar instead coaches students through the actual thinking: a Socratic AI that asks questions instead of giving answers, a visual argument map to structure the case being built, an originality checker that flags patterns for human review rather than passing judgment, and citation tools, so the ideas that end up on the page stay the student\'s own.',
    liveLink: 'https://truescholar-web.vercel.app',
    screens: [
      'Public landing page',
      'Dashboard',
      'Project overview screen',
      'Full project tool sidebar',
      'Academic integrity centre screen',
    ],
  },
]
