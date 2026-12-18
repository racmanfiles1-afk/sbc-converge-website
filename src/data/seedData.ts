import type {
  Announcement,
  ChurchEvent,
  DailyVerse,
  Devotional,
  GalleryCategory,
  GalleryPhoto,
  Ministry,
  RegularActivity,
  Sermon,
  SiteSettings,
  SocMedTeam,
} from '../types';

export const CHURCH_LOGO_PATH = '/assets/aistudio/LOGO_9a57126b.jpg';
export const CHURCH_HERO_PATH = '/assets/aistudio/FRONT_PAGE_9aabe353.png';

export const BOOTSTRAP_ADMIN_EMAIL = 'racmanfiles1@gmail.com';

export const CHURCH_MAP_QUERY = 'SBC Converge, Baribag, Bibincahan, Sorsogon City, Philippines';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  churchName: 'SBC CONVERGE',
  tagline: 'COMMITTED TO LOVE, EMPOWERED TO MAKE AN IMPACT.',
  headline: 'Welcome to SBC CONVERGE',
  subheadline:
    'A Community of Believers, United in Love and Empowered to Make an Impact.',
  logoUrl: CHURCH_LOGO_PATH,
  heroImageUrl: CHURCH_HERO_PATH,
  featuredVideoUrl: 'https://www.facebook.com/share/v/1HXsAkhxMh/',
  featuredVideoTitle: 'Sunday Worship Service',
  featuredVideoDate: 'Latest Recording',
  pastorName: 'Pastor Arnel Marianito',
  pastorTitle: 'Lead Pastor',
  pastorBio: '',
  pastorPhotoUrl: '/assets/aistudio/pastor_arnel_36cf55a6.jpg',
  pastorFacebookUrl: 'https://www.facebook.com/arnel.a.marianito',
  countdownTitle: 'Upcoming Special Gathering',
  countdownSubtitle: 'December 20, 2026 · 8:30 AM Philippine Time · SBC CONVERGE',
  countdownTargetIso: '2026-12-20T08:30:00+08:00',
  countdownCompletedMessage:
    'This gathering has arrived. Thank you for worshipping and celebrating with the SBC CONVERGE family!',
  countdownEnabled: true,
  defaultTheme: 'light',
  musicEnabled: true,
  musicTitle: 'Way Maker — Instrumental',
  musicYoutubeUrl: 'https://www.youtube.com/watch?v=Qo9Pk0p-HOI',
  locationText: 'Baribag, Bibincahan, Sorsogon City, Philippines',
  contactEmail: '',
  contactPhone: '',
  facebookUrl: 'https://www.facebook.com/arnel.a.marianito',
  theConvergenceUrl: 'https://www.facebook.com/profile.php?id=100077744858916',
  igniteWorshipUrl: 'https://www.facebook.com/SorsogonBaptistChurchConvergeIgniteWoship',
  ktopiaUrl: 'https://www.facebook.com/KTopiaKidsNet',
  seeded: false,
};

