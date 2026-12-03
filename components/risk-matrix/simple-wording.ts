import type { RiskEvent } from "./types";

/**
 * Plain, reader-friendly wording for incidents (owner-approved for the
 * website's highlights mode, 27 Nov 2026; source: the risk-matrix wording
 * review of that date, re-checked against each claim's sources). Keyed by the
 * incident's current `headline` in exposures.ts. Used ONLY where a host asks
 * for the short version (RiskMatrix `orbitHighlights`); the full list keeps
 * the original headline + explanation. A headline missing here simply falls
 * back to the original text.
 */
export const SIMPLE_WORDING: Record<string, Pick<RiskEvent, "simpleTitle" | "simpleDesc">> = {
  // Added after the review (not in it): a Microsoft highlight, reworded from
  // its existing explanation only (no new facts). Needs owner review.
  "Microsoft Edge sent the websites you visited to Microsoft's Bing": {
    simpleTitle: "Almost every website you opened in Edge was sent to Microsoft's Bing.",
    simpleDesc: "People found this in April 2023. A setting that was on by default caused it; Microsoft said it was looking into it.",
  },
  // #0 · Nvidia · 2022–25 · supported
  "The US has limited Nvidia's AI chip sales to China since 2022": {
    simpleTitle: "Nvidia makes the chips; Washington decides who may buy them.",
    simpleDesc: "Since 2022 US rules have stopped Nvidia selling its most powerful AI chips to China. In December 2025 the US allowed H200 sales, if Washington gets 25% of the money.",
  },
  // #1 · Nvidia · 2023 · supported
  "US rules also limited sales of Nvidia's RTX 4090 gaming card": {
    simpleTitle: "Even Nvidia's top gaming card needed US permission for some countries.",
    simpleDesc: "From November 2023, Nvidia needed US permission to sell the RTX 4090 to China, Saudi Arabia, the UAE and Vietnam. It uses the same chip as some limited AI chips.",
  },
  // #2 · Nvidia · 2023 · partly
  "The US ordered Nvidia to stop selling top AI chips to China": {
    simpleTitle: "Nvidia made slower chips for China. The US blocked those too.",
    simpleDesc: "The US had blocked Nvidia's top A100 and H100 chips in 2022. In October 2023 it also blocked the slower A800 and H800 made for China, starting 23 October.",
  },
  // #3 · Google · 1999 · supported
  "In 1999 Google promised a search engine with no ads": {
    simpleTitle: "Remember when Google promised search with no ads? That was 1999.",
    simpleDesc: "A 1999 Google advert called it a 'pure search engine' with no ads and no links to sponsors. Today, ads bring Google most of its money.",
  },
  // #4 · Google · Ongoing · supported
  "Google scanned your Gmail emails to choose ads for over 10 years": {
    simpleTitle: "Your free Gmail was scanned for ads from 2004 to 2017.",
    simpleDesc: "Google's computers read the emails to pick which ads to show you. It stopped in 2017, but ads still gave its parent company about 77% of its income in 2023.",
  },
  // #5 · Google · 2021 · supported
  "Android phones send data to Google every 4½ minutes, even when unused": {
    simpleTitle: "Every 4½ minutes, your phone quietly talks to Google or Apple.",
    simpleDesc: "A 2021 Irish university study found this, on average, for Android phones and iPhones, even when unused. Resting Google Pixel phones sent about 20 times more data than iPhones.",
  },
  // #6 · Google · Ongoing · supported
  "People working for Google may read your Gemini AI chats": {
    simpleTitle: "Typed something private into Gemini? A Google reviewer may read it.",
    simpleDesc: "Google says trained reviewers read some Gemini chats to improve it. Those chats are kept for up to three years, even after you delete your history.",
  },
  // #7 · Google · 2019 · supported
  "US order cut new Huawei phones off Gmail, YouTube and Play Store": {
    simpleTitle: "One US order, and new Huawei phones lost Gmail and YouTube.",
    simpleDesc: "In May 2019 the US put Huawei on a trade blacklist. New Huawei phones then came without Google's Play Store, Gmail and YouTube. Older phones kept them.",
  },
  // #8 · Google · 2025 · supported
  "Google agreed to pay Texas $1.375 billion over face and location data": {
    simpleTitle: "Texas said Google collected faces, voices and locations without proper permission.",
    simpleDesc: "In October 2025 Google signed a deal to pay Texas $1.375 billion. The claims covered Google Photos, Assistant, Nest Hub Max and private 'Incognito' browsing.",
  },
  // #9 · Google · 2024 · supported
  "Google kept records of people's private 'Incognito' browsing": {
    simpleTitle: "You thought Incognito was private? Google kept records anyway.",
    simpleDesc: "To settle a court case, in April 2024 Google agreed to delete or clean up billions of these records. About 136 million US users got no money.",
  },
  // #10 · Google · 2021–22 · supported
  "Google permanently closed two fathers' accounts over medical photos of their children": {
    simpleTitle: "Medical photos of their sick sons cost two fathers their Google accounts.",
    simpleDesc: "In 2021 medical staff asked two US fathers for photos of their toddlers. Google's automatic checker marked them as abuse. Police found no crime; Google never returned the accounts.",
  },
  // #11 · Google · 2022 · supported
  "Turning off 'Location History' did not stop Google tracking your location": {
    simpleTitle: "You turned off Location History. Google kept tracking you anyway.",
    simpleDesc: "In 2022 Google paid $391.5 million to 40 US states. They said Google misled people from 2014 to 2020: another setting, 'Web & App Activity', still collected their location.",
  },
  // #12 · Microsoft · 2019/2022 · supported
  "Microsoft, Amazon, Google and Oracle shared a $9 billion US military deal": {
    simpleTitle: "Amazon, Google, Microsoft and Oracle all share one US military deal.",
    simpleDesc: "Microsoft won a $10 billion military cloud contract in 2019. After Amazon went to court, it was cancelled in 2021. In 2022 the four companies shared up to $9 billion.",
  },
  // #13 · Microsoft · Ongoing · partly
  "Windows sends basic data to Microsoft that you cannot fully switch off": {
    simpleTitle: "On your Windows PC, some data always goes to Microsoft.",
    simpleDesc: "On Windows Home and Pro, basic device data cannot be switched off. Extra 'optional' data, including Edge browsing and app use, is sent only if you allow it.",
  },
  // #14 · Microsoft · 2024 · partly
  "Windows 'Recall' saved screenshots of your screen, even card numbers": {
    simpleTitle: "Windows Recall saved pictures of your screen and left them unlocked.",
    simpleDesc: "Recall, a 2024 Windows feature, saves pictures of your screen. Experts found the first version left them unlocked. Microsoft delayed it, made it optional and locked the data.",
  },
  // #15 · Microsoft · 2023 · supported
  "Chinese-linked hackers used a stolen Microsoft key to read US government email": {
    simpleTitle: "Hackers read US government email using one stolen Microsoft key.",
    simpleDesc: "In 2023 China-based hackers read email at about 25 organisations, including US government offices. A US review board said Microsoft could have stopped it and must fix its security culture.",
  },
  // #16 · Microsoft · 2022 · supported
  "Microsoft stopped new sales in Russia after it invaded Ukraine": {
    simpleTitle: "One decision, and Microsoft stopped all new sales in a whole country.",
    simpleDesc: "On 4 March 2022, after Russia attacked Ukraine, Microsoft stopped all new sales of its products and services in Russia, acting together with US, EU and UK sanctions.",
  },
  // #17 · Microsoft · 2019 · supported
  "Microsoft's GitHub limited coders in Iran, Syria and Crimea": {
    simpleTitle: "Coders in Iran, Syria and Crimea were locked out of private projects.",
    simpleDesc: "In July 2019 GitHub, Microsoft's website where programmers keep their code, blocked private projects for users there because of US trade law. Public projects stayed open.",
  },
  // #18 · Microsoft · 2013 · supported
  "Leaked papers said Microsoft was first to join a US spy programme": {
    simpleTitle: "Leaked NSA papers listed Microsoft first in a US spy programme.",
    simpleDesc: "The papers said Microsoft joined the NSA's PRISM programme in 2007 and helped with Outlook.com, SkyDrive and Skype. Microsoft denied giving any government unlimited or direct access.",
  },
  // #19 · Microsoft · 2025 · partly
  "Microsoft cut off an Indian company's email and Teams for eight days": {
    simpleTitle: "An Indian company lost Outlook and Teams over European sanctions.",
    simpleDesc: "Microsoft cut Nayara Energy's Outlook and Teams in July 2025 after EU sanctions; Russia's Rosneft owns 49%. Service returned on 30 July, just before a Delhi High Court hearing.",
  },
  // #20 · Meta · 2025 · supported
  "About 97% of Meta's money comes from ads based on your data": {
    simpleTitle: "Why is Facebook free? Ads bring in about 97% of Meta's money.",
    simpleDesc: "Meta owns Facebook, Instagram and WhatsApp. In 2025 it earned $196.2 billion from ads out of $201.0 billion in total. It picks your ads using what it knows about you.",
  },
  // #21 · Meta · Ongoing · supported
  "WhatsApp messages are private, but WhatsApp still collects other details": {
    simpleTitle: "WhatsApp cannot read your chats. It still knows when you use it.",
    simpleDesc: "WhatsApp collects your phone details, internet address, and when, how often and how long you use it. It may share some of this with Meta.",
  },
  // #22 · Meta · 2023 · supported
  "Europe fined Meta a record €1.2 billion for moving data to America": {
    simpleTitle: "Where your data goes matters. Europe fined Meta €1.2 billion over it.",
    simpleDesc: "In May 2023 Ireland's privacy office said Meta broke EU law by sending European Facebook users' data to the US. It was a record privacy fine.",
  },
  // #23 · Meta · 2019 · supported
  "Facebook fined $5 billion after an app took millions of users' data": {
    simpleTitle: "Facebook let one outside app collect data on millions of users.",
    simpleDesc: "The data went to Cambridge Analytica, a company that worked on elections. In July 2019 the US fined Facebook a record $5 billion.",
  },
  // #24 · Meta · 2026 · supported
  "Workers in Kenya watched private videos from Meta's Ray-Ban smart glasses": {
    simpleTitle: "Ray-Ban smart glasses filmed private moments. Workers in Kenya watched them.",
    simpleDesc: "Swedish newspapers found staff at Sama, a Nairobi company, reviewing Meta Ray-Ban glasses videos showing nudity, sex and toilet use. In March 2026 US users sued Meta and Luxottica.",
  },
  // #25 · Amazon · 2023 · supported
  "A Ring camera employee watched thousands of customers' bathroom and bedroom videos": {
    simpleTitle: "A Ring worker watched thousands of videos from customers' bathrooms and bedrooms.",
    simpleDesc: "A US regulator said Amazon's Ring let staff easily see customers' videos; in 2017 one watched thousands of videos of women for months. Ring paid $5.8 million.",
  },
  // #26 · Amazon · 2023 · supported
  "Amazon kept kids' Alexa recordings even when parents asked to delete them": {
    simpleTitle: "Parents asked Amazon to delete their children's Alexa recordings. Some stayed.",
    simpleDesc: "US authorities said Amazon broke a children's privacy law by keeping kids' Alexa voice recordings for ever by default. Amazon paid a $25 million penalty in 2023 to settle.",
  },
  // #27 · Amazon · 2022 · supported
  "Ring gave police doorbell videos without owners' permission 11 times in 2022": {
    simpleTitle: "By mid-2022 Ring had given police doorbell videos 11 times without asking.",
    simpleDesc: "Amazon told a US senator Ring did this without a court order or the owner's consent. It said each was an emergency, and Ring alone decided that.",
  },
  // #28 · Amazon · 2020 · supported
  "Former head of a US spy agency joined Amazon's board in 2020": {
    simpleTitle: "In 2020 Amazon put a former US spy chief on its board.",
    simpleDesc: "General Keith Alexander led the NSA, a US spy agency, from 2005 to 2014, and the US military's cyber unit from 2010 to 2014. He joined in September 2020.",
  },
  // #29 · Amazon · 2013 · supported
  "Amazon built a private computer system for the CIA for $600 million": {
    simpleTitle: "The company that delivers your parcels also built computers for the CIA.",
    simpleDesc: "In 2013 Amazon won this deal from the CIA, a US spy agency, worth up to $600 million over four years. A court backed Amazon after IBM complained.",
  },
  // #30 · Apple · 2023 · supported
  "A hidden iPhone chip flaw let spyware in without any tap": {
    simpleTitle: "An iPhone could be hacked without you tapping anything.",
    simpleDesc: "In December 2023 security firm Kaspersky said an iMessage attack used a secret feature in iPhone chips to break the phone's protections. Apple had fixed it in July 2023.",
  },
  // #31 · Apple · 2025 · supported
  "Apple agreed to pay $95 million over claims Siri recorded private talks": {
    simpleTitle: "People said Siri woke up by itself and recorded private talks.",
    simpleDesc: "The claims covered 2014 to 2024, and said some recordings were shared with advertisers. Apple denies doing anything wrong but agreed to pay $95 million.",
  },
  // #32 · Apple · 2020 · partly
  "Apple dropped fully private iCloud backups after the FBI privately objected": {
    simpleTitle: "Apple planned iCloud backups only you could open, then dropped it.",
    simpleDesc: "Reuters reported Apple gave up the plan around 2018, after the FBI, the US federal police, privately objected. Reuters could not confirm the objection was the reason.",
  },
  // #33 · OpenAI · Ongoing · supported
  "ChatGPT may learn from your chats unless you switch this off": {
    simpleTitle: "Your ChatGPT chats may train OpenAI's AI unless you switch it off.",
    simpleDesc: "On free and personal paid ChatGPT accounts, this is on by default. To stop it, go to Settings, then Data controls. Business accounts are left out by default.",
  },
  // #34 · OpenAI · 2024 · supported
  "OpenAI blocks ChatGPT and its services in China, Russia and Iran": {
    simpleTitle: "OpenAI decides which countries may use ChatGPT. China, Russia and Iran cannot.",
    simpleDesc: "OpenAI offers ChatGPT and developer tools only in countries on its approved list. From 9 July 2024 it began blocking developer traffic from other places, including China, Russia and Iran.",
  },
  // #35 · OpenAI · 2024 · supported
  "OpenAI put a former US spy agency chief on its board": {
    simpleTitle: "ChatGPT's maker put a former US spy chief on its board.",
    simpleDesc: "In June 2024 OpenAI added General Paul Nakasone to its board and safety committee. From 2018 to 2024 he led the NSA spy agency and the US military's cyber unit.",
  },
  // #36 · OpenAI · 2024 · partly
  "OpenAI quietly removed its ban on military and weapons use": {
    simpleTitle: "OpenAI quietly removed 'military and warfare' from its banned uses.",
    simpleDesc: "The change, around 10 January 2024, was not announced. OpenAI's rules still say people must not use its tools to make or use weapons, or to harm others.",
  },
  // #37 · Zoom · 2020 · supported
  "A US–Canada Zoom call's secret key came from a Beijing computer": {
    simpleTitle: "A US–Canada Zoom test call's secret key came from Beijing.",
    simpleDesc: "In 2020 Citizen Lab, a research group, found the call's key was sent from a server that seemed to be in Beijing. Zoom called this a mistake and fixed it.",
  },
  // #38 · Zoom · 2020 · supported
  "A US regulator said Zoom wrongly claimed calls were fully private": {
    simpleTitle: "Zoom promised only meeting members could listen. Zoom itself could too.",
    simpleDesc: "A US regulator said Zoom made this claim from at least 2016 while holding the keys. In November 2020 Zoom agreed to security checks; there was no fine.",
  },
  // #39 · Oracle · 1977 · supported
  "Oracle took its name from a CIA project for its first customer": {
    simpleTitle: "Oracle's name, and its first customer, came from the CIA.",
    simpleDesc: "Larry Ellison, Bob Miner and Ed Oates started Oracle in 1977. They used the code name of a CIA database project, and the CIA was their first customer.",
  },
  // #40 · Oracle · 2015 · supported
  "A former CIA director joined Oracle's board in 2015": {
    simpleTitle: "A former CIA director joined Oracle's board in 2015.",
    simpleDesc: "Leon Panetta led the CIA, a US spy agency, from 2009 to 2011, and the US defence ministry from 2011 to 2013. He joined Oracle's board in January 2015.",
  },
  // #41 · Adobe · 2019 · partly
  "Adobe moved to cut off every Venezuelan customer over a US order": {
    simpleTitle: "A US order nearly cut a whole country off Photoshop.",
    simpleDesc: "In October 2019 Adobe said it would close all accounts in Venezuela to follow a US order. About three weeks later it got US permission and kept serving customers there.",
  },
  // #42 · Slack · 2018 · supported
  "Slack closed accounts just for logging in from countries under trade bans": {
    simpleTitle: "In 2018, a trip to Iran could cost you your Slack account.",
    simpleDesc: "Slack closed accounts it linked to countries under US trade bans, such as Iran, by internet address. After complaints it restored most accounts and only blocked use from there.",
  },
  // #104 · RSA · 2004–13 · supported
  "A US spy agency paid RSA $10 million to use weak security": {
    simpleTitle: "A US spy agency paid RSA $10 million to use weak security.",
    simpleDesc: "Reuters reported the NSA paid RSA $10 million to make a number tool the default in its software. The tool likely had a back door; RSA denies knowingly adding one.",
  },
  // #105 · RSA · 2007 · partly
  "Researchers found RSA's default security tool had a hidden master key": {
    simpleTitle: "Experts warned in 2007. RSA kept the risky tool until 2013.",
    simpleDesc: "In 2007 two Microsoft researchers showed this number tool could hide a back door. RSA kept it as its default until September 2013, after leaks pointed to the NSA.",
  },
  // #106 · Juniper · 2015 · supported
  "A hidden master password let anyone control Juniper's network security boxes": {
    simpleTitle: "A secret password gave full control of Juniper's network security boxes.",
    simpleDesc: "In December 2015 Juniper found code it had not written in its ScreenOS software. Experts found the password within six hours. Another flaw let outsiders secretly read protected traffic.",
  },
  // #107 · Juniper · 2008–20 · partly
  "Someone reused a US spy-linked weakness in Juniper devices to spy": {
    simpleTitle: "Someone changed an NSA-linked tool in Juniper boxes. Who is still unknown.",
    simpleDesc: "Researchers found attackers changed a setting in an NSA-linked number tool Juniper added in 2008. In 2020 US lawmakers pressed Juniper for answers; it still had not said who.",
  },
  // #108 · Cisco · 2014 · partly
  "US spy agency staff opened Cisco boxes during shipping to add beacons": {
    simpleTitle: "Leaked photos showed US spies opening a Cisco box before delivery.",
    simpleDesc: "Leaked NSA papers showed staff opening Cisco equipment on the way, so spy tools could be added before it reached the buyer. Cisco's boss warned President Obama this hurt trust.",
  },
  // #109 · Cisco · 2010 · partly
  "Cisco's built-in feature for legal listening could be misused by insiders": {
    simpleTitle: "Cisco's built-in phone-tapping feature could be misused without leaving traces.",
    simpleDesc: "A 2010 security talk showed people with the password, or attackers who guessed it, could secretly start listening in. Wrong guesses were not blocked, and alerts could be switched off.",
  },
  // #110 · Cisco · 2013 · supported
  "Leaked NSA catalogue showed a hidden, permanent way into Cisco security devices": {
    simpleTitle: "A leaked spy catalogue listed a lasting secret way into Cisco devices.",
    simpleDesc: "The NSA, a US spy agency, listed 'JETPLOW', a tool hiding a secret entrance in Cisco PIX and ASA security boxes, even after restarts. Its listed cost was zero.",
  },
  // #43 · NSA · 2013 · partly
  "Most of what we know about NSA spying came from one man": {
    simpleTitle: "Not just suspects: ordinary people's phone records were kept too.",
    simpleDesc: "From June 2013, Edward Snowden leaked secret NSA papers. They showed the US spy agency kept call records of millions of ordinary people and took data from internet companies.",
  },
  // #44 · NSA · 2014 · supported
  "The NSA pretended to be Facebook to plant spy software on devices": {
    simpleTitle: "It looked like Facebook. It was the NSA, planting spy software.",
    simpleDesc: "A 2014 report said the NSA could pretend to be Facebook's website to put spy software on a chosen person's computer. It planned a system for millions of infected computers.",
  },
  // #45 · NSA · 2013 · supported
  "An NSA tool let staff search people's emails, chats and web browsing": {
    simpleTitle: "Finding someone's emails and chats was as easy as typing their address.",
    simpleDesc: "XKeyscore, revealed in 2013, let NSA staff search huge stores of captured emails, chats and website visits just by typing a name or email address. Checks came only afterwards.",
  },
  // #46 · NSA · 2013 · partly
  "The NSA took user data directly from Google, Apple and Facebook": {
    simpleTitle: "Messages on Google, Facebook and Apple could be handed to the NSA.",
    simpleDesc: "Under PRISM, revealed in June 2013, the NSA collected emails, chats and files from Microsoft, Google, Facebook, Apple and others under legal orders. The companies denied giving direct access.",
  },
  // #47 · NSA · 2013 · supported
  "The NSA secretly worked to break locks on bank and email data": {
    simpleTitle: "The lock protecting your bank details? The NSA worked to break it.",
    simpleDesc: "Leaked papers revealed BULLRUN, a secret NSA programme. Using supercomputers, hacking, court orders and help from companies, it got past much of the protection on banking, medical records and emails.",
  },
  // #48 · NSA · 2013 · partly
  "The NSA spent over $800 million getting companies to weaken data locks": {
    simpleTitle: "Weak points on purpose: an NSA project worked with chip makers.",
    simpleDesc: "A leaked NSA budget listed about $250–300 million a year for this project, 2011–2013. It worked with companies to build weak points into products that lock data.",
  },
  // #49 · NSA · 2006–14 · supported
  "The NSA quietly pushed a flawed data-locking method it could break": {
    simpleTitle: "The NSA pushed a data lock it could secretly open.",
    simpleDesc: "The NSA pushed a US standards body to approve a data-locking tool. In 2007 experts showed whoever held a secret key could break it. It was withdrawn in 2014.",
  },
  // #50 · NSA · 2013 · partly
  "A leaked NSA list offered hidden spy software for iPhones": {
    simpleTitle: "Spy software designed to read iPhone texts and switch on the camera.",
    simpleDesc: "A 2008 NSA catalogue, leaked in 2013, described unfinished spy software to read an iPhone's texts and location and switch on its camera and microphone. Apple denied helping the NSA.",
  },
  // #51 · NSA · 2013 · supported
  "The NSA listed $20,000 USB plugs for spying on offline computers": {
    simpleTitle: "Offline computer? A $20,000 NSA USB plug could still reach it.",
    simpleDesc: "A leaked NSA catalogue described COTTONMOUTH: USB plugs costing about $20,000–25,000 each. In some, a hidden radio let spies reach computers not connected to any network and take data out.",
  },
  // #52 · NSA · 2010 · partly
  "The NSA secretly opened shipped internet equipment to hide spy tools inside": {
    simpleTitle: "The factory seal looked real. The NSA had opened the box first.",
    simpleDesc: "A 2010 NSA paper said its staff secretly took routers and servers being sent abroad, added hidden spy tools, resealed the boxes with factory seals and sent them on.",
  },
  // #53 · NSA · 2013 · supported
  "NSA computers answered before real websites to send people to spy software": {
    simpleTitle: "You ask for a real website; an NSA computer could answer first.",
    simpleDesc: "Snowden papers showed NSA computers on internet lines replied faster than real websites, sending chosen people to spy software. It was used to identify people using Tor, a privacy browser.",
  },
  // #54 · NSA · 2013 · supported
  "The NSA tapped private cables linking Google's and Yahoo's own computer centres": {
    simpleTitle: "Your Gmail moved between Google's computer centres. The NSA tapped those links.",
    simpleDesc: "With Britain's spy agency, the NSA tapped the links between Google and Yahoo computer centres, where data was not locked. In 30 days it sent back over 181 million records.",
  },
  // #55 · NSA · 2013 · supported
  "The NSA collected 97 billion pieces of information worldwide in 30 days": {
    simpleTitle: "In just 30 days, the NSA gathered 97 billion pieces of information.",
    simpleDesc: "An NSA tool showed on a coloured map how much data was collected from each country. In the 30 days to March 2013, almost 3 billion came from US networks.",
  },
  // #56 · NSA · 1985–2013 (disclosed 2015) · supported
  "AT&T, a US phone company, put NSA spy equipment in its network": {
    simpleTitle: "In 2003, AT&T sent over a million emails a day to the NSA.",
    simpleDesc: "From 1985 AT&T, a big US phone company, worked with the NSA in a programme called FAIRVIEW. It put spying equipment in at least 17 of its internet centres.",
  },
  // #57 · NSA · 2013 · partly
  "Verizon's cables became the NSA's second-biggest way of collecting data": {
    simpleTitle: "After AT&T, Verizon was the NSA's next-biggest company partner.",
    simpleDesc: "Through a programme called STORMBREW, the NSA collected internet traffic from cables run by Verizon, a big US phone company. Reports named Verizon in 2013 and 2015.",
  },
  // #58 · NSA · 2014 · partly
  "The NSA collected about 194 million text messages a day worldwide": {
    simpleTitle: "Not a suspect? Your texts could still be collected and searched.",
    simpleDesc: "In April 2011 DISHFIRE, an NSA database British spies could also search, collected about 194 million texts a day. They were used to find contacts, locations, payments and border crossings.",
  },
  // #59 · NSA · 2013 · supported
  "The NSA collected nearly 5 billion mobile phone location records every day": {
    simpleTitle: "Your phone shows where you go, and who goes with you.",
    simpleDesc: "By tapping cables that link mobile networks worldwide, the NSA collected nearly 5 billion phone location records a day. It looked for phones travelling together to find people's hidden contacts.",
  },
  // #60 · NSA · 2016–17 · partly
  "NSA hacking tools were leaked to the public and never recovered": {
    simpleTitle: "The NSA's own hacking tools were stolen and posted online.",
    simpleDesc: "From 2016 an unknown group, Shadow Brokers, posted NSA hacking tools online. An April 2017 leak included EternalBlue. Microsoft had fixed that weakness a month before. Nobody has been charged.",
  },
  // #61 · NSA · 2017 · partly
  "A leaked NSA tool was used in attacks that hit hospitals worldwide": {
    simpleTitle: "A leaked NSA tool helped attackers lock computers, even in hospitals.",
    simpleDesc: "In May 2017, WannaCry used a leaked NSA tool to lock computers for ransom in over 150 countries, including British hospitals. In June, Russian NotPetya attacks used it too.",
  },
  // #62 · NSA · 2015 · supported
  "Spy software linked to the NSA hid inside hard drives, surviving wipes": {
    simpleTitle: "Wiping your hard drive clean did not remove this spy software.",
    simpleDesc: "In 2015 security firm Kaspersky described hackers active since 2001 whose spy software hid inside hard drives and survived wiping. A former NSA worker told Reuters the NSA built it.",
  },
  // #63 · NSA · 2010 · partly
  "The NSA and British spies stole millions of SIM card keys": {
    simpleTitle: "Your SIM card's secret key keeps calls private. Spies went after millions.",
    simpleDesc: "Leaked British spy papers say US and British spies hacked Gemalto, a SIM maker, and in three months of 2010 took millions of keys. Gemalto denies theft on that scale.",
  },
  // #64 · NSA · 2002–13 · partly
  "The NSA spied on German leader Merkel's personal phone from 2002": {
    simpleTitle: "Even Germany's leader was on an NSA spying list, reports said.",
    simpleDesc: "German magazine Der Spiegel said Angela Merkel's number was on an NSA list from 2002. She phoned President Obama to complain. German prosecutors dropped the case for lack of proof.",
  },
  // #65 · NSA · 2011–2014 · partly
  "The NSA built a $1.5 billion centre to store captured data": {
    simpleTitle: "A $1.5 billion NSA data centre, and its exact job is secret.",
    simpleDesc: "The NSA's Utah Data Center was finished in 2014. Critics, including a former NSA official, say it was built to store huge amounts of phone calls, emails and other messages.",
  },
  // #66 · NSA · 2013 · supported
  "Britain's spy agency tapped internet cables and shared data with the NSA": {
    simpleTitle: "British spies tapped undersea internet cables; the NSA had access.",
    simpleDesc: "From 2011, Britain's spy agency tapped undersea cables that land in Britain. It kept what people wrote and said for three days, and who contacted whom for 30 days.",
  },
  // #67 · NSA · 2014 · supported
  "British spies took webcam photos from 1.8 million Yahoo video chat accounts": {
    simpleTitle: "Yahoo video chats: British spies saved a picture every five minutes.",
    simpleDesc: "With NSA help, British spies saved pictures from Yahoo video chats, not only from suspects. In six months of 2008 they reached 1.8 million accounts; some showed naked people.",
  },
  // #68 · NSA · 2004–05 · partly
  "Hidden spy software tapped the Greek prime minister's phone in 2004–05": {
    simpleTitle: "Over 100 phones, including Greece's prime minister's, were secretly tapped.",
    simpleDesc: "Hidden software on Vodafone Greece tapped them in 2004–05. Vodafone removed it in March 2005; a Vodafone manager died the next day. Reports blaming the NSA are not confirmed.",
  },
  // #69 · NSA · 2013 · supported
  "A former NSA chief said some security flaws need not be fixed": {
    simpleTitle: "A former NSA chief said some security holes need not be fixed.",
    simpleDesc: "Former NSA and CIA head Michael Hayden said there is no legal or moral duty to fix a security hole only the US can use: 'NOBUS', nobody but us.",
  },
  // #70 · NSA · 2014 · supported
  "The NSA was accused of using, not reporting, the Heartbleed flaw": {
    simpleTitle: "Did the NSA use a website security hole instead of warning you?",
    simpleDesc: "Bloomberg said the NSA knew about Heartbleed, a hole in website security software, for at least two years and used it to spy. The NSA denied it the same day.",
  },
  // #71 · US Government · 2018 · supported
  "US law lets US police demand your Google or Facebook data anywhere": {
    simpleTitle: "Your data in India? US police can still demand it.",
    simpleDesc: "The CLOUD Act (2018) lets US police order US companies such as Google to hand over your data stored abroad, without following that country's privacy laws.",
  },
  // #72 · US Government · 2008 · supported
  "US spy law lets the FBI search Americans' messages without court permission": {
    simpleTitle: "Living outside America? US spies can collect your messages through US companies.",
    simpleDesc: "Section 702 (2008) lets US spies collect messages of people outside the US from US companies. Americans' messages get caught too, and the FBI searches them without a judge's approval.",
  },
  // #73 · US Government · 1993 · supported
  "The US government once planned a phone chip that police could unlock": {
    simpleTitle: "Imagine a phone lock where the government keeps a spare key.",
    simpleDesc: "In 1993 Clinton's White House proposed the Clipper Chip to lock phone calls, with the government holding keys so police could listen with legal approval. Opposition ended it by 1996.",
  },
  // #74 · US Government · 1994 · supported
  "In 1994 a researcher found a flaw in the government's phone-lock chip": {
    simpleTitle: "A researcher showed the government's spare key could be blocked.",
    simpleDesc: "In 1994 Matt Blaze (AT&T Bell Labs) showed the Clipper Chip could lock calls but block police listening. The US standards agency said it was slow and of limited use.",
  },
  // #75 · US Government · 2001–2007 · supported
  "After 9/11, President Bush secretly allowed spying on Americans' calls and email": {
    simpleTitle: "After 9/11, US spies secretly tracked who Americans called and emailed.",
    simpleDesc: "In October 2001 Bush approved STELLARWIND: without court approval, US spies collected records of who Americans called and emailed, and some messages. The New York Times revealed it in 2005.",
  },
  // #76 · US Government · 1994 · supported
  "A 1994 US law made phone networks ready for police listening": {
    simpleTitle: "In America, phone networks must be built so police can listen.",
    simpleDesc: "Since 1994, CALEA has made phone companies build in a way for police to listen with legal approval. In 2005 it was extended to internet providers and internet calls.",
  },
  // #77 · US Government · 2024 · partly
  "Chinese hackers broke into US phone companies' police listening systems": {
    simpleTitle: "The police listening door in US phone networks let hackers in too.",
    simpleDesc: "Reported in October 2024: China-backed hackers got into AT&T, Verizon and other phone companies, reaching systems built for police listening. US officials said call records and listening requests were stolen.",
  },
  // #78 · US Government · 2006 · supported
  "For nearly a decade the US collected almost all Americans' call records": {
    simpleTitle: "2006 to 2015: US spies kept records of nearly all Americans' calls.",
    simpleDesc: "Secret court orders (Section 215) made phone companies give the NSA daily records of who called whom. Records were kept up to five years. It ended in 2015.",
  },
  // #79 · US Government · 1995–99 · supported
  "A student sued the US government to publish his own data-locking code": {
    simpleTitle: "Once, publishing privacy code in the US needed a government licence.",
    simpleDesc: "In 1995 Berkeley student Bernstein sued over this rule to publish his data-locking code. A judge ruled in 1996 that code is free speech; an appeals court agreed in 1999.",
  },
  // #80 · US Government · 1993–96 · supported
  "US officials investigated PGP's creator for giving away free privacy software": {
    simpleTitle: "Giving away free privacy software got its maker investigated for three years.",
    simpleDesc: "In 1991 Phil Zimmermann shared PGP, free software that locks messages. US Customs investigated him under rules treating such software as weapons. The case was dropped in 1996 without charges.",
  },
  // #81 · US Government · 2020–22 · partly
  "A proposed US law could push apps to remove chat privacy locks": {
    simpleTitle: "A privacy group warned this US bill could weaken your chat locks.",
    simpleDesc: "The EARN IT Act, proposed in 2020, aimed to fight child abuse material online. EFF warned it would push apps to drop chat locks or scan messages. It never passed.",
  },
  // #82 · US Government · 2014 · partly
  "The US removed a security standard after reports its spies weakened it": {
    simpleTitle: "A US data-security standard was removed over fears of a hidden weakness.",
    simpleDesc: "In April 2014 NIST, the US standards agency, removed Dual_EC, a number tool for locking data approved in 2006, after 2013 reports said US spies may have weakened it.",
  },
  // #83 · US Government · 2014 · supported
  "Experts: a US standards agency must be able to reject spy advice": {
    simpleTitle: "Should spies help write the rules that protect your data?",
    simpleDesc: "After claims of a weakened tool, a 2014 expert panel said NIST, the US standards agency, may take advice from US spies but must be free to say no.",
  },
  // #84 · US Government · 2014 · partly
  "The White House said it sometimes keeps software security flaws secret": {
    simpleTitle: "The US sometimes keeps software flaws secret so it can spy.",
    simpleDesc: "In April 2014, after the Heartbleed flaw, the White House said it prefers to reveal software flaws it finds, but has no fixed rules and sometimes keeps them secret.",
  },
  // #85 · CIA · 2020 · partly
  "The CIA secretly owned a company selling data-locking machines to governments": {
    simpleTitle: "Governments bought machines to keep secrets. The CIA secretly owned the seller.",
    simpleDesc: "From 1970 the CIA and West German spies secretly owned Swiss firm Crypto AG, rigging machines to read about 100 countries' messages. Germany left in 1993; the CIA in 2018.",
  },
  // #86 · CIA · 2017 · supported
  "WikiLeaks published secret CIA files about breaking into phones and computers": {
    simpleTitle: "Leaked files: CIA tools to hack phones, computers and TVs like yours.",
    simpleDesc: "From March 2017 WikiLeaks published 'Vault 7', thousands of secret CIA files describing hacking tools for phones, computers, smart TVs and web browsers. WikiLeaks called it the largest ever.",
  },
  // #87 · CIA · 2003 · supported
  "The CIA's investment fund backed the company behind Google Earth": {
    simpleTitle: "Used Google Earth? The CIA's fund invested in the company behind it.",
    simpleDesc: "In 2003 In-Q-Tel, the CIA's fund, invested in Keyhole, a 3D world-map company, for a US map agency. Google bought Keyhole in 2004; it became Google Earth in 2005.",
  },
  // #88 · CIA · 2017 · supported
  "A leaked CIA tool could make its hacks look like other countries'": {
    simpleTitle: "Who was really behind a hack? A CIA tool could hide it.",
    simpleDesc: "In 2017 WikiLeaks released 'Marble', a CIA tool that hides text inside hacking software. Its tests used Chinese, Russian, Korean, Arabic and Farsi, which WikiLeaks said could mislead investigators.",
  },
  // #89 · CIA · 2017 · supported
  "The CIA made a tool to turn Samsung TVs into hidden microphones": {
    simpleTitle: "A TV that looks switched off, but is listening to the room.",
    simpleDesc: "Leaked in 2017: 'Weeping Angel', a CIA and UK spy tool. Put on a Samsung smart TV with a USB stick, it recorded room sounds while the TV looked off.",
  },
  // #90 · CIA · 2017 · supported
  "The CIA hid a hacking base inside a US consulate in Germany": {
    simpleTitle: "Leaked files: CIA hackers worked from the US consulate in Frankfurt.",
    simpleDesc: "WikiLeaks said in 2017 the Frankfurt base covered Europe, the Middle East and Africa. Hackers with diplomatic passports could cross European borders without checks and infect computers with USB sticks.",
  },
  // #91 · CIA · 2017 · supported
  "Leaked CIA code showed it faking Kaspersky's identity to hide its hacks": {
    simpleTitle: "A trusted antivirus name was faked to hide CIA hacking.",
    simpleDesc: "In November 2017 WikiLeaks released code for 'Hive', which controlled CIA hacking software. It made fake digital IDs in the name of Kaspersky, an antivirus firm, to avoid being noticed.",
  },
  // #92 · CIA · 2010 · partly
  "A US-Israeli computer attack destroyed about 1,000 machines in Iran's nuclear plant": {
    simpleTitle: "A computer program, not a bomb, knocked out nuclear machines.",
    simpleDesc: "Stuxnet, harmful computer code from a secret US-Israeli programme, temporarily took out nearly 1,000 of 5,000 machines at Iran's Natanz plant, The New York Times reported.",
  },
  // #93 · CIA · 2003–05 · partly
  "The CIA was Palantir's only customer from 2005 to 2008": {
    simpleTitle: "When other investors said no, the CIA's fund backed Palantir.",
    simpleDesc: "Around 2004–05, Palantir, a data company, struggled to find investors. In-Q-Tel, the CIA's investment fund, put in about $2 million and gave it access to CIA analysts.",
  },
  // #94 · CIA · 2020 · partly
  "Report: Swiss firm sold rigged data-locking devices to spies and a bank": {
    simpleTitle: "Swiss TV: Swiss agencies and a big bank bought weak data-locking devices.",
    simpleDesc: "Swiss TV reported in 2020 that Omnisec, Crypto AG's rival, sold weak devices to Swiss agencies, including spies, and the bank UBS. US spies contacted its adviser in 1989.",
  },
  // #95 · FBI · 2018–21 · supported
  "The FBI secretly ran a private-chat phone service used by criminal gangs": {
    simpleTitle: "Crime groups trusted a private-chat phone. Police got every message.",
    simpleDesc: "The FBI and Australian police secretly ran 'Anom'. A hidden key copied each message to police. Over 12,000 phones reached 300+ gangs, and over 800 people were arrested.",
  },
  // #96 · FBI · 2000 · supported
  "The FBI put a system at internet providers to catch targeted emails": {
    simpleTitle: "To catch one person's emails, the FBI scanned other people's too.",
    simpleDesc: "Carnivore, an FBI system placed at internet providers, scanned all data on part of a network to pick out a suspect's emails. Reported in 2000, it was dropped around 2001.",
  },
  // #97 · FBI · 2001 · partly
  "Hidden FBI software could record the password suspects used to lock messages": {
    simpleTitle: "Reports said FBI software could secretly record every key you press.",
    simpleDesc: "In 2001 reports described 'Magic Lantern', FBI software sent by email or through computer flaws to catch passwords for locked messages. The FBI confirmed it existed but denied using it.",
  },
  // #98 · FBI · 2007 · partly
  "The FBI found a teen bomb-threat suspect using a fake MySpace link": {
    simpleTitle: "The FBI hid tracking software inside a fake news story.",
    simpleDesc: "In 2007, with a judge's approval in a bomb-threat case, the FBI sent CIPAV through MySpace. It reported the computer's internet address, running programs and browser, identifying a 15-year-old.",
  },
  // #99 · FBI · 2015 · supported
  "The FBI took over a child abuse site and hacked its visitors": {
    simpleTitle: "Over 1,000 computers worldwide were hacked from one FBI-run website.",
    simpleDesc: "In 2015 the FBI took control of Playpen, a child abuse website, and kept it running for nearly two weeks, using hacking code to find visitors' real internet addresses.",
  },
  // #100 · FBI · 2016 · supported
  "The FBI paid about $900,000 to unlock an iPhone after Apple refused": {
    simpleTitle: "Apple refused to help. The FBI paid about $900,000 instead.",
    simpleDesc: "In 2016 Apple fought a court order to help unlock the San Bernardino shooter's iPhone. The FBI paid Azimuth, an Australian firm, to break in. Nothing useful was found.",
  },
  // #101 · FBI · 2019 · supported
  "The FBI secretly bought and tested Pegasus, a tool for hacking phones": {
    simpleTitle: "The FBI bought and tested Pegasus, a tool for hacking phones.",
    simpleDesc: "In 2019 the FBI bought Pegasus from Israel's NSO Group and tested it in New Jersey on phones with foreign SIM cards. In 2021 it decided not to use it.",
  },
  // #102 · FBI · 2007–Ongoing · supported
  "AT&T staff help US police search phone records going back to 1987": {
    simpleTitle: "Decades of phone records, searched for police by the phone company itself.",
    simpleDesc: "Through Hemisphere, AT&T staff searched phone records back to 1987 for US drug police and the FBI; about 4 billion were added daily. Police were told to hide its use.",
  },
  // #103 · FBI · 2014 · partly
  "The FBI chief pushed for laws to open locked phones for police": {
    simpleTitle: "Your phone locks itself. The FBI chief asked for a way in.",
    simpleDesc: "In an October 2014 speech, FBI Director James Comey warned that Apple and Google locking phones automatically could block court-approved searches. He asked US lawmakers to update the law.",
  },
};
