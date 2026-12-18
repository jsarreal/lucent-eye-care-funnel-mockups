// One source for copy, images and the temporary quiz. All three variations read from here.
// Rules for this client (from the roadmap): no discount wording, no package prices on
// public pages, never promise a cure, never diagnose, real photos only, reviews stay
// placeholders until the client's college allows them in advertising.
module.exports = {
  clinic: {
    name: 'Lucent Family Eye Care',
    doctor: 'Dr. Linda Yee',
    role: 'Optometrist',
    area: 'Marpole, Vancouver',
    address: '612 West 58th Avenue, Vancouver, BC V5X 1V5',
    phone: '604-777-7579',
    tel: '+16047777579',
    hours: [['Monday to Friday', '10 am to 6 pm'], ['Saturday', '9 am to 5 pm'], ['Sunday', 'Closed']],
    langs: 'English, Cantonese, Mandarin and Korean',
  },
  img: {
    logo: { src: '../assets/lucent-logo.png', w: 900, h: 318, alt: 'Lucent Family Eye Care' },
    doctor: { src: '../assets/dr-yee-portrait.jpg', w: 1000, h: 1500, alt: 'Dr. Linda Yee in her exam room at Lucent Family Eye Care' },
    exam: { src: '../assets/exam-room.jpg', w: 1600, h: 1041, alt: 'An exam room at Lucent Family Eye Care' },
    diag: { src: '../assets/diagnostic-room.jpg', w: 1600, h: 910, alt: 'Imaging equipment at Lucent Family Eye Care' },
    store: { src: '../assets/storefront.jpg', w: 1600, h: 1068, alt: 'The Lucent Family Eye Care storefront in Marpole' },
    interior: { src: '../assets/clinic-interior.jpg', w: 1600, h: 1068, alt: 'Inside Lucent Family Eye Care' },
  },
  hero: {
    pre: 'Dry eyes that drops have not fixed?',
    h1: 'Find your next step for dry eyes in 60 seconds.',
    sub: 'Answer 7 quick questions from Dr. Linda Yee and see your result right away. No email needed to see it.',
    cta: 'Start the Dry Eye Check',
    trust: 'Doctor-led care in Marpole, Vancouver',
    terms: 'Free. About 60 seconds. For education only, not a diagnosis.',
  },
  problem: {
    h: 'More drops is not a plan.',
    p1: 'Burning, grit, blur that clears when you blink, eyes that water for no reason. If you have lived with dry eyes for a while, you have probably been told the same three things: use more drops, try warm compresses, take omega-3s.',
    p2: 'Most dry eye starts with the small oil glands in your eyelids, not with a lack of tears. So the first step is finding out what is going on with yours. The Dry Eye Check is the quick way to see where you stand and what to do next.',
  },
  steps: [
    ['Answer 7 questions', 'What you notice, how long it has been going on, what you have tried and where you live.'],
    ['See your result right away', 'It shows on screen as soon as you finish. No form to fill in first.'],
    ['Choose how to start', 'Reserve a Dry Eye Assessment with Dr. Yee, or start at home with dry eye products.'],
  ],
  get: [
    ['Your result, on screen', 'A plain-language read of your answers and a suggested next step.'],
    ['A next step that fits where you live', 'An in-clinic assessment if you are nearby, at-home products if you are not.'],
    ['Bonus: the Dry Eye Relief Kit', 'Dr. Yee\'s guide to daily habits, drops and what in-office care can do. Emailed if you want a copy.'],
  ],
  meet: {
    h: 'The doctor who assesses you is the doctor who treats you.',
    p: 'Dr. Linda Yee performs dry eye care herself: imaging of the oil glands in your eyelids, radiofrequency, intense pulsed light and gland expression. You see what she sees, and she explains it in plain language.',
    facts: [['Who you see', 'Dr. Yee, at every step'], ['Where', 'Marpole, Vancouver'], ['Languages', 'English, Cantonese, Mandarin, Korean']],
  },
  assess: {
    h: 'See it before you decide.',
    p: 'If your result points to an in-person visit, this is what a Dry Eye Assessment looks like.',
    steps: [
      ['See', 'Dr. Yee photographs the oil glands in your eyelids and shows you the images on screen.'],
      ['Plan', 'She explains what she sees and the plan she would recommend for you.'],
      ['Compare', 'You look at your options side by side, in clinic and at home, and decide in your own time.'],
    ],
  },
  promise: {
    h: 'No pressure, and nothing hidden.',
    items: [
      'The Dry Eye Check is free and shows your result without asking for your email.',
      'A Dry Eye Assessment is reserved with a fee equal to our adult eye exam fee. It is credited toward any package you choose.',
      'You can reschedule at no charge with 48 hours\' notice.',
    ],
  },
  faq: [
    ['Is the Dry Eye Check a diagnosis?', 'No. It is an educational check based on your answers. Only an eye exam can tell you what is causing your symptoms.'],
    ['Do I have to give my email?', 'No. Your result shows on screen as soon as you finish. If you want a copy and the Dry Eye Relief Kit, you can ask for it by email afterwards.'],
    ['What happens after I get my result?', 'You choose. If you live nearby, you can reserve a Dry Eye Assessment with Dr. Yee. If you would like to start at home, or you live outside Vancouver, you will see at-home dry eye products from our online shop.'],
    ['Is there a cost?', 'The Dry Eye Check is free. A Dry Eye Assessment is reserved with a fee equal to our adult eye exam fee, and that fee is credited toward any package you choose.'],
    ['What if I have eye pain or a sudden change in my vision?', 'Please do not wait for a quiz result. Call the clinic at 604-777-7579, or go to your nearest emergency department if it is severe or after hours.'],
    ['Will this work for me?', 'Dry eye has more than one cause, and results vary from person to person. That is why the first step is finding out what is going on with your eyes.'],
  ],
  final: {
    h: 'Find out where you stand.',
    p: 'Seven questions, about a minute, and your result is on screen straight away.',
  },
  quiz: {
    title: 'The 60-second Dry Eye Check',
    questions: [
      { id: 'symptoms', type: 'multi', q: 'Which of these do you notice most days?', hint: 'Choose all that fit.', options: [
        ['burning', 'Burning or stinging'], ['gritty', 'A gritty, sandy feeling'], ['watery', 'Watery eyes'],
        ['blurry', 'Blurry vision that clears when I blink'], ['tired', 'Tired eyes after screens'],
        ['red', 'Redness'], ['lenses', 'Trouble wearing contact lenses']] },
      { id: 'urgent', type: 'single', q: 'Right now, do you have eye pain or a sudden change in your vision?', hint: '', options: [
        ['no', 'No'], ['yes', 'Yes']] },
      { id: 'duration', type: 'single', q: 'How long have your eyes felt this way?', hint: '', options: [
        ['weeks', 'A few weeks'], ['months', 'A few months'], ['year', 'More than a year'], ['years', 'Many years']] },
      { id: 'impact', type: 'single', q: 'How often does it get in the way of your day?', hint: '', options: [
        ['rarely', 'Rarely'], ['some', 'Some days'], ['most', 'Most days'], ['every', 'Every day']] },
      { id: 'tried', type: 'multi', q: 'What have you tried so far?', hint: 'Choose all that fit.', options: [
        ['drops', 'Eye drops'], ['compress', 'Warm compresses'], ['omega', 'Omega-3s'],
        ['rx', 'Prescription drops'], ['none', 'Nothing yet']] },
      { id: 'where', type: 'single', q: 'Where do you live?', hint: '', options: [
        ['van', 'Vancouver'], ['metro', 'Elsewhere in Metro Vancouver'], ['bc', 'Elsewhere in BC'], ['away', 'Outside BC']] },
      { id: 'start', type: 'single', q: 'How would you like to start?', hint: '', options: [
        ['clinic', 'See Dr. Yee in person'], ['home', 'Start at home with products'], ['unsure', 'I am not sure yet']] },
    ],
    results: {
      urgent: {
        h: 'Please have this looked at promptly.',
        p: 'Eye pain or a sudden change in vision should be checked by an eye care professional soon, not by a quiz. Call the clinic at 604-777-7579. If it is severe or after hours, go to your nearest emergency department.',
      },
      assess: {
        h: 'A Dry Eye Assessment looks like a good next step.',
        p: 'When symptoms keep coming back after drops and compresses, it helps to find out what is behind them. At a Dry Eye Assessment, Dr. Yee photographs the oil glands in your eyelids, shows you what she sees and walks you through your options. See it before you decide.',
        note: 'A plan to ask about at your visit: Comprehensive Dry Eye Relief.',
        cta: 'Reserve my Dry Eye Assessment',
        draft: 'Draft: the booking page is built once a design is chosen.',
      },
      homeLocal: {
        h: 'Start at home, and come in when you are ready.',
        p: 'A simple daily routine with the right products is a sensible place to begin. Since you are nearby, a Dry Eye Assessment with Dr. Yee is there whenever you want to see what is going on with your eyes.',
        cta: 'See at-home dry eye products',
        draft: 'Draft: links to the product bundles in the online shop once those are set up.',
      },
      homeAway: {
        h: 'Start at home, wherever you live.',
        p: 'You do not need to be in Vancouver to look after dry eyes. A simple daily routine with the right products is a good start, and we can ship them to you. Please also see an eye care professional near you.',
        cta: 'See at-home dry eye products',
        draft: 'Draft: links to the product bundles in the online shop once those are set up.',
      },
    },
    kit: {
      h: 'Want a copy, plus the Dry Eye Relief Kit?',
      p: 'We will email your result and Dr. Yee\'s guide.',
      cta: 'Email me my copy',
      ok: 'Thanks. Your copy and the Dry Eye Relief Kit are on the way.',
      consent: 'By asking for a copy you agree to receive this email from Lucent Family Eye Care. You can unsubscribe at any time.',
    },
  },
};