export const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-2026-12-pnle-christine',
    title: 'PNLE Passer: Christine D. Lerios, RN (Ate Keul)',
    category: 'Licensure & Exams',
    dateLabel: 'December 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-12-18',
    facebookUrl: 'https://www.facebook.com/share/p/1A9zh6vw8y/',
    imageUrl: '/assets/aistudio/christine_rn_a5e2eb45.jpg',
    scriptureRef: '',
    scriptureText: '',
    published: true,
    isDefault: true,
    caption: `To God be all the glory as we celebrate this incredible milestone in the life of 𝗖𝗵𝗿𝗶𝘀𝘁𝗶𝗻𝗲 𝗗. 𝗟𝗲𝗿𝗶𝗼𝘀, 𝗥𝗡 (Ate Keul)! Watching you transition from a servant leader in our church ministry into a fully 𝑳𝒊𝒄𝒆𝒏𝒔𝒆𝒅 𝑹𝒆𝒈𝒊𝒔𝒕𝒆𝒓𝒆𝒅 𝑵𝒖𝒓𝒔𝒆 is a powerful testament to God’s faithfulness and the beautiful purpose He has over your life. 🙌🏻🔥

Every prayer you prayed, every late-night study session you surrendered to Him, and every step of faith you took during your PNLE preparation has blossomed into this magnificent calling. ✨ This next season, remember that your profession is your platform; you are not just administering care, you are ministering the very love, peace, and hope of Jesus Christ to every patient you touch.

May you continue to walk in His wisdom, serving as His hands and feet to bring comfort, hope, and healing to every patient in your care. 🙏🏻❤️‍🩹

Once again, Congratulations, Ate Keul! 🙌🏻👩🏻‍⚕
𝗖𝗵𝗿𝗶𝘀𝘁𝗶𝗻𝗲 𝗗. 𝗟𝗲𝗿𝗶𝗼𝘀, 𝗥𝗡
𝑻𝒐 𝑮𝒐𝒅 𝒃𝒆 𝒂𝒍𝒍 𝒕𝒉𝒆 𝑮𝒍𝒐𝒓𝒚!`,
  },
  {
    id: 'ann-2026-12-anniversary',
    title: 'Wedding Anniversary: Madam Abegail and Sir Kevin',
    category: 'Celebration',
    dateLabel: 'December 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-12-17',
    facebookUrl: 'https://www.facebook.com/share/p/1EGjhgGq1f/',
    imageUrl: '/assets/aistudio/wedding_anniversary_a55aeb0c.jpg',
    scriptureRef: 'Mark 10:9',
    scriptureText: 'What God has joined together, let no one separate.',
    published: true,
    isDefault: true,
    caption: `Happy Wedding Anniversary, Madam Abegail and Sir Kevin! 🎉

We declare greater wisdom, deeper love, abundant blessings, and unwavering faith over your marriage. May your love for each other grow sweeter with every passing year, and may your union always bring a smile to God’s heart. Happy Anniversary to you both! 🌷

🌷 What God has joined together, let no one separate. — Mark 10:9

Love and prayers,
from your SBC Converge family`,
  },
  {
    id: 'ann-2026-12-cse-julius',
    title: 'Civil Service Examination Passer: Julius G. Doluntap',
    category: 'Licensure & Exams',
    dateLabel: 'December 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-12-16',
    facebookUrl: 'https://www.facebook.com/share/p/158atstSSDA/',
    imageUrl: '/assets/aistudio/julius_cse_8cfa8604.jpg',
    scriptureRef: 'Ecclesiastes 3:11',
    scriptureText: 'He has made everything beautiful in its time.',
    published: true,
    isDefault: true,
    caption: `The SBC Converge Family proudly congratulates:

Julius G. Doluntap
Former CDC Teacher and Youth Leader

For successfully PASSING the October 2026 Civil Service Examination – Professional Level!

Your hard work and perseverance have brought you to this remarkable milestone. May this achievement open new doors of opportunities and inspire others to pursue excellence while remaining faithful to God's purpose.

Soli Deo Gloria! 🙌🏻

"He has made everything beautiful in its time." — Ecclesiastes 3:11

Congratulations, Julius!
Your SBC Converge Family celebrates with you!`,
  },
  {
    id: 'ann-2026-12-cpa-kristine',
    title: 'CPA Licensure Examination Passer: Kristine Hitta',
    category: 'Licensure & Exams',
    dateLabel: 'December 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-12-14',
    facebookUrl: 'https://www.facebook.com/share/p/1A1e5C3KnY/',
    imageUrl: '/assets/aistudio/kristine_cpa_77b62ed5.jpg',
    scriptureRef: 'Ecclesiastes 3:11',
    scriptureText: 'He has made everything beautiful in its time.',
    published: true,
    isDefault: true,
    caption: `The SBC Converge Family proudly congratulates:

Kristine Hitta
Former CDC Participant

For successfully PASSING the October 2026 Certified Public Accountants (CPA) Licensure Examination!

May this achievement inspire others to pursue their dreams, trust God's perfect timing, and use their God-given talents to make a difference.

To God be all the glory! 🙌🏻

"He has made everything beautiful in its time." — Ecclesiastes 3:11

Congratulations, Kristine!
Your SBC Converge Family celebrates with you!`,
  },
  {
    id: 'ann-2026-12-let-carla',
    title: 'LET Passer: Carla Mae Duhapa',
    category: 'Licensure & Exams',
    dateLabel: 'December 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-12-12',
    facebookUrl: 'https://www.facebook.com/share/p/1EFWv6Dot9/',
    imageUrl: '/assets/aistudio/carla_mae_lpt_5fee3f86.jpg',
    scriptureRef: 'Ecclesiastes 3:11',
    scriptureText: 'He has made everything beautiful in its time.',
    published: true,
    isDefault: true,
    caption: `The SBC Converge Family proudly congratulates:

Carla Mae Duhapa
Former CDC Participant

For successfully PASSING the September 2026 Licensure Examination for Teachers (LET)!

Your success is not just a personal victory but an inspiration to the entire community. May you continue to use your gifts to inspire, teach, and make a difference in the lives of others.

To God be all the glory! 🙌🏻

"He has made everything beautiful in its time." — Ecclesiastes 3:11

Congratulations, Teacher Carla Mae!
Your SBC Converge Family celebrates with you!`,
  },
  {
    id: 'ann-2026-12-let-jessa',
    title: 'LET Passer: Ate Jessa Dulana',
    category: 'Licensure & Exams',
    dateLabel: 'December 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-12-10',
    facebookUrl: 'https://www.facebook.com/share/p/1EDkg3D8yh/',
    imageUrl: '/assets/aistudio/jessa_lpt_feec3243.jpg',
    scriptureRef: 'Proverbs 16:3',
    scriptureText: 'Commit your work to the Lord, and your plans will be established.',
    published: true,
    isDefault: true,
    caption: `Every late-night study session, months of preparation, and countless prayer built this exact moment. ❤

Congratulations, Ate Jessa Dulana, on passing the Licensure Examination for Teachers (LET)! 👩🏻‍🏫🙌🏻

Your hard work, patience, and determination have truly paid off. Through every challenge and tiring study session, you kept going and trusted God’s plan for you. We praise God for guiding you and giving you the strength to reach this milestone. May the Lord continue to lead you as you begin this new chapter and use your gifts to inspire, teach, and encourage your future students. 🙌🏻🔥

We’re so proud of you, Ate Jessa! May this be the first of many blessings and accomplishments ahead.

To God be the Highest Glory! ✨

"Commit your work to the Lord, and your plans will be established." — Proverbs 16:3`,
  },
  {
    id: 'ann-2026-12-bday-liezyl',
    title: 'Birthday Celebrant – Sister Liezyl',
    category: 'Birthday',
    dateLabel: 'November 29, 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-11-29',
    facebookUrl:
      'https://www.facebook.com/sbcconverge/posts/pfbid033biz2jHDyfFNS9E7ZcErhpqew5tpDZQVe2uRmsVXMgxmwthXfn4ggNoW9RShWwe4l',
    imageUrl: '/assets/aistudio/liezyl_bday_91e9e0b4.jpg',
    scriptureRef: 'Psalm 46:5',
    scriptureText:
      'God is within her, she will not fall; God will help her at break of day.',
    published: true,
    isDefault: true,
    caption: `Happiest birthday to the sweetest, hands-on, caring, kind, and supportive ate, leader, and mother of three now of four—sister Liezyl! 💗

Watching you gracefully balance leading our church family while nurturing and raising four wonderful children is truly inspiring. Your strength, patience, and unwavering devotion to God reflect His love in everything you do. Thank you for pouring into our lives with such a generous heart, even while managing a busy and beautiful household.

In every song sang, in every word spoken, indeed the Lord is within you. May He continue to bless you and your lovely family as you continue to stay in His presence.

"God is within her, she will not fall; God will help her at break of day."

Psalm 46:5

Once again, happy birthday sister Liezyl!`,
  },
  {
    id: 'ann-2026-11-bday-angelica',
    title: 'Birthday Celebrant – Ate Angelica',
    category: 'Birthday',
    dateLabel: 'November 24, 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-11-24',
    facebookUrl: 'https://www.facebook.com/share/p/19rSU6psh7/',
    imageUrl: '/assets/aistudio/BDAY_ANGGE_0b60a2fe.jpg',
    scriptureRef: '',
    scriptureText: '',
    published: true,
    isDefault: true,
    caption: `HAPPY BIRTHDAY, ATE ANGELICA! 🥳💖
To our energetic and ever-smiling servant of God! Your contagious laughter, cheerful personality, and overflowing energy make every moment brighter.
Continue serving the Lord with passion, and inspiring others through your joyful spirit. May you never run out of energy in serving God.
May this new chapter bring you more opportunities to grow, more reasons to laugh, greater adventures and countless blessings from above.
A blessed birthday to you, Ate Angelica! ✨🎉
Love and prayers,
from your Ignite-Kantambayan family`,
  },
  {
    id: 'ann-2026-11-bday-justine',
    title: 'Birthday Celebrant – Kuya Justine',
    category: 'Birthday',
    dateLabel: 'November 21, 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-11-21',
    facebookUrl: 'https://www.facebook.com/share/p/154eNwyPkKr/',
    imageUrl: '/assets/aistudio/BDAY_JUSTINE_1b96df1d.jpg',
    scriptureRef: '',
    scriptureText: '',
    published: true,
    isDefault: true,
    caption: `𝐇𝐚𝐩𝐩𝐲 𝐛𝐢𝐫𝐭𝐡𝐝ᵃʸ...💤
𝘼𝙮, 𝙣𝙖𝙠𝙖𝙩𝙪𝙡𝙤𝙜?

𝐇𝐀𝐏𝐏𝐘 (𝑩𝑬𝑳𝑨𝑻𝑬𝑫) 𝐁𝐈𝐑𝐓𝐇𝐃𝐀𝐘 𝐊𝐔𝐘𝐀 𝐉𝐔𝐒𝐓𝐈𝐍𝐄!! 🔊🔊

𝐻𝑎𝑝𝑝𝑦 𝑏𝑖𝑟𝑡ℎ𝑑𝑎𝑦 𝑠𝑎 𝑑𝑎 𝑤𝑜𝑛—
𝑁𝑜𝑡 𝑑𝑎 𝑤𝑜𝑛 𝑤ℎ𝑜 𝑔𝑜𝑡 𝑎𝑤𝑎𝑦,
𝐵𝑢𝑡 𝑑𝑎 𝑤𝑜𝑛 𝑤ℎ𝑜 𝑠𝑡𝑎𝑦𝑒𝑑 𝑎𝑛𝑑 𝑝𝑙𝑎𝑦𝑒𝑑! 🎸

From beginning as someone na tahimik lang sa gilid, tawa-tawa dito doon, at madalas lang makita sa church—your visible growth both in Christ and in the ministries and talents God has bestowed you with truly is a sight to be seen. Sa bawa’t kalabit ng gitara, sa bawa’t pitik ng kamera, at bawa’t sandaling kasama ka namin, tunay ngang mapapasabi nalang na, “𝘗𝘳𝘢𝘪𝘴𝘦 𝘵𝘩𝘦 𝘓𝘰𝘳𝘥 𝘧𝘰𝘳 𝘺𝘰𝘶𝘳 𝘭𝘪𝘧𝘦, 𝘬𝘶𝘺𝘢.”

Para sa iyong kaarawan, nawa’y maramdaman mo ang pagmamahal at pagpapahalaga mula sa mga taong pumapaligid saiyo. We pray and declare that you may continue to stay in the presence of the Lord, that even when patuloy kang lumalago at nagbabago ang yugto ng iyong buhay, we pray that you may always see the Lord in everything—and that the people may see Him in you in everything you do.

Muli, binabati ka namin, kuya Justine ng isang 𝐦𝐚𝐥𝐢𝐠𝐚𝐲𝐚𝐧𝐠 𝐦𝐚𝐥𝐢𝐠𝐚𝐲𝐚𝐧𝐠 𝐦𝐚𝐥𝐢𝐠𝐚𝐲𝐚𝐧𝐠 𝐤𝐚𝐚𝐫𝐚𝐰𝐚𝐧!

𝙔𝙤𝙪𝙧 𝙎𝘽𝘾𝘾 𝙁𝙖𝙢𝙞𝙡𝙮 𝙡𝙤𝙫𝙚𝙨 𝙮𝙤𝙪!`,
  },
  {
    id: 'ann-2026-12-bday-arce',
    title: 'Birthday Celebrant – Pastor Arce',
    category: 'Birthday',
    dateLabel: 'November 5, 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-11-05',
    facebookUrl: 'https://www.facebook.com/share/p/1FNg6VPkQE/',
    imageUrl: '/assets/aistudio/arce_bday_be5b7124.jpg',
    scriptureRef: '',
    scriptureText: '',
    published: true,
    isDefault: true,
    caption: `Happy Birthday sa daBEST cookerist 👨🏽‍🍳, trustworthy driverist 👨🏽‍✈️, reliable singerist 👨🏽‍🎤, talented bassist 🎸, humorous drummerist 🥁, mixerist 🎙️, and oh so funny yet God-centered and purpose-driven leader and pastor, Kuya Arce!! 🎉🎉

Malubos ang aming pagpupuri sa Panginoon sa buhay na ipinagkatiwala Niya sa'yo. Sa bawat samahang nagsimula sa isa at simpleng biro, hindi lamang tawanan ang namumuo subalit kahit papaano ay gumagaan ang araw namin sa mga ngiting dala mo.

Sa iyong kaarawan, nawa’y patuloy kang gabayan ng Diyos sa bawat hakbang, biyahe, salita, gawa, at patuloy ka Niyang pagpalain sa iyong mga kakayahan—na sa bawat kalabit ng gitara, ang himno nito ay magdadala sa mga tao papalapit sa Kanya. Na sa bawat lirika ng kanta, ang Diyos ang makita ng madla.

Kaya muli, binabati ka namin, Kuya Arce, ng isang maligayang maligayang kaarawan! 🎉🎉

Your SBCC Family will be here with you at every journey on the road. 💗`,
  },
  {
    id: 'ann-2026-10-bday-ethan',
    title: 'Birthday Celebrant – Kuya Ethan',
    category: 'Birthday',
    dateLabel: 'October 9, 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-10-09',
    facebookUrl: 'https://www.facebook.com/share/p/1FU9pM8fWJ/',
    imageUrl: '/assets/aistudio/BDAY_ETHAN_fdbbabf8.jpg',
    scriptureRef: 'Proverbs 9:11',
    scriptureText:
      'For through wisdom your days will be many, and years will be added to your life.',
    published: true,
    isDefault: true,
    caption: `𝗛𝗔𝗣𝗣𝗬 𝗕𝗜𝗥𝗧𝗛𝗗𝗔𝗬 𝗧𝗢 𝗬𝗢𝗨
𝗛𝗔𝗣𝗣𝗬 𝗕𝗜𝗥𝗧𝗛𝗗𝗔𝗬, 𝗛𝗔𝗣𝗣𝗬 𝗕𝗜𝗥𝗧𝗛𝗗𝗔𝗬, 𝗛𝗔𝗣𝗣𝗬 𝗕𝗜𝗥𝗧𝗛𝗗𝗔𝗬 𝗧𝗢 𝗬𝗢𝗨𝗨𝗨𝗨𝗨𝗨𝗨 🫵🫵
𝐇𝐚𝐩𝐩𝐲 𝐁𝐢𝐫𝐭𝐡𝐝𝐚𝐲 𝐭𝐨 𝐭𝐡𝐢𝐬 𝐊𝐮𝐲𝐚 𝐰𝐡𝐨 𝐠𝐢𝐯𝐞𝐬 𝐚 𝐛𝐚𝐥𝐚𝐧𝐜𝐞 𝐨𝐟 𝐥𝐚𝐮𝐠𝐡𝐭𝐞𝐫, 𝐰𝐢𝐬𝐝𝐨𝐦, 𝐦𝐚𝐭𝐮𝐫𝐢𝐭𝐲, 𝐚𝐧𝐝 𝐡𝐚𝐫𝐝 𝐰𝐨𝐫𝐤. 𝐇𝐀𝐏𝐏𝐘 𝐁𝐈𝐑𝐓𝐇𝐃𝐀𝐘 𝐊𝐔𝐘𝐀 𝐄𝐓𝐇𝐀𝐍!!
𝐖𝐞 𝐥𝐢𝐭𝐞𝐫𝐚𝐥𝐥𝐲 𝐭𝐡𝐚𝐧𝐤 𝐆𝐨𝐝 𝐰𝐡𝐞𝐧𝐞𝐯𝐞𝐫 𝐰𝐞 𝐫𝐞𝐦𝐞𝐦𝐛𝐞𝐫 𝐲𝐨𝐮 𝐚𝐧𝐝 𝐭𝐡𝐞 𝐭𝐡𝐢𝐧𝐠𝐬 𝐲𝐨𝐮 𝐝𝐨 𝐟𝐨𝐫 𝐨𝐮𝐫 𝐜𝐡𝐮𝐫𝐜𝐡 𝐟𝐚𝐦𝐢𝐥𝐲. 𝐌𝐚𝐲 𝐆𝐨𝐝 𝐜𝐨𝐧𝐭𝐢𝐧𝐮𝐞 𝐭𝐨 𝐬𝐭𝐫𝐞𝐧𝐠𝐭𝐡𝐞𝐧, 𝐠𝐮𝐢𝐝𝐞, 𝐚𝐧𝐝 𝐛𝐥𝐞𝐬𝐬 𝐲𝐨𝐮𝐫 𝐥𝐢𝐟𝐞. 𝐖𝐞 𝐩𝐫𝐚𝐲 𝐟𝐨𝐫 𝐦𝐨𝐫𝐞 𝐚𝐝𝐝𝐞𝐝 𝐝𝐚𝐲𝐬 𝐢𝐧 𝐲𝐨𝐮𝐫 𝐥𝐢𝐟𝐞 𝐟𝐢𝐥𝐥𝐞𝐝 𝐰𝐢𝐭𝐡 𝐥𝐚𝐮𝐠𝐡𝐭𝐞𝐫, 𝐰𝐢𝐬𝐝𝐨𝐦, 𝐚𝐧𝐝 𝐩𝐞𝐚𝐜𝐞. 𝐊𝐞𝐞𝐩 𝐬𝐡𝐢𝐧𝐢𝐧𝐠 𝐚𝐧𝐝 𝐛𝐫𝐢𝐠𝐡𝐭𝐞𝐧𝐢𝐧𝐠 𝐭𝐡𝐞 𝐮𝐧𝐢𝐯𝐞𝐫𝐬𝐞 𝐰𝐢𝐭𝐡 𝐲𝐨𝐮𝐫 𝐫𝐚𝐝𝐢𝐚𝐧𝐭 𝐬𝐦𝐢𝐥𝐞 𝐟𝐨𝐫 𝐉𝐞𝐬𝐮𝐬!! 🫶✨✨
📖 "𝑭𝒐𝒓 𝒕𝒉𝒓𝒐𝒖𝒈𝒉 𝒘𝒊𝒔𝒅𝒐𝒎 𝒚𝒐𝒖𝒓 𝒅𝒂𝒚𝒔 𝒘𝒊𝒍𝒍 𝒃𝒆 𝒎𝒂𝒏𝒚, 𝒂𝒏𝒅 𝒚𝒆𝒂𝒓𝒔 𝒘𝒊𝒍𝒍 𝒃𝒆 𝒂𝒅𝒅𝒆𝒅 𝒕𝒐 𝒚𝒐𝒖𝒓 𝒍𝒊𝒇𝒆."  —𝐏𝐫𝐨𝐯𝐞𝐫𝐛𝐬 9:11
𝗢𝗡𝗖𝗘 𝗔𝗚𝗔𝗜𝗡, 𝗛𝗔𝗣𝗣𝗬 𝗕𝗜𝗥𝗧𝗛𝗗𝗔𝗬 𝗘𝗧𝗛𝗔𝗡 𝗡𝗔𝗠𝗜𝗡!! ✩°𓏲⋆🎁. ⋆⸜ ✮˚`,
  },
  {
    id: 'ann-2026-12-pastors-appreciation',
    title: "Pastors' Appreciation Month",
    category: 'Appreciation',
    dateLabel: 'October 2026',
    monthGroup: 'OCTOBER - DECEMBER ANNOUNCEMENTS',
    publishedDate: '2026-10-01',
    facebookUrl: 'https://www.facebook.com/share/p/1JdfFFPtsF/',
    imageUrl: '/assets/aistudio/pastor_s_appreciation_month_a6d5f6f8.jpg',
    scriptureRef: 'Jeremiah 3:15',
    scriptureText:
      'And I will give you shepherds after my own heart, who will feed you with knowledge and understanding.',
    published: true,
    isDefault: true,
    caption: `With grateful hearts, we want to honour and thank our beloved pastors for their faithful service, dedication, and love for God and His people. 🙌🏻✨

To our Lead Pastors, Pastor Arnel and Pastora Rose, thank you for your guidance, prayers, and genuine care for our church. Your faithfulness and commitment continue to inspire us and help lead us closer to Christ. ❤️‍🩹

To our Assistant Pastors—Pastor Arce, Pastor Rommel, Pastor Jay, Pastor Jehova, and Pastor Jervis—maraming salamat po sa inyong walang sawang paglilingkod, pananalangin, at sakripisyo. We truly appreciate the time, effort, and love you give to the congregation, even in ways that are not always seen. ✨

Thank you for your patience, hard work, and dedication. May the Lord continue to give you strength, wisdom, good health, and peace as you serve and lead His people.

We honour and love you more than words can say.

Happy Pastors' Appreciation!

To God be all the glory! 🙌🏻

Jeremiah 3:15

"And I will give you shepherds after my own heart, who will feed you with knowledge and understanding."`,
  },
];

