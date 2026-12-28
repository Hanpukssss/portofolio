// The project keys, technology stacks and destinations are shared with data.js.
export const projectCopy = {
  'mvbt-umm': {
    summary: 'An Android app for MVBT UMM volleyball club members to check practice times, matches and team activities.',
    problem: 'Players need one place to check the latest schedule. Coaches and organizers need to update it without giving every member editing access.',
    contribution: 'I worked with the MVBT UMM team on the Flutter app, including authentication and role-based access for members and administrators.',
    features: [
      'Members can view activities. Administrators can also add, edit and remove them.',
      'Players can select a date on the calendar and filter events by practice or match.',
      'GetX manages the interface state. Hive stores local data on the device and Supabase handles cloud storage.',
    ],
    alt: 'MVBT UMM activity calendar and list of club programs on Android',
    caption: 'The calendar on the left filters practices and matches. The program list on the right distinguishes ongoing activities from completed ones.',
  },
  'portal-wisata': {
    summary: 'A tourism portal where visitors can explore destinations and administrators can keep each listing up to date.',
    problem: 'Visitors need reliable information when planning a trip. The team maintaining the portal needs to change it without editing the site’s code.',
    contribution: 'I designed responsive pages for visitors and administrators, built the listing tools in Laravel and connected them to MySQL.',
    features: [
      'An administrator fills in a form to add a destination to the public directory.',
      'Visitors browse the directory and open individual listings to read more.',
      'Edits and removals in the admin area are reflected on the public site because both views share a data source.',
    ],
    alt: 'Illustration of a destination directory beside the form for editing a listing',
    caption: 'Illustration using photos from the project. Changes made in the form on the right update the information visitors see on the left.',
  },
  'manajemen-stok': {
    summary: 'A Laravel web app for tracking stock and preparing inventory reports.',
    problem: 'A single incorrect quantity can make an inventory report unreliable. Staff need to check stock levels without recounting every transaction.',
    contribution: 'I developed stock tracking and reporting in Laravel and MySQL, including input validation before records are saved.',
    features: [
      'Staff enter each item and its quantity in a form.',
      'Required fields and quantity formats are checked so staff can correct errors before saving.',
      'Managers can compare stock levels by item and identify which supplies need attention.',
    ],
    alt: 'Sample inventory report listing items, incoming and outgoing units, and remaining stock',
    caption: 'Illustration with sample data. The last column shows the quantity remaining for each item.',
  },
  'website-desa': {
    summary: 'A responsive website for residents of Desa Pesing to find village news, public information and services.',
    problem: 'Residents use both phones and computers to look up village information. Staff need to publish updates on their own.',
    contribution: 'I built the public website and content management tools for village staff and adapted the interface to different screen sizes.',
    features: [
      'Administrators manage public content, including articles and community announcements.',
      'Residents can browse the village profile, upcoming events, population statistics and services from the homepage.',
      'The navigation collapses on phones and the page reorganizes to fit smaller screens.',
    ],
    alt: 'Desa Pesing’s official website on desktop and mobile',
    caption: 'The desktop navigation collapses on mobile. Both views give residents direct access to the village profile and government structure.',
  },
  'kipas-otomatis': {
    summary: 'A temperature and motion-based fan controller designed to reduce unnecessary electricity use.',
    problem: 'A fan left running in a cool or empty room still consumes electricity.',
    contribution: 'I connected temperature and motion sensors to an ESP32 and programmed the logic that controls the fan through a relay.',
    features: [
      'A DHT sensor reads room temperature and a PIR sensor detects movement as a sign of occupancy.',
      'The ESP32 uses both inputs to decide when the fan is needed and signals the relay.',
      'The relay switches the fan on or off. Energy savings are a design goal and have not yet been measured.',
    ],
    stack: ['ESP32', 'DHT sensor', 'PIR sensor', 'Relay module'],
    alt: 'Diagram connecting DHT and PIR sensors to the ESP32, relay and fan',
    caption: 'Signals travel from left to right. The ESP32 reads both sensors before sending a command to the relay.',
  },
  'deteksi-phishing': {
    summary: 'A browser extension that warns users when a web address shows signs of phishing.',
    problem: 'Lookalike characters can make a suspicious domain appear familiar at a glance.',
    contribution: 'I implemented URL checks, lookalike character detection, risk scoring and automatic notifications.',
    features: [
      'The extension checks for visually similar characters from different writing systems.',
      'It combines domain and URL checks to estimate the risk level.',
      'A warning gives users a chance to review a suspicious address before continuing.',
    ],
    alt: 'A sample high-risk warning for a fictional domain with lookalike characters',
    caption: 'A simulated warning on a fictional domain explains why the address deserves a closer look.',
  },
  'kantin-online': {
    summary: 'A campus canteen website where students browse the menu, build an order, then pay and collect it at the counter.',
    problem: 'With limited time between classes, students want to decide what to order before they reach the canteen.',
    contribution: 'I developed the ordering flow, from finding a menu item to adjusting quantities in the cart.',
    features: [
      'Students can search by name or filter the menu by meals, drinks and snacks.',
      'The cart lets them increase or decrease quantities before placing an order.',
      'Customers review their selection and pay when they collect their food at the canteen.',
    ],
    alt: 'Food and drink selection with the Kantin Reyhan shopping cart',
    caption: 'Search and filters sit above the menu. The cart summarizes the items selected for pickup.',
  },
  'toko-kue': {
    summary: 'A cake shop website with a product catalog, prices and a direct WhatsApp link to the bakery.',
    problem: 'Customers want to explore flavors and prices before asking the bakery about a specific order.',
    contribution: 'I developed the homepage and product catalog and added a direct way to contact the shop.',
    features: [
      'The homepage features a cake with a description and price.',
      'The catalog leads to the product selection and customers can continue the conversation on WhatsApp.',
    ],
    note: 'The catalog and favorites section were unavailable at the last check. The featured cake is still visible on the homepage.',
    alt: 'The keiKueCake homepage with a strawberry cake, price and order button',
    caption: 'The featured product card shows a cake and its price. The catalog link leads to the rest of the selection.',
  },
  'starsaa-studio': {
    summary: 'A photography studio website designed to help customers compare session packages, prices and duration.',
    problem: 'Customers need to compare the time and price of each photo session before choosing a package.',
    contribution: 'I developed the public studio pages and organized package information to make sessions easier to compare.',
    features: [
      'Visitors can access the package section from the homepage without signing in.',
      'The app’s sample data includes Portrait Basic (60 minutes, Rp500,000) and Family Deluxe (90 minutes, Rp850,000).',
    ],
    note: 'Sign-in and booking require a connection to the studio server. Packages and schedules were unavailable at the last check.',
    alt: 'Public starsaaStudio website with photo session information',
    caption: 'The “Lihat Paket” link on the homepage takes visitors to the photo session options.',
  },
}

export const skillCopy = {
  Web: ['Web', null, ['Tourism portal', 'Village website']],
  Mobile: ['Mobile', null, ['MVBT UMM']],
  'Data dan API': ['Data and APIs', null, ['Inventory system', 'MVBT UMM']],
  'Keamanan siber': ['Cybersecurity', ['Vulnerability assessment', 'OWASP testing', 'Kali Linux', 'SQLMap', 'WPScan'], ['Phishing detection']],
  IoT: ['IoT', ['ESP32', 'DHT and PIR sensors', 'Relay module'], ['Automated fan']],
  'Pemrograman dan alat': ['Programming and tools', null, ['GitHub profile']],
}

export const experienceCopy = {
  2025: {
    role: 'Chair, HMIF UMM',
    responsibilities: 'I led the planning, delivery and evaluation of our student programs. I also represented the association in discussions with students, lecturers, university staff and external partners.',
  },
  2024: {
    role: 'Member, Non-Academic Division, HMIF UMM',
    responsibilities: 'I chaired the committee for the association’s anniversary celebrations, including student competitions. I coordinated teams, managed the budget and schedule, and oversaw the event.',
  },
}