export const DEFAULT_EVENTS: ChurchEvent[] = [
  {
    id: 'evt-upcoming-sandali-2027',
    title: 'SANDALI 2027',
    status: 'upcoming',
    dateLabel: 'To Be Announced',
    eventDate: '2027-02-01',
    timeLabel: '',
    location: 'To Be Announced',
    description: 'THEME : TO BE ANNOUNCED',
    coverImageUrl: '',
    photos: [],
    isDefault: true,
  },
  {
    id: 'evt-past-bucks-yearend',
    title: 'BUCKS Fellowship Year-End Party',
    status: 'past',
    dateLabel: 'Past Church Activity',
    eventDate: '2026-12-11',
    timeLabel: '',
    location: 'SBC CONVERGE',
    description:
      'A joyful year-end gathering of the Boys United for Christ Kingdom in Sorsogon (BUCKS), celebrating brotherhood, gratitude, and God’s faithfulness throughout the year.',
    coverImageUrl: '/assets/aistudio/bucks_year_end_c6632a02.jpg',
    photos: ['/assets/aistudio/bucks_year_end_c6632a02.jpg'],
    isDefault: true,
  },
  {
    id: 'evt-past-gia-yearend',
    title: 'GIA Fellowship Year-End Party',
    status: 'past',
    dateLabel: 'Past Church Activity',
    eventDate: '2026-12-04',
    timeLabel: '',
    location: 'SBC CONVERGE',
    description:
      'Girls in Action (GIA) gathered for a memorable year-end celebration filled with encouragement, sisterhood in Christ, fellowship, and thanksgiving.',
    coverImageUrl: '',
    photos: [],
    isDefault: true,
  },
  {
    id: 'evt-past-child-dedications',
    title: 'Child Dedications',
    status: 'past',
    dateLabel: 'Past Church Activity',
    eventDate: '2026-11-22',
    timeLabel: '',
    location: 'SBC CONVERGE',
    description:
      'A sacred and joyful service committing children to the Lord together with their parents, sponsors, and the entire SBC CONVERGE congregation in prayer and blessing.',
    coverImageUrl: '/assets/aistudio/childs_dedication_dacae99a.jpg',
    photos: ['/assets/aistudio/childs_dedication_dacae99a.jpg'],
    isDefault: true,
  },
  {
    id: 'evt-past-bls-training',
    title: 'Basic Life Support and First Aid Training',
    status: 'past',
    dateLabel: 'Past Church Activity',
    eventDate: '2026-11-14',
    timeLabel: '',
    location: 'SBC CONVERGE',
    description:
      'Hands-on Basic Life Support and First Aid readiness training equipping church members and volunteers to care for neighbors and serve the community safely in times of emergency.',
    coverImageUrl: '/assets/aistudio/aid_training_b2c585d3.jpg',
    photos: ['/assets/aistudio/aid_training_b2c585d3.jpg'],
    isDefault: true,
  },
  {
    id: 'evt-past-kananayan-sg',
    title: 'KANANAYAN CONVERGE GROUP 🌷',
    status: 'past',
    dateLabel: 'Past Church Activity',
    eventDate: '2026-11-08',
    timeLabel: '',
    location: 'SBC CONVERGE',
    description:
      'Warm fellowship, prayer, and sharing of God’s Word among the mothers and women of the Kananayan Converge Group.',
    coverImageUrl: '/assets/aistudio/kananayan_s_fellowship_e772794f.jpg',
    photos: ['/assets/aistudio/kananayan_s_fellowship_e772794f.jpg'],
    isDefault: true,
  },
];

export interface SandaliEvent {
  id: string;
  year: number;
  title: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  description: string;
  videoUrl: string;
  imageUrl: string;
}

export const SANDALI_EVENTS: SandaliEvent[] = [
  {
    id: 'sandali-2023',
    year: 2023,
    title: 'SANDALI 2023: SUGATAN KA BA.',
    dateLabel: 'February 18, 2023',
    timeLabel: '1:30 PM – 6:00 PM',
    location: 'Sorsogon State University (Social Hall)',
    imageUrl: '/assets/aistudio/sandali2023_4bd5126d.jpg',
    videoUrl: 'https://www.facebook.com/watch/?v=1595578037558801',
    description: `Sandali full video highlights

"𝑻𝒉𝒆𝒓𝒆 𝒊𝒔 𝒏𝒐 𝒍𝒊𝒇𝒆 𝒕𝒐𝒐 𝒃𝒓𝒐𝒌𝒆𝒏 𝒕𝒉𝒂𝒕 𝒕𝒉𝒆 𝑳𝒐𝒓𝒅 𝒄𝒂𝒏 𝒏𝒐𝒕 𝒇𝒊𝒙"

"𝐒𝐎𝐌𝐄𝐎𝐍𝐄'𝐒 𝐁𝐄𝐄𝐍 𝐒𝐂𝐀𝐑𝐑𝐄𝐃 𝐅𝐎𝐑 𝐘𝐎𝐔"

#ScarredButNotScared #igniteworship`,
  },
  {
    id: 'sandali-2024',
    year: 2024,
    title: 'SANDALI 2024: MAY TAYO BA?',
    dateLabel: 'February 24, 2024',
    timeLabel: '1:30 PM – 6:00 PM',
    location: 'Bibincahan Gymnasium, Sorsogon City',
    imageUrl: '/assets/aistudio/sandali2024_b6b61d55.jpg',
    videoUrl: 'https://www.facebook.com/watch/?v=1207131860261822',
    description: `We're believers, of course nagka-#𝗦𝗔𝗡𝗗𝗔𝗟𝗜:𝗠𝗮𝘆𝗧𝗮𝘆𝗼𝗕𝗮? kami!!

Yesterday, we couldn't keep our voices on mute; but instead, we Praised the LORD our GOD!

𝙒𝙚 𝙜𝙧𝙤𝙤𝙫𝙚𝙙
𝙒𝙚 𝙨𝙖𝙣𝙜
And most important of it all,
𝙒𝙚 𝙡𝙚𝙖𝙧𝙣𝙚𝙙

And Praise GOD for the victorious event! Dahil kahit mainit, the hearts of each individual were on fire for the LORD

Even if our knees were sore; we continued to endure it and knelt in front of GOD.

Despite our legs becoming weary, still, we continued to jump for the LORD.

And everyone united in Worshipping GOD.

Indeed, there is nothing impossible with HIM!

Matthew 19:26
— ”Jesus looked at them and said, “With man this is impossible, but with God all things are possible. “

𝙄𝙠𝙖𝙬? 𝘼𝙣𝙤 𝙮𝙪𝙣𝙜 𝙛𝙖𝙫𝙤𝙧𝙞𝙩𝙚 𝙥𝙖𝙧𝙩 𝙢𝙤 𝙣𝙪𝙣𝙜 𝗦𝗔𝗡𝗗𝗔𝗟𝗜?

Wag mo nang itago!
"Dahil ang hirap sumaya kapag tinatago.“
—Kuya Jay

#SANDALI:MayTayoBa?
#checkthelabelmuna
#situationSHIPsinks
#Psalms34:18
#Feb24|2024`,
  },
  {
    id: 'sandali-2025',
    year: 2025,
    title: 'SANDALI 2025: CAMPUS RAVEvolution',
    dateLabel: 'February 22, 2025',
    timeLabel: '4:00 PM – 8:00 PM',
    location: 'Sorsogon Provincial Gymnasium',
    imageUrl: '/assets/aistudio/sandali2025_3c291f93.jpg',
    videoUrl: 'https://www.facebook.com/watch/?v=1155070579151656',
    description: `H̾I̾G̾H̾L̾I̾G̾H̾T̾S̾| 𝐒𝐀𝐍𝐃𝐀𝐋𝐈 2025

To God be all the Glory!

See you all again in the next SANDALI.`,
  },
  {
    id: 'sandali-2026',
    year: 2026,
    title: 'SANDALI 2026: ORGANIC ENCOUNTER',
    dateLabel: 'February 28, 2026',
    timeLabel: '3:00 PM – 6:00 PM',
    location: 'Provincial Gymnasium, Sorsogon City',
    imageUrl: '/assets/aistudio/sandali2026_ec6b8c94.jpg',
    videoUrl: 'https://www.facebook.com/share/v/1C5NnFgYww/',
    description: 'SANDALI 2026: Organic Encounter Video Highlights',
  },
];

export const DEFAULT_SERMONS: Sermon[] = [
  {
    id: 'sermon-2026-12-13-live',
    title: 'Sunday Worship Service — December 13, 2026',
    preacher: 'SBC CONVERGE Pulpit',
    mediaType: 'Facebook Live Recording',
    dateLabel: 'December 13, 2026',
    sermonDate: '2026-12-13',
    facebookUrl: 'https://www.facebook.com/share/v/1ET6JQKuBS/',
    thumbnailUrl: '',
    description:
      'Full Facebook Live recording of our Sunday Worship gathering and preaching of God’s Word at SBC CONVERGE.',
    scriptureRef: '',
    isDefault: true,
  },
  {
    id: 'sermon-2026-12-06-photo',
    title: 'Sunday Preaching Moments — December 6, 2026',
    preacher: 'SBC CONVERGE Pulpit',
    mediaType: 'Preaching Photograph',
    dateLabel: 'December 6, 2026',
    sermonDate: '2026-12-06',
    facebookUrl: 'https://www.facebook.com/share/p/1G36xbLWg4/',
    thumbnailUrl: '/assets/aistudio/DEC_6_PREACHING_a905338d.jpg',
    description:
      'Preaching photograph post shared from our December 6, 2026 worship service.',
    scriptureRef: '',
    isDefault: true,
  },
  {
    id: 'sermon-2026-12-06-live',
    title: 'Sunday Worship Service — December 6, 2026',
    preacher: 'SBC CONVERGE Pulpit',
    mediaType: 'Facebook Live Recording',
    dateLabel: 'December 6, 2026',
    sermonDate: '2026-12-06',
    facebookUrl: 'https://www.facebook.com/share/v/1Ct4rvPZwe/',
    thumbnailUrl: '',
    description:
      'Facebook Live worship and preaching recording from December 6, 2026 at SBC CONVERGE.',
    scriptureRef: '',
    isDefault: true,
  },
];

export const SOCMED_TEAMS: SocMedTeam[] = [
  {
    id: 'socmed-camera',
    name: 'Camera Man',
    role: 'Visual Capture',
    description:
      'Captures worship services, preaching, baptisms, fellowships, and special gatherings through steady photography and live video framing.',
    icon: 'camera',
    imageUrl: '/assets/aistudio/CAMERAA_13eeafa5.jpg',
  },
  {
    id: 'socmed-obs',
    name: 'OBS Personnel & Lyrics Prompters',
    role: 'Live Broadcast & Lyrics',
    description:
      'Operates live streaming scenes, scripture lower-thirds, and on-screen worship lyrics in real time so both the sanctuary and online viewers can worship seamlessly.',
    icon: 'monitor',
    imageUrl: '/assets/aistudio/PROMPTEROBS_5f944b78.jpg',
  },
  {
    id: 'socmed-mixers',
    name: 'Mixers',
    role: 'Audio Production',
    description:
      'Balances vocals, instruments, and preaching microphones for both the sanctuary sound system and the online livestream feed.',
    icon: 'sliders',
    imageUrl: '/assets/aistudio/MIXER_9a3c83ca.jpg',
  },
  {
    id: 'socmed-designers',
    name: 'Graphic Designers',
    role: 'Visual Design',
    description:
      'Designs preaching graphics, celebration posters, announcement visuals, and event layouts aligned with SBC CONVERGE’s identity.',
    icon: 'palette',
    imageUrl: '/assets/aistudio/GRAPHIC_DESIGN_20cd8a01.png',
    imageFit: 'contain',
  },
  {
    id: 'socmed-hosts',
    name: 'Hosts',
    role: 'Program & Online Hosting',
    description:
      'Warmly welcomes the congregation and online viewers during livestreams, announcements, and special gatherings, keeping everyone engaged and connected.',
    icon: 'mic',
    imageUrl: '/assets/aistudio/HOST_19216a65.jpg',
  },
  {
    id: 'socmed-scriptwriters',
    name: 'Scriptwriters',
    role: 'Editorial & Messaging',
    description:
      'Crafts Christ-centered captions, announcements, devotionals, and broadcast scripts that communicate the heart of the church clearly.',
    icon: 'pen',
  },
];

export interface PastoralTeamMember {
  id: string;
  name: string;
  facebookUrl: string;
  imageUrl?: string;
  imagePosition?: string;
}

export const PASTORAL_TEAM: PastoralTeamMember[] = [
  {
    id: 'pastor-arce',
    name: 'Pastor Arce',
    facebookUrl: 'https://www.facebook.com/arce.cervantes.3',
    imageUrl: '/assets/aistudio/PTR_ARCE_7a7c0b62.jpg',
    imagePosition: 'object-[49%_35%]',
  },
  {
    id: 'pastor-rommel',
    name: 'Pastor Rommel',
    facebookUrl: 'https://www.facebook.com/mhelrho85',
  },
  {
    id: 'pastor-jay',
    name: 'Pastor Jay',
    facebookUrl: 'https://www.facebook.com/jaymarianito',
    imageUrl: '/assets/aistudio/PTR_JAY_4693dd79.jpg',
    imagePosition: 'object-[52%_22%] scale-[1.15]',
  },
  {
    id: 'pastor-jehova',
    name: 'Pastor Jehova',
    facebookUrl: 'https://www.facebook.com/jehova.mangarin.12',
    imageUrl: '/assets/aistudio/PTR_JEHOVA_95248027.jpg',
    imagePosition: 'object-[56%_35%]',
  },
  {
    id: 'pastor-jervis',
    name: 'Pastor Jervis',
    facebookUrl: 'https://www.facebook.com/jervis0201',
    imageUrl: '/assets/aistudio/PTR_JERVIS_a905338d.jpg',
    imagePosition: 'object-[42%_30%]',
  },
];

export interface ConvergeLeader {
  id: string;
  name: string;
  imageUrl?: string;
  imagePosition?: string;
  placeholder?: boolean;
}

export const BUCKS_LEADERS: ConvergeLeader[] = [
  {
    id: 'bucks-jehova-mangarin',
    name: 'Jehova Mangarin',
    imageUrl: '/assets/aistudio/JEHOVA_7a1b1cb7.jpg',
    imagePosition: 'object-[50%_28%]',
  },
  {
    id: 'bucks-patrick-gratela',
    name: 'Patrick Louise Gratela',
    imageUrl: '/assets/aistudio/PATRICK_9178c88c.jpg',
    imagePosition: 'object-[32%_28%] scale-[1.18] origin-[32%_42%]',
  },
  {
    id: 'bucks-ethan-dollente',
    name: 'Ethan Dollente',
    imageUrl: '/assets/aistudio/ETHAN_35b660d6.jpg',
    imagePosition: 'object-[38%_30%] scale-[1.2] origin-[46%_40%]',
  },
  {
    id: 'bucks-rey-rellora',
    name: 'Rey Rellora',
    imageUrl: '/assets/aistudio/REY_RELLORA_3e771f29.jpg',
    imagePosition: 'object-[50%_10%]',
  },
  {
    id: 'bucks-tbf',
    name: 'To Be Followed',
    placeholder: true,
  },
];

export const GIA_LEADERS: ConvergeLeader[] = [
  {
    id: 'gia-hanna-derit',
    name: 'Hanna Derit',
    imageUrl: '/assets/aistudio/HANNA_3afc02d1.jpg',
    imagePosition: 'object-[46%_25%]',
  },
  {
    id: 'gia-mharinel-dealca',
    name: 'Mharinel Dealca',
    imageUrl: '/assets/aistudio/MHARINEL_85883cde.jpg',
    imagePosition: 'object-[58%_25%] scale-[1.22] origin-[68%_38%]',
  },
  {
    id: 'gia-christine-lerios',
    name: 'Christine D. Lerios',
  },
  {
    id: 'gia-angelica-ballesteros',
    name: 'Angelica Ballesteros',
    imageUrl: '/assets/aistudio/ANGELICA_30d894d4.jpg',
    imagePosition: 'object-[56%_22%] scale-[1.2] origin-[66%_34%]',
  },
  {
    id: 'gia-jemaimah-tumangan',
    name: 'Jemaimah Tumangan',
    imageUrl: '/assets/aistudio/JEMAIMAH_6031ec3b.jpg',
    imagePosition: 'object-[62%_25%]',
  },
  {
    id: 'gia-chesca-alagon',
    name: 'Chesca Alagon',
    imageUrl: '/assets/aistudio/CHESCA_cb97f42c.jpg',
    imagePosition: 'object-[50%_48%] scale-[1.22]',
  },
  {
    id: 'gia-francezca-bedico',
    name: 'Francezca Bedico',
    imageUrl: '/assets/aistudio/FRANCEZCA_255b7e0f.jpg',
    imagePosition: 'object-[10%_25%] scale-[1.16] origin-[36%_42%]',
  },
];

export const DEFAULT_MINISTRIES: Ministry[] = [
  {
    id: 'min-alab-sorsu',
    name: 'ACTIVE LEADERS ABLAZE TO BLESS (SorSU)',
    subtitle: 'Sorsogon State University',
    groupType: 'Campus Fellowship',
    description:
      'A God-centered school organization in Sorsogon State University. It gathers college students for weekly fellowship, Scripture sharing, and encouragement as they pursue both academic excellence and a deeper walk with Christ. Rooted in prayer and servant leadership, ALAB SorSU equips young believers to live out their faith and be a blessing across the university campus.',
    activities: [],
    schedule: 'Every Thursday · 12:00 PM – 12:45 PM',
    facebookUrl: 'https://www.facebook.com/profile.php?id=61551985630314',
    imageUrl: '/assets/aistudio/sorsu_fellowship_fdd0dddf.png',
    order: 1,
    isDefault: true,
  },
  {
    id: 'min-alab-snhs',
    name: 'ACTIVE LEADERS ABLAZE TO BLESS (SNHS)',
    subtitle: 'Sorsogon National High School',
    groupType: 'Campus Fellowship',
    description:
      'A God-centered school organization in Sorsogon National High School. It provides a welcoming space for high school students to build genuine Christ-centered friendships, grow in God’s Word, and encourage one another through every school season. Through fellowship, mentorship, and prayer, ALAB SNHS inspires students to shine as compassionate, courageous witnesses for Jesus on campus.',
    activities: [],
    schedule: '',
    facebookUrl: '',
    imageUrl: '/assets/aistudio/ALAB_SNHS_24eaf073.png',
    order: 2,
    isDefault: true,
  },
  {
    id: 'min-bucks',
    name: 'BUCKS',
    subtitle: 'Boys United for Christ Kingdom in Sorsogon',
    groupType: 'Converge Group',
    description:
      'A Christ-centered brotherhood for young men and boys in Sorsogon, growing together in Scripture, godly character, accountability, and joyful service.',
    activities: [
      'Weekly youth fellowship & worship',
      'Bible study and mentoring',
      'Brotherhood games & outreach',
      'Year-end thanksgiving fellowship',
    ],
    schedule: 'Every Friday · 5:00 PM · SBC CONVERGE',
    imageUrl: '/assets/aistudio/bucks_year_end_c6632a02.jpg',
    order: 3,
    isDefault: true,
  },
  {
    id: 'min-gia',
    name: 'GIA',
    subtitle: 'Girls in Action',
    groupType: 'Converge Group',
    description:
      'An encouraging sisterhood equipping young women and girls to walk boldly in faith, discover their identity in Christ, and serve others with compassion.',
    activities: [
      'Weekly fellowship & devotion',
      'Discipleship and life-sharing',
      'Creative ministry & service',
      'Year-end fellowship celebration',
    ],
    schedule: 'Every Friday · 5:00 PM · SBC CONVERGE',
    imageUrl: '',
    order: 4,
    isDefault: true,
  },
  {
    id: 'min-katatayan',
    name: "KATATAYAN'S SG",
    subtitle: "Fathers' Small Group",
    groupType: 'Converge Group',
    description:
      'A supportive small group for fathers and men of SBC CONVERGE—strengthening one another to lead their homes in love, integrity, prayer, and faithful stewardship.',
    activities: [
      'Scripture sharing & reflection',
      'Intercessory prayer for families',
      'Brotherhood fellowship',
    ],
    schedule: '',
    imageUrl: '/assets/aistudio/KATATAYAN_cf9058fb.jpg',
    order: 5,
    isDefault: true,
  },
  {
    id: 'min-kananayan',
    name: "KANANAYAN'S SG",
    subtitle: "Mothers' Small Group",
    groupType: 'Converge Group',
    description:
      'A warm and prayerful small group for mothers and women, nurturing deep friendships rooted in God’s Word, mutual encouragement, and family prayer.',
    activities: [
      'Bible study & testimony sharing',
      'Prayer partnership & care',
      'Fellowship gatherings',
    ],
    schedule: '',
    imageUrl: '/assets/aistudio/kananayan_s_fellowship_e772794f.jpg',
    order: 6,
    isDefault: true,
  },
  {
    id: 'min-usherettes',
    name: 'USHERETTES TEAM',
    subtitle: 'Hospitality & Welcome Ministry',
    groupType: 'Converge Group',
    description:
      'A warm and dedicated team serving as the welcoming smile of SBC CONVERGE. They greet members and first-time guests, assist with seating and offerings, and care for fellowship gatherings with joyful, Christlike hospitality.',
    activities: [],
    schedule: '',
    imageUrl: '/assets/aistudio/USHERRETES_917bc2ea.jpg',
    order: 7,
    isDefault: true,
  },
];

export const REGULAR_ACTIVITIES: RegularActivity[] = [
  {
    id: 'act-corporate-worship',
    name: 'CORPORATE WORSHIP',
    schedule: null,
    location: 'SBC CONVERGE',
    description:
      'Gathering as one church family in heartfelt praise, prayer, and the faithful preaching of God’s Word.',
    imageUrl: CHURCH_HERO_PATH,
    accentLabel: 'Congregation',
  },
  {
    id: 'act-bucks-fellowship',
    name: 'BUCKS FELLOWSHIP',
    schedule: 'Every Friday · 5:00 PM',
    location: 'SBC CONVERGE',
    description:
      'Boys United for Christ Kingdom in Sorsogon gathering weekly for fellowship, Scripture, and brotherhood.',
    imageUrl: '/assets/aistudio/bucks_year_end_c6632a02.jpg',
    accentLabel: 'Youth Brotherhood',
  },
  {
    id: 'act-gia-fellowship',
    name: 'GIA FELLOWSHIP',
    schedule: 'Every Friday · 5:00 PM',
    location: 'SBC CONVERGE',
    description:
      'Girls in Action meeting every Friday to grow in Christlike character, sisterhood, and active faith.',
    imageUrl: '',
    accentLabel: 'Youth Sisterhood',
  },
  {
    id: 'act-the-convergence',
    name: 'THE CONVERGENCE',
    schedule: null,
    location: 'SBC CONVERGE',
    description:
      'Our dynamic community fellowship bringing believers together to worship, connect, and be empowered to make an impact.',
    imageUrl: '/assets/aistudio/535508828_800625575872264_6677847503273947714_n_ba114628.jpg',
    accentLabel: 'Community Fellowship',
  },
];

export const DEFAULT_GALLERY_CATEGORIES: GalleryCategory[] = [
  { id: 'cat-sunday-worship', name: 'Sunday Worship', order: 1, isDefault: true },
  { id: 'cat-church-fellowship', name: 'Church Fellowship', order: 2, isDefault: true },
  { id: 'cat-youth-activities', name: 'Youth Activities', order: 3, isDefault: true },
  { id: 'cat-ministries', name: 'Ministries', order: 4, isDefault: true },
  { id: 'cat-special-celebrations', name: 'Special Celebrations', order: 5, isDefault: true },
  { id: 'cat-church-events', name: 'Church Events', order: 6, isDefault: true },
  { id: 'cat-trainings-seminars', name: 'Trainings and Seminars', order: 7, isDefault: true },
];

export const DEFAULT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-sanctuary-worship',
    title: 'Morning Worship at SBC CONVERGE',
    caption: 'Lifting hands in worship before the cross during Morning Worship at SBC CONVERGE, Sorsogon City.',
    category: 'Sunday Worship',
    dateLabel: 'SBC CONVERGE Sanctuary',
    imageUrl: CHURCH_HERO_PATH,
    isDefault: true,
  },
  {
    id: 'gal-dec-6-preaching',
    title: 'Sunday Preaching Moments — December 6, 2026',
    caption: 'Proclaiming God’s Word from the pulpit during our December 6, 2026 Sunday worship service at SBC CONVERGE.',
    category: 'Sunday Worship',
    dateLabel: 'December 6, 2026',
    imageUrl: '/assets/aistudio/DEC_6_PREACHING_a905338d.jpg',
    isDefault: true,
  },
  {
    id: 'gal-kananayan-fellowship',
    title: 'Kananayan Fellowship: Ipagdiwang ang Ilaw ng Tahanan',
    caption: 'Mothers and women gathered in warm fellowship at SBC CONVERGE, celebrating Kawikaan 31:10 and the 18th Anniversary of PH0469-BWCDC.',
    category: 'Church Fellowship',
    dateLabel: 'SBC CONVERGE Sanctuary',
    imageUrl: '/assets/aistudio/kananayan_s_fellowship_e772794f.jpg',
    isDefault: true,
  },
  {
    id: 'gal-bls-first-aid-training',
    title: 'Basic Life Support and First Aid Training',
    caption: 'Church members and youth volunteers together with Sorsogon City DRRMO trainers after completing Basic Life Support and First Aid training at SBC CONVERGE.',
    category: 'Trainings and Seminars',
    dateLabel: 'SBC CONVERGE Sanctuary',
    imageUrl: '/assets/aistudio/aid_training_b2c585d3.jpg',
    isDefault: true,
  },
  {
    id: 'gal-first-sunday-lords-supper',
    title: "First Sunday Lord's Supper",
    caption: 'Gathering at the Lord’s table every first Sunday of the month to remember the sacrifice of Jesus Christ through the bread and the cup.',
    category: 'Sunday Worship',
    dateLabel: 'Every First Sunday of the Month',
    imageUrl: '/assets/aistudio/LORD_SUPPER_a215e4ba.jpg',
    isDefault: true,
  },
  {
    id: 'gal-child-dedication',
    title: 'Child Dedication Service',
    caption: 'Pastor Arnel Marianito leading a sacred Child Dedication service together with parents, praying God’s blessing and guidance over their child.',
    category: 'Special Celebrations',
    dateLabel: 'SBC CONVERGE Sanctuary',
    imageUrl: '/assets/aistudio/childs_dedication_dacae99a.jpg',
    isDefault: true,
  },
  {
    id: 'gal-bucks-yearend',
    title: 'BUCKS Fellowship Year-End Party',
    caption: 'Boys United for Christ Kingdom in Sorsogon celebrating brotherhood, gratitude, and gift-giving at their year-end fellowship.',
    category: 'Youth Activities',
    dateLabel: 'SBC CONVERGE Sanctuary',
    imageUrl: '/assets/aistudio/bucks_year_end_c6632a02.jpg',
    isDefault: true,
  },
  {
    id: 'gal-katatayan-sg',
    title: "Katatayan's Small Group Fellowship",
    caption: 'Fathers and men of SBC CONVERGE sharing coffee, conversation, prayer, and encouragement in brotherhood.',
    category: 'Church Fellowship',
    dateLabel: 'SBC CONVERGE',
    imageUrl: '/assets/aistudio/KATATAYAN_cf9058fb.jpg',
    isDefault: true,
  },
  {
    id: 'gal-the-convergence',
    title: 'THE CONVERGENCE — Community Fellowship',
    caption: 'SBC CONVERGE members, youth, and children celebrating recognition and fellowship together at SM City Sorsogon.',
    category: 'Church Fellowship',
    dateLabel: 'SM City Sorsogon',
    imageUrl: '/assets/aistudio/535508828_800625575872264_6677847503273947714_n_ba114628.jpg',
    isDefault: true,
  },
  {
    id: 'gal-socmed-camera',
    title: 'SocMed Ministry — Camera Operations',
    caption: 'Capturing the preaching of God’s Word live from behind the sanctuary camera for our congregation and online viewers.',
    category: 'Ministries',
    dateLabel: 'SocMed Ministry',
    imageUrl: '/assets/aistudio/CAMERAA_13eeafa5.jpg',
    isDefault: true,
  },
  {
    id: 'gal-socmed-obs-lyrics',
    title: 'SocMed Ministry — OBS & Lyrics Prompting',
    caption: 'Serving behind the projection and broadcast console to display worship lyrics and keep Sunday services seamless.',
    category: 'Ministries',
    dateLabel: 'SocMed Ministry',
    imageUrl: '/assets/aistudio/PROMPTEROBS_5f944b78.jpg',
    isDefault: true,
  },
  {
    id: 'gal-socmed-mixer',
    title: 'SocMed Ministry — Audio Mixing',
    caption: 'Balancing sanctuary and livestream sound from the audio mixing console during Sunday worship.',
    category: 'Ministries',
    dateLabel: 'SocMed Ministry',
    imageUrl: '/assets/aistudio/MIXER_9a3c83ca.jpg',
    isDefault: true,
  },
  {
    id: 'gal-socmed-host',
    title: 'SocMed Ministry — Worship Hosting',
    caption: 'Welcoming the congregation and guiding announcements and transitions warmly during Sunday worship.',
    category: 'Ministries',
    dateLabel: 'SocMed Ministry',
    imageUrl: '/assets/aistudio/HOST_19216a65.jpg',
    isDefault: true,
  },
  {
    id: 'gal-socmed-graphic-design',
    title: 'SocMed Ministry — Graphic Design',
    caption: 'Sunday Worship invitation graphic crafted by the SBC CONVERGE Graphic Designers team.',
    category: 'Ministries',
    dateLabel: 'SocMed Ministry',
    imageUrl: '/assets/aistudio/GRAPHIC_DESIGN_20cd8a01.png',
    isDefault: true,
  },
  {
    id: 'gal-usherettes-team',
    title: 'Usherettes Team Serving Together',
    caption: 'Our joyful Usherettes Team extending Christlike warmth and hospitality during church fellowship.',
    category: 'Ministries',
    dateLabel: 'SBC CONVERGE',
    imageUrl: '/assets/aistudio/USHERRETES_917bc2ea.jpg',
    isDefault: true,
  },
  {
    id: 'gal-sandali-2026',
    title: 'SANDALI 2026: Organic Encounter',
    caption: 'Official poster for SANDALI 2026: Organic Encounter — "Not Conformed, Fully Transformed" (Romans 12:2).',
    category: 'Church Events',
    dateLabel: 'February 28, 2026',
    imageUrl: '/assets/aistudio/sandali2026_ec6b8c94.jpg',
    isDefault: true,
  },
  {
    id: 'gal-sandali-2025',
    title: 'SANDALI 2025: Campus RAVEvolution',
    caption: 'Official poster for SANDALI 2025: Campus RAVEvolution at Sorsogon Provincial Gymnasium.',
    category: 'Church Events',
    dateLabel: 'February 22, 2025',
    imageUrl: '/assets/aistudio/sandali2025_3c291f93.jpg',
    isDefault: true,
  },
  {
    id: 'gal-sandali-2024',
    title: 'SANDALI 2024: May Tayo Ba?',
    caption: 'Official poster for SANDALI 2024: May Tayo Ba? at Bibincahan Gymnasium, Sorsogon City.',
    category: 'Church Events',
    dateLabel: 'February 24, 2024',
    imageUrl: '/assets/aistudio/sandali2024_b6b61d55.jpg',
    isDefault: true,
  },
  {
    id: 'gal-sandali-2023',
    title: 'SANDALI 2023: Sugatan Ka Ba?',
    caption: 'Official poster for SANDALI 2023: Sugatan Ka Ba? — "Someone’s Been Scarred For You" (Isaiah 53:5).',
    category: 'Church Events',
    dateLabel: 'February 18, 2023',
    imageUrl: '/assets/aistudio/sandali2023_4bd5126d.jpg',
    isDefault: true,
  },
];

export const DEFAULT_DEVOTIONALS: Devotional[] = [
  {
    id: 'dev-2026-12-18',
    title: 'Committed to Love, Empowered to Impact',
    dateLabel: 'December 18, 2026',
    publishedDate: '2026-12-18',
    bibleVerse:
      'By this all people will know that you are my disciples, if you have love for one another.',
    bibleReference: 'John 13:35',
    translation: 'ESV',
    reflection:
      'Before Jesus spoke about programs, influence, or reach, He pointed to the unmistakable mark of a follower: tangible, self-giving love for one another. A church makes a lasting impact in its city not through noise, but through a community that genuinely carries each other’s burdens, rejoices in every milestone, and welcomes strangers like family.\n\nWhen we receive the steadfast love of Christ ourselves, we are freed from self-protection and empowered to serve Sorsogon City and beyond with humility and courage.',
    application:
      'Think of one brother, sister, or neighbor who needs encouragement today. Send them a sincere message, share a prayer with them, or offer a quiet act of practical kindness.',
    prayer:
      'Lord Jesus, thank You for loving us first and uniting us as one body. Fill SBC CONVERGE with Your patient, generous love so that our homes, workplaces, and city may see Your goodness through us. Amen.',
    author: 'SBC CONVERGE Ministry',
    status: 'published',
    isDefault: true,
  },
  {
    id: 'dev-2026-12-15',
    title: 'Beautiful in His Time',
    dateLabel: 'December 15, 2026',
    publishedDate: '2026-12-15',
    bibleVerse:
      'He has made everything beautiful in its time. Also, he has put eternity into man’s heart, yet so that he cannot find out what God has done from the beginning to the end.',
    bibleReference: 'Ecclesiastes 3:11',
    translation: 'ESV',
    reflection:
      'Waiting seasons can feel slow and uncertain—whether preparing for an examination, praying for a family breakthrough, or discerning your next step in ministry. Yet Scripture reminds us that God is never late and never idle.\n\nWhat appears hidden during months of quiet faithfulness is being woven into something purposeful. When the appointed moment arrives, we look back not merely at our effort, but at the sustaining grace of God.',
    application:
      'Write down one area where you feel tempted to rush ahead or grow discouraged. Surrender its timeline to God in prayer and take one faithful step today.',
    prayer:
      'Heavenly Father, teach us to trust Your timing even when the full picture is still unfolding. Give us steady perseverance in every season, and when the harvest comes, may all glory belong to You alone. Amen.',
    author: 'SBC CONVERGE Ministry',
    status: 'published',
    isDefault: true,
  },
  {
    id: 'dev-2026-12-11',
    title: 'Go and Make Disciples',
    dateLabel: 'December 11, 2026',
    publishedDate: '2026-12-11',
    bibleVerse:
      'Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all that I have commanded you. And behold, I am with you always, to the end of the age.',
    bibleReference: 'Matthew 28:19–20',
    translation: 'ESV',
    reflection:
      'The Great Commission is never carried out in our own strength. Notice how Jesus frames His command: it starts with His authority and ends with His abiding presence—“I am with you always.”\n\nWhether you are singing in worship, mentoring youth on Friday evenings, operating a camera or livestream, or welcoming a friend to a small group, your ordinary obedience participates in God’s eternal mission.',
    application:
      'Pray by name for two people in your circle who do not yet know Christ, and ask God for an open door to share His hope or invite them to worship.',
    prayer:
      'Risen Savior, thank You for promising to walk with us every day. Give our church boldness to proclaim the gospel and tenderness to disciple one another toward Christlikeness. Amen.',
    author: 'SBC CONVERGE Ministry',
    status: 'published',
    isDefault: true,
  },
];

// 36 curated, word-accurate Scripture verses for automatic Asia/Manila midnight rotation
export const DEFAULT_DAILY_VERSES: DailyVerse[] = [
  { id: 'v-01', order: 1, theme: 'Mission', reference: 'Matthew 28:19–20', translation: 'ESV', text: 'Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all that I have commanded you. And behold, I am with you always, to the end of the age.' },
  { id: 'v-02', order: 2, theme: 'Trust', reference: 'Proverbs 3:5–6', translation: 'ESV', text: 'Trust in the LORD with all your heart, and do not lean on your own understanding. In all your ways acknowledge him, and he will make straight your paths.' },
  { id: 'v-03', order: 3, theme: 'Timing', reference: 'Ecclesiastes 3:11', translation: 'ESV', text: 'He has made everything beautiful in its time. Also, he has put eternity into man’s heart, yet so that he cannot find out what God has done from the beginning to the end.' },
  { id: 'v-04', order: 4, theme: 'Love', reference: 'John 13:35', translation: 'ESV', text: 'By this all people will know that you are my disciples, if you have love for one another.' },
  { id: 'v-05', order: 5, theme: 'Strength', reference: 'Isaiah 40:31', translation: 'ESV', text: 'But they who wait for the LORD shall renew their strength; they shall mount up with wings like eagles; they shall run and not be weary; they shall walk and not faint.' },
  { id: 'v-06', order: 6, theme: 'Peace', reference: 'Philippians 4:6–7', translation: 'ESV', text: 'Do not be anxious about anything, but in everything by prayer and supplication with thanksgiving let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus.' },
  { id: 'v-07', order: 7, theme: 'Faithfulness', reference: 'Lamentations 3:22–23', translation: 'ESV', text: 'The steadfast love of the LORD never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness.' },
  { id: 'v-08', order: 8, theme: 'Guidance', reference: 'Psalm 119:105', translation: 'ESV', text: 'Your word is a lamp to my feet and a light to my path.' },
  { id: 'v-09', order: 9, theme: 'Work', reference: 'Proverbs 16:3', translation: 'ESV', text: 'Commit your work to the LORD, and your plans will be established.' },
  { id: 'v-10', order: 10, theme: 'Hope', reference: 'Romans 15:13', translation: 'ESV', text: 'May the God of hope fill you with all joy and peace in believing, so that by the power of the Holy Spirit you may abound in hope.' },
  { id: 'v-11', order: 11, theme: 'Courage', reference: 'Joshua 1:9', translation: 'ESV', text: 'Have I not commanded you? Be strong and courageous. Do not be frightened, and do not be dismayed, for the LORD your God is with you wherever you go.' },
  { id: 'v-12', order: 12, theme: 'Grace', reference: 'Ephesians 2:8–9', translation: 'ESV', text: 'For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, not a result of works, so that no one may boast.' },
  { id: 'v-13', order: 13, theme: 'Worship', reference: 'Psalm 100:4–5', translation: 'ESV', text: 'Enter his gates with thanksgiving, and his courts with praise! Give thanks to him; bless his name! For the LORD is good; his steadfast love endures forever, and his faithfulness to all generations.' },
  { id: 'v-14', order: 14, theme: 'Presence', reference: 'Psalm 46:1', translation: 'ESV', text: 'God is our refuge and strength, a very present help in trouble.' },
  { id: 'v-15', order: 15, theme: 'Service', reference: 'Colossians 3:23', translation: 'ESV', text: 'Whatever you do, work heartily, as for the Lord and not for men.' },
  { id: 'v-16', order: 16, theme: 'Fellowship', reference: 'Hebrews 10:24–25', translation: 'ESV', text: 'And let us consider how to stir up one another to love and good works, not neglecting to meet together, as is the habit of some, but encouraging one another, and all the more as you see the Day drawing near.' },
  { id: 'v-17', order: 17, theme: 'Gospel', reference: 'John 3:16', translation: 'ESV', text: 'For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.' },
  { id: 'v-18', order: 18, theme: 'Joy', reference: 'Nehemiah 8:10', translation: 'ESV', text: 'Do not be grieved, for the joy of the LORD is your strength.' },
  { id: 'v-19', order: 19, theme: 'Shepherd', reference: 'Psalm 23:1–3', translation: 'ESV', text: 'The LORD is my shepherd; I shall not want. He makes me lie down in green pastures. He leads me beside still waters. He restores my soul.' },
  { id: 'v-20', order: 20, theme: 'Light', reference: 'Matthew 5:16', translation: 'ESV', text: 'In the same way, let your light shine before others, so that they may see your good works and give glory to your Father who is in heaven.' },
  { id: 'v-21', order: 21, theme: 'Purpose', reference: 'Romans 8:28', translation: 'ESV', text: 'And we know that for those who love God all things work together for good, for those who are called according to his purpose.' },
  { id: 'v-22', order: 22, theme: 'Rest', reference: 'Matthew 11:28', translation: 'ESV', text: 'Come to me, all who labor and are heavy laden, and I will give you rest.' },
  { id: 'v-23', order: 23, theme: 'Prayer', reference: 'Jeremiah 33:3', translation: 'ESV', text: 'Call to me and I will answer you, and will tell you great and hidden things that you have not known.' },
  { id: 'v-24', order: 24, theme: 'Humility', reference: 'Micah 6:8', translation: 'ESV', text: 'He has told you, O man, what is good; and what does the LORD require of you but to do justice, and to love kindness, and to walk humbly with your God?' },
  { id: 'v-25', order: 25, theme: 'Assurance', reference: 'Isaiah 41:10', translation: 'ESV', text: 'Fear not, for I am with you; be not dismayed, for I am your God; I will strengthen you, I will help you, I will uphold you with my righteous right hand.' },
  { id: 'v-26', order: 26, theme: 'Perseverance', reference: 'Galatians 6:9', translation: 'ESV', text: 'And let us not grow weary of doing good, for in due season we will reap, if we do not give up.' },
  { id: 'v-27', order: 27, theme: 'Wisdom', reference: 'James 1:5', translation: 'ESV', text: 'If any of you lacks wisdom, let him ask God, who gives generously to all without reproach, and it will be given him.' },
  { id: 'v-28', order: 28, theme: 'Gratitude', reference: '1 Thessalonians 5:16–18', translation: 'ESV', text: 'Rejoice always, pray without ceasing, give thanks in all circumstances; for this is the will of God in Christ Jesus for you.' },
  { id: 'v-29', order: 29, theme: 'Contentment', reference: 'Philippians 4:13', translation: 'ESV', text: 'I can do all things through him who strengthens me.' },
  { id: 'v-30', order: 30, theme: 'Unity', reference: 'Psalm 133:1', translation: 'ESV', text: 'Behold, how good and pleasant it is when brothers dwell in unity!' },
  { id: 'v-31', order: 31, theme: 'Renewal', reference: '2 Corinthians 5:17', translation: 'ESV', text: 'Therefore, if anyone is in Christ, he is a new creation. The old has passed away; behold, the new has come.' },
  { id: 'v-32', order: 32, theme: 'Abiding', reference: 'John 15:5', translation: 'ESV', text: 'I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing.' },
  { id: 'v-33', order: 33, theme: 'Help', reference: 'Psalm 121:1–2', translation: 'ESV', text: 'I lift up my eyes to the hills. From where does my help come? My help comes from the LORD, who made heaven and earth.' },
  { id: 'v-34', order: 34, theme: 'Love', reference: '1 Corinthians 16:14', translation: 'ESV', text: 'Let all that you do be done in love.' },
  { id: 'v-35', order: 35, theme: 'Kingdom', reference: 'Matthew 6:33', translation: 'ESV', text: 'But seek first the kingdom of God and his righteousness, and all these things will be added to you.' },
  { id: 'v-36', order: 36, theme: 'Power', reference: '2 Timothy 1:7', translation: 'ESV', text: 'For God gave us a spirit not of fear but of power and love and self-control.' },
];
